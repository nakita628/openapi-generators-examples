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

export const AccountTypeSchema = Type.Union(
  [Type.Literal('prime'), Type.Literal('business'), Type.Literal('cdp')],
  {
    ref: 'AccountType',
    description:
      'The type of the Account.\n\n- `prime`: a linked Coinbase Prime account.\n- `business`: a linked Coinbase Business account.\n- `cdp`: a CDP-native account created via this API. Used for accounts created on\n  behalf of an Entity and for Customer-owned accounts.',
    examples: ['prime'],
  },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^account_[a-f0-9\\-]{36}$',
  description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
  examples: ['account_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
})

export type AccountId = Static<typeof AccountIdSchema>

export const OwnerSchema = Type.String({
  ref: 'Owner',
  pattern: '^(entity|customer)_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  description:
    'The Owner ID of the Account.\n\nOwner IDs are UUIDs prefixed with the Owner Type as follows:\n\n* **Entity**: `entity_` - If the Owner is your Entity, e.g. `entity_af2937b0-9846-4fe7-bfe9-ccc22d935114`.\n\n* **Customer**: `customer_` - If the Owner is one of your Customers,\n  e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`. Customer ownership requires the\n  Customer to have the `custodyCrypto`, `custodyFiat`, and `custodyStablecoin`\n  capabilities enabled.',
  examples: ['entity_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
})

export type Owner = Static<typeof OwnerSchema>

export const AccountNameSchema = Type.String({
  ref: 'AccountName',
  pattern: '^[a-zA-Z0-9 -]{1,64}$',
  maxLength: 64,
  description:
    'An optional name for the account. Must be 1-64 characters and can only contain alphanumeric characters, hyphens, and spaces.',
  examples: ['My Business Account'],
})

export type AccountName = Static<typeof AccountNameSchema>

export const AccountSchema = Type.Object(
  {
    accountId: AccountIdSchema,
    type: AccountTypeSchema,
    owner: OwnerSchema,
    name: Type.Optional(AccountNameSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the account was created.',
      examples: ['2023-10-08T14:30:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the account was last updated.',
      examples: ['2023-10-08T14:30:00Z'],
    }),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const ListResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the next page of items, if any.',
        examples: ['eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ=='],
      }),
    ),
  },
  { ref: 'ListResponse' },
)

export type ListResponse = Static<typeof ListResponseSchema>

export const ErrorTypeSchema = Type.Union(
  [
    Type.Literal('already_exists'),
    Type.Literal('authorization_expired'),
    Type.Literal('bad_gateway'),
    Type.Literal('capture_expired'),
    Type.Literal('client_closed_request'),
    Type.Literal('customer_not_authorized'),
    Type.Literal('endpoint_unavailable'),
    Type.Literal('faucet_limit_exceeded'),
    Type.Literal('forbidden'),
    Type.Literal('idempotency_error'),
    Type.Literal('incompatible_event_types'),
    Type.Literal('internal_server_error'),
    Type.Literal('invalid_request'),
    Type.Literal('invalid_webhook_headers'),
    Type.Literal('invalid_webhook_url'),
    Type.Literal('invalid_sql_query'),
    Type.Literal('invalid_signature'),
    Type.Literal('malformed_transaction'),
    Type.Literal('not_found'),
    Type.Literal('operation_in_progress'),
    Type.Literal('payment_method_required'),
    Type.Literal('payment_required'),
    Type.Literal('settlement_failed'),
    Type.Literal('rate_limit_exceeded'),
    Type.Literal('request_canceled'),
    Type.Literal('service_unavailable'),
    Type.Literal('subscription_limit_exceeded'),
    Type.Literal('timed_out'),
    Type.Literal('unauthorized'),
    Type.Literal('unsupported_tos_language'),
    Type.Literal('policy_violation'),
    Type.Literal('policy_in_use'),
    Type.Literal('account_limit_exceeded'),
    Type.Literal('network_not_tradable'),
    Type.Literal('guest_permission_denied'),
    Type.Literal('guest_region_forbidden'),
    Type.Literal('guest_transaction_limit'),
    Type.Literal('guest_transaction_count'),
    Type.Literal('phone_number_verification_expired'),
    Type.Literal('otp_verification_code_invalid'),
    Type.Literal('otp_verification_destination_mismatch'),
    Type.Literal('otp_verification_expired'),
    Type.Literal('otp_verification_invalid'),
    Type.Literal('otp_verification_not_found'),
    Type.Literal('otp_verification_required'),
    Type.Literal('document_verification_failed'),
    Type.Literal('recipient_allowlist_violation'),
    Type.Literal('recipient_allowlist_pending'),
    Type.Literal('refund_expired'),
    Type.Literal('travel_rules_recipient_violation'),
    Type.Literal('source_account_invalid'),
    Type.Literal('target_account_invalid'),
    Type.Literal('source_account_not_found'),
    Type.Literal('target_account_not_found'),
    Type.Literal('source_asset_not_supported'),
    Type.Literal('target_asset_not_supported'),
    Type.Literal('target_email_invalid'),
    Type.Literal('target_onchain_address_invalid'),
    Type.Literal('transfer_amount_invalid'),
    Type.Literal('transfer_asset_not_supported'),
    Type.Literal('transfer_quote_expired'),
    Type.Literal('insufficient_balance'),
    Type.Literal('metadata_too_many_entries'),
    Type.Literal('metadata_key_too_long'),
    Type.Literal('metadata_value_too_long'),
    Type.Literal('travel_rules_field_missing'),
    Type.Literal('asset_mismatch'),
    Type.Literal('mfa_already_enrolled'),
    Type.Literal('mfa_invalid_code'),
    Type.Literal('mfa_challenge_not_found'),
    Type.Literal('mfa_flow_expired'),
    Type.Literal('mfa_required'),
    Type.Literal('mfa_not_enrolled'),
    Type.Literal('order_quote_expired'),
    Type.Literal('order_already_filled'),
    Type.Literal('order_already_canceled'),
    Type.Literal('account_not_ready'),
    Type.Literal('insufficient_liquidity'),
    Type.Literal('insufficient_allowance'),
    Type.Literal('transaction_simulation_failed'),
    Type.Literal('delegation_not_found'),
    Type.Literal('delegation_expired'),
    Type.Literal('delegation_revoked'),
    Type.Literal('delegation_not_authorized'),
    Type.Literal('delegation_not_enabled'),
    Type.Literal('network_mismatch'),
    Type.Literal('already_enabled'),
    Type.Literal('payment_session_already_canceled'),
    Type.Literal('payment_session_already_authorized'),
    Type.Literal('payment_session_action_pending'),
    Type.Literal('no_capturable_balance'),
    Type.Literal('no_voidable_balance'),
    Type.Literal('no_refundable_balance'),
    Type.Literal('entity_not_configured_for_payment_acceptance'),
    Type.Literal('entity_not_configured_for_top_up'),
    Type.Literal('daily_transaction_limit_exceeded'),
    Type.Literal('daily_amount_limit_exceeded'),
    Type.Literal('stale_attestation'),
    Type.Literal('moderation_rejected'),
    Type.Literal('mandate_action_pending'),
    Type.Literal('mandate_policy_violation'),
    Type.Literal('mandate_expired'),
    Type.Literal('mandate_canceled'),
    Type.Literal('mandate_revoked'),
    Type.Literal('mandate_invalid_status'),
    Type.Literal('policy_not_applicable'),
  ],
  {
    ref: 'ErrorType',
    description:
      'The code that indicates the type of error that occurred. These error codes can be used to determine how to handle the error.',
    examples: ['invalid_request'],
  },
)

export type ErrorType = Static<typeof ErrorTypeSchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  format: 'uri',
  pattern: '^https?://.*$',
  minLength: 11,
  maxLength: 2048,
  description: 'A valid HTTP or HTTPS URL.',
  examples: ['https://example.com'],
})

export type Url = Static<typeof UrlSchema>

export const CapabilityNameSchema = Type.Union(
  [
    Type.Literal('custodyCrypto'),
    Type.Literal('custodyFiat'),
    Type.Literal('custodyStablecoin'),
    Type.Literal('tradeCrypto'),
    Type.Literal('tradeStablecoin'),
    Type.Literal('transferCrypto'),
    Type.Literal('transferFiat'),
    Type.Literal('transferStablecoin'),
  ],
  {
    ref: 'CapabilityName',
    description:
      'The name of a capability. Capabilities represent granular functional permissions\nthat determine what actions a customer can perform. Each capability must be\nexplicitly requested before use.\n',
    examples: ['custodyCrypto'],
  },
)

export type CapabilityName = Static<typeof CapabilityNameSchema>

export const ErrorSchema = Type.Object(
  {
    errorType: ErrorTypeSchema,
    errorMessage: Type.String({
      description: 'The error message.',
      examples: ['Unable to create EVM account'],
    }),
    correlationId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the request that generated the error. This can be used to help debug issues with the API.',
        examples: ['41deb8d59a9dc9a7-IAD'],
      }),
    ),
    errorLink: Type.Optional(UrlSchema),
    unauthorizedCapabilities: Type.Optional(
      Type.Array(CapabilityNameSchema, {
        description:
          "The capability code(s) that were not authorized for the customer on\nthis request. Present only when `errorType` is\n`customer_not_authorized`; absent for every other error type.\n\nUse this list to render onboarding UX for the listed capabilities, or\nfetch `GET /v2/customers/{customerId}` and inspect each entry's\n`status` / `requirements` to discover what (if anything) can be\nsubmitted to resolve the block.\n",
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'An error response including the code for the type of error and a human-readable message describing the error.',
    examples: [
      {
        errorType: 'invalid_request',
        errorMessage: 'Invalid request.',
        correlationId: '41deb8d59a9dc9a7-IAD',
        errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const ComplianceSchema = Type.Object(
  {
    requesterIpAddress: Type.Optional(
      Type.String({
        description:
          'IPv4 or IPv6 address of the individual (i.e., end-customer) that\ninitiated this request. NOT the IP of the partner server making the\nAPI call.\n',
        examples: ['203.0.113.42'],
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'Compliance',
    description:
      'Compliance context for a request. Carries per-request compliance signals,\nsuch as the IP address of the individual (i.e., end-customer) that\ninitiated the request.\n\nThis object is request-only — it is never echoed back in responses.\nInner fields are write-only.\n',
    examples: [{ requesterIpAddress: '203.0.113.42' }],
  },
)

export type Compliance = Static<typeof ComplianceSchema>

export const CreateAccountRequestSchema = Type.Object(
  {
    owner: Type.Optional(OwnerSchema),
    name: Type.Optional(AccountNameSchema),
    compliance: Type.Optional(ComplianceSchema),
  },
  { ref: 'CreateAccountRequest' },
)

export type CreateAccountRequest = Static<typeof CreateAccountRequestSchema>

export const AccountPolicyIdSchema = Type.String({
  ref: 'AccountPolicyId',
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  description: 'The ID of an account-scoped policy.',
  examples: ['123e4567-e89b-12d3-a456-426614174000'],
})

export type AccountPolicyId = Static<typeof AccountPolicyIdSchema>

export const AppliedAccountPolicySchema = Type.Object(
  { accountId: AccountIdSchema, accountPolicyId: Type.Optional(AccountPolicyIdSchema) },
  {
    ref: 'AppliedAccountPolicy',
    description:
      'The policy applied to an account, if any. `accountPolicyId` is omitted when no policy is applied.',
  },
)

export type AppliedAccountPolicy = Static<typeof AppliedAccountPolicySchema>

export const UpdateAccountPolicyRequestSchema = Type.Object(
  { accountPolicyId: AccountPolicyIdSchema },
  {
    ref: 'UpdateAccountPolicyRequest',
    description: 'The request body to apply a policy to an account.',
  },
)

export type UpdateAccountPolicyRequest = Static<typeof UpdateAccountPolicyRequestSchema>

export const AccountPolicySchema = Type.Object(
  { accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema },
  { ref: 'AccountPolicy', description: 'The policy applied to an account.' },
)

export type AccountPolicy = Static<typeof AccountPolicySchema>

export const AssetSchema = Type.String({
  ref: 'Asset',
  minLength: 1,
  maxLength: 42,
  description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
  examples: ['usd'],
})

export type Asset = Static<typeof AssetSchema>

export const AssetTypeSchema = Type.Union([Type.Literal('fiat'), Type.Literal('crypto')], {
  ref: 'AssetType',
  description: 'The type of the asset.',
  examples: ['crypto'],
})

export type AssetType = Static<typeof AssetTypeSchema>

export const BalancesAssetSchema = Type.Object(
  {
    symbol: AssetSchema,
    type: AssetTypeSchema,
    name: Type.String({ description: 'The name of the asset.' }),
    decimals: Type.Integer({
      description:
        'The number of decimals (i.e. significant digits to the right of the decimal point) supported for the asset.',
    }),
  },
  {
    ref: 'balances_Asset',
    description: 'An asset, e.g. fiat or crypto.',
    examples: [{ symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 }],
  },
)

export type BalancesAsset = Static<typeof BalancesAssetSchema>

export const AmountDetailSchema = Type.Object(
  {
    available: Type.String({
      description: 'The amount that is currently available to be used.',
      examples: ['2.5'],
    }),
    total: Type.String({
      description: 'The total amount, including the amount that is currently on hold.',
      examples: ['3.0'],
    }),
  },
  { ref: 'AmountDetail', description: 'Available and total amounts for a specific currency.' },
)

export type AmountDetail = Static<typeof AmountDetailSchema>

export const BalanceSchema = Type.Object(
  {
    asset: BalancesAssetSchema,
    amount: Type.Record(Type.String(), AmountDetailSchema, {
      description:
        'Amount details denominated in different assets. \n- The keys represent the asset symbols (e.g., "btc", "usd"), - Each value contains available and total amounts. - There will always be an entry for the asset specified in the `asset` field.',
    }),
  },
  {
    ref: 'Balance',
    description: 'A balance of an asset.',
    examples: [
      {
        asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
        amount: {
          btc: { available: '2.5', total: '3.0' },
          usd: { available: '252705.4', total: '303246.48' },
        },
      },
    ],
  },
)

export type Balance = Static<typeof BalanceSchema>

export const BalancesSchema = Type.Object(
  {
    balances: Type.Array(BalanceSchema, {
      description: 'The list of balances.',
      examples: [
        [
          {
            asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
            amount: {
              btc: { available: '2.5', total: '3.0' },
              usd: { available: '252705.4', total: '303246.48' },
            },
          },
        ],
      ],
    }),
  },
  {
    ref: 'Balances',
    description: 'A list of balances for an account.',
    examples: [
      {
        balances: [
          {
            asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
            amount: {
              btc: { available: '2.5', total: '3.0' },
              usd: { available: '252705.4', total: '303246.48' },
            },
          },
          {
            asset: { symbol: 'usd', type: 'fiat', name: 'United States Dollar', decimals: 2 },
            amount: { usd: { available: '90', total: '100' } },
          },
        ],
      },
    ],
  },
)

export type Balances = Static<typeof BalancesSchema>

export const CustomerIdSchema = Type.String({
  ref: 'CustomerId',
  pattern: '^customer_[a-f0-9\\-]{36}$',
  description: 'The ID of the Customer, which is a UUID prefixed by `customer_`.',
  examples: ['customer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
})

export type CustomerId = Static<typeof CustomerIdSchema>

export const CustomerTypeSchema = Type.Literal('individual', {
  ref: 'CustomerType',
  description: 'The type of the customer. Required on create; accepted but ignored on update.\n',
  examples: ['individual'],
})

export type CustomerType = Static<typeof CustomerTypeSchema>

export const CapabilityStatusSchema = Type.Union(
  [
    Type.Literal('unrequested'),
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('inactive'),
  ],
  {
    ref: 'CapabilityStatus',
    description:
      'The status of a capability. Based on recoverability:\n- `unrequested`: Capability has not been requested by the customer\n- `pending`: Customer can take action to resolve (requirements `due` or `rejected`)\n- `active`: Capability is enabled and can be used\n- `inactive`: Permanently blocked - no customer action possible\n',
    examples: ['active'],
  },
)

export type CapabilityStatus = Static<typeof CapabilityStatusSchema>

export const CapabilitySchema = Type.Object(
  {
    requested: Type.Boolean({
      description: 'Whether the customer has explicitly requested this capability.',
      examples: [true],
    }),
    status: CapabilityStatusSchema,
  },
  {
    ref: 'Capability',
    description:
      'The current state of a capability for a customer. The `status` field is always\npresent. When `requested` is `false`, the status will be `unrequested`.\n',
  },
)

export type Capability = Static<typeof CapabilitySchema>

export const CapabilitiesMapSchema = Type.Object(
  {
    custodyCrypto: Type.Optional(CapabilitySchema),
    custodyFiat: Type.Optional(CapabilitySchema),
    custodyStablecoin: Type.Optional(CapabilitySchema),
    tradeCrypto: Type.Optional(CapabilitySchema),
    tradeStablecoin: Type.Optional(CapabilitySchema),
    transferCrypto: Type.Optional(CapabilitySchema),
    transferFiat: Type.Optional(CapabilitySchema),
    transferStablecoin: Type.Optional(CapabilitySchema),
  },
  {
    ref: 'CapabilitiesMap',
    description:
      'The current state of each capability for a Customer. Each capability shows\nwhether it has been requested and its current status.\n',
    examples: [
      {
        custodyCrypto: { requested: true, status: 'active' },
        custodyFiat: { requested: false, status: 'unrequested' },
        custodyStablecoin: { requested: false, status: 'unrequested' },
        tradeCrypto: { requested: false, status: 'unrequested' },
        tradeStablecoin: { requested: false, status: 'unrequested' },
        transferCrypto: { requested: true, status: 'active' },
        transferFiat: { requested: false, status: 'unrequested' },
        transferStablecoin: { requested: false, status: 'unrequested' },
      },
    ],
  },
)

export type CapabilitiesMap = Static<typeof CapabilitiesMapSchema>

export const RequirementStatusSchema = Type.Union(
  [
    Type.Literal('due'),
    Type.Literal('past_due'),
    Type.Literal('pending'),
    Type.Literal('rejected'),
  ],
  {
    ref: 'RequirementStatus',
    description:
      'The current status of a requirement:\n- `due`: Must be submitted and no set deadline has passed\n- `past_due`: Must be submitted and a set deadline has passed\n- `pending`: Submitted, awaiting verification\n- `rejected`: Verification failed - customer must resubmit\n\nFor a Terms of Service requirement, `past_due` applies if any unaccepted\nversion has a deadline set in the past. Otherwise the status is `due`,\nincluding when a version has no deadline and requires immediate acceptance,\nor when every set deadline is in the future and acceptance is in grace.\n\nWhen verification passes, the requirement disappears from the response entirely.\n',
    examples: ['due'],
  },
)

export type RequirementStatus = Static<typeof RequirementStatusSchema>

export const TosVersionIdSchema = Type.String({
  ref: 'TosVersionId',
  minLength: 1,
  maxLength: 64,
  description:
    'Stable, opaque identifier for a specific Terms of Service version\n(for example, `us_individual_2026-05-29`). The same identifier is\nsurfaced on `Customer.requirements.tos.tosVersions[].versionId` (the\nversions a Customer still needs to accept) and on\n`Customer.tosAcceptances[].versionId` (the versions the Customer has\naccepted). Treat the value as opaque and submit it verbatim; the\nidentifier format is stable across API versions, but the set of\nvalid values grows over time as new Terms of Service versions are\npublished.\n',
  examples: ['us_individual_2026-05-29'],
})

export type TosVersionId = Static<typeof TosVersionIdSchema>

export const TermsOfServiceSchema = Type.Object(
  {
    versionId: TosVersionIdSchema,
    deadline: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional deadline by which the Customer must accept this Terms of\nService version, in ISO 8601 / RFC 3339 format. A future deadline is\nnon-blocking grace with requirement status `due`; an elapsed deadline\nproduces `past_due`. When omitted, acceptance is required immediately\nand the requirement status remains `due`.\n',
        examples: ['2026-06-30T23:59:59Z'],
      }),
    ),
    languages: Type.Array(Type.String({ examples: ['en'] }), {
      minItems: 1,
      description:
        'BCP 47 language tags this Terms of Service document can be viewed\nand accepted in. The list is non-empty (every published document\ncarries at least one language). Append the chosen tag to `url` as\n`?lang=<tag>` to fetch the localized document, and submit the same\ntag as `language` on the corresponding `TosAcceptance` to record\nwhich translation the Customer reviewed.\n',
      examples: [['en']],
    }),
    url: UrlSchema,
  },
  {
    ref: 'TermsOfService',
    description:
      'Metadata for one Terms of Service document a Customer may need to\naccept. Each entry represents one logical document (identified by\n`versionId`) that may be published in multiple languages —\n`languages` lists the BCP 47 language tags the document is available\nto view and accept in. An optional `deadline` records the end of a grace\nperiod: a future deadline is non-blocking `due`, an elapsed deadline is\n`past_due`, and no deadline means acceptance is required immediately with\nstatus `due`. `url` is the canonical, language-agnostic document URL;\npartners append `?lang=<tag>` (where `<tag>` is one of `languages`) to\nretrieve a specific translation, and omit the parameter to let the\ndocumentation site choose a default. This API does not serve Terms of\nService body content; this schema describes metadata only.\n',
    examples: [
      {
        versionId: 'us_individual_2026-05-29',
        languages: ['en'],
        url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
      },
    ],
  },
)

export type TermsOfService = Static<typeof TermsOfServiceSchema>

export const TaxFormSchema = Type.Literal('us_w9', {
  ref: 'TaxForm',
  description:
    'Identifier for a tax attestation form a Customer may need to\ncomplete. The same identifier is surfaced on\n`Customer.requirements.taxAttestation.taxForms[]` (the forms a\nCustomer still needs to attest to) and submitted back as `form` on\n`Customer.taxAttestations[]` to record the attestation.\n',
  examples: ['us_w9'],
})

export type TaxForm = Static<typeof TaxFormSchema>

export const RequirementSchema = Type.Object(
  {
    status: RequirementStatusSchema,
    deadline: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Optional aggregate deadline by which this requirement must be satisfied.\n\nFor the `tos` requirement, this is the earliest set deadline among the\nunaccepted required Terms of Service versions listed in `tosVersions`.\nIt is omitted only when none of the unaccepted versions has a deadline.\nDo not infer `past_due` or whether the requirement blocks from this\naggregate field alone; inspect each version's deadline.\n",
      }),
    ),
    impact: Type.Optional(
      Type.Array(CapabilityNameSchema, {
        description:
          'List of capabilities affected by this requirement, sorted alphabetically.\nOnly present for `due`, `past_due`, `pending`, or `rejected` statuses.\n',
        examples: [['custodyCrypto', 'transferCrypto']],
      }),
    ),
    tosVersions: Type.Optional(
      Type.Array(TermsOfServiceSchema, {
        description:
          'Required Terms of Service versions the Customer has not yet\naccepted, with the metadata needed to render an acceptance UI\n(each entry carries a stable `versionId`, the BCP 47\n`languages` the version is published in, an optional per-version\n`deadline`, and a language-agnostic `url`). A missing deadline means\nacceptance is required immediately while the requirement status remains\n`due`; only a set deadline in the past produces `past_due`. This field\nappears only under the requirement key `tos`; do not infer meaning from\n`tosVersions` on other requirement keys. Only populated for the `tos`\nrequirement; omitted on every other requirement key. Submit each\n`versionId` back via `tosAcceptances[].versionId` on `Update Customer`\n(or `Create Customer`) together with `language` and `acceptedAt` to\nclear the requirement.\n',
        examples: [
          [
            {
              versionId: 'us_individual_2026-05-29',
              languages: ['en'],
              url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
            },
          ],
        ],
      }),
    ),
    taxForms: Type.Optional(
      Type.Array(TaxFormSchema, {
        description:
          'Required tax attestation forms the Customer has not yet completed.\nThis field appears only under the requirement key `taxAttestation`.\nSubmit each `form` back via `taxAttestations[].form` on\n`Update Customer` (or `Create Customer`) together with the other\nfields required for that form to clear the requirement.\n\nA recorded form stays valid while the name and taxpayer identification\nnumber it certified stay the same. Changing `firstName`, `lastName`,\nor `fullSsn` afterwards voids it: this requirement returns as `due`\nwith the form listed again and the capabilities in `impact[]` move\nback to `pending` until a new attestation for that form is recorded.\nSending the new attestation in the same update as the change keeps\nthe capabilities active.\n',
        examples: [['us_w9']],
      }),
    ),
  },
  {
    ref: 'Requirement',
    description:
      'A single requirement that a customer must submit to enable capabilities.\nRequirements are only shown for requested capabilities.\n',
    examples: [{ status: 'due', impact: ['custodyCrypto', 'transferCrypto'] }],
  },
)

export type Requirement = Static<typeof RequirementSchema>

export const RequirementsMapSchema = Type.Record(Type.String(), RequirementSchema, {
  ref: 'RequirementsMap',
  description:
    'Map of requirements to be submitted. Each key is the field name\n(e.g., "ssnLast4"), with values to describe its state. Requirements\nare only shown for requested capabilities. When a requirement is\nverified, it disappears from this map.\n\nFor the `tos` key, each entry in `tosVersions[]` has its own optional\ndeadline. The requirement-level `deadline` is an aggregate of those rows:\nthe earliest set deadline among unaccepted versions, not a separate clock.\nA version with no deadline requires immediate acceptance but keeps the\naggregate status `due`. A future deadline is also `due` and represents\nnon-blocking grace. The aggregate status is `past_due` only when at least\none unaccepted version has a deadline set in the past. Do not infer status\nor blocking behavior from omission of the aggregate deadline.\n',
  examples: [
    {
      firstName: { status: 'due', impact: ['custodyCrypto', 'transferCrypto'] },
      fullSsn: { status: 'rejected', impact: ['custodyCrypto'] },
      ssnLast4: { status: 'pending', impact: ['custodyCrypto'] },
      sourceOfFunds: { status: 'due' },
      citizenship: { status: 'due' },
      tos: {
        status: 'due',
        impact: ['transferFiat'],
        tosVersions: [
          {
            versionId: 'us_individual_2026-05-29',
            languages: ['en'],
            url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
          },
        ],
      },
      taxAttestation: { status: 'due', impact: ['transferFiat'], taxForms: ['us_w9'] },
    },
  ],
})

export type RequirementsMap = Static<typeof RequirementsMapSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  format: 'email',
  pattern: "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}/-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
  maxLength: 254,
  description:
    'An email address. Maximum length 254 characters per [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).',
  examples: ['user@example.com'],
})

export type Email = Static<typeof EmailSchema>

export const IndividualSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({ description: 'First name (given name).', examples: ['Jane'] }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'Last name (family name/surname).', examples: ['Doe'] }),
    ),
    email: Type.Optional(EmailSchema),
  },
  {
    ref: 'Individual',
    description:
      'Individual customer data returned on read — the `individual` object on\nGet / Create / Update Customer responses. Only contact-identity fields are\nechoed back; every other field accepted on the `IndividualInput` object\n(`address`, `ssnLast4`, `dateOfBirth`, `fullSsn`, `citizenship`,\n`phoneNumber`, and the CDD fields) is ingestion-only and never returned.\n',
    examples: [{ firstName: 'Jane', lastName: 'Doe', email: 'jane.doe@example.com' }],
  },
)

export type Individual = Static<typeof IndividualSchema>

export const ProjectIdSchema = Type.String({
  ref: 'ProjectId',
  format: 'uuid',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'The ID of the Project, a UUID v4.',
  examples: ['af2937b0-9846-4fe7-bfe9-ccc22d935114'],
})

export type ProjectId = Static<typeof ProjectIdSchema>

export const TosAcceptanceSchema = Type.Object(
  {
    versionId: TosVersionIdSchema,
    language: Type.String({
      description:
        'BCP 47 language tag of the Terms of Service translation the\nCustomer reviewed. At write time the server rejects values that\nare not listed under `languages` on the matching required\ndocument for this Customer (same `versionId` as listed in\n`Customer.requirements.tos.tosVersions[]`).\n',
      examples: ['en'],
    }),
    acceptedAt: Type.String({
      format: 'date-time',
      description:
        'Timestamp at which the Customer accepted the Terms of Service,\nin ISO 8601 / RFC 3339 format. The server may validate or reject\nobviously non-credible timestamps; when enforcement tightens,\nthe authoritative acceptance time may be recorded server-side\ninstead of trusting client-supplied values alone.\n',
      examples: ['2026-04-10T12:00:00Z'],
    }),
  },
  {
    ref: 'TosAcceptance',
    additionalProperties: false,
    description:
      'A single Terms of Service acceptance recorded for a Customer. Submit\none entry per required document listed in\n`Customer.requirements.tos.tosVersions[]` (returned on `Get Customer`,\n`Create Customer`, and `Update Customer`). `language` records the\nsingle translation the Customer actually reviewed.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `Customer.requirements.tos.tosVersions[]`;\nsubmit acceptances for only those new version(s).\n',
    examples: [
      { versionId: 'us_individual_2026-05-29', language: 'en', acceptedAt: '2026-04-10T12:00:00Z' },
    ],
  },
)

export type TosAcceptance = Static<typeof TosAcceptanceSchema>

export const CustomerSchema = Type.Object(
  {
    customerId: CustomerIdSchema,
    type: CustomerTypeSchema,
    capabilities: CapabilitiesMapSchema,
    requirements: RequirementsMapSchema,
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the customer was created.',
        examples: ['2026-01-10T14:25:00Z'],
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the customer was last updated.',
        examples: ['2026-01-10T14:30:00Z'],
        readOnly: true,
      }),
    ),
    individual: Type.Optional(IndividualSchema),
    projectIds: Type.Optional(
      Type.Array(ProjectIdSchema, {
        description: 'The project IDs that this customer is associated with.',
        examples: [[]],
      }),
    ),
    tosAcceptances: Type.Optional(
      Type.Array(TosAcceptanceSchema, {
        description: 'Terms of Service acceptances recorded for the customer.\n',
        examples: [
          [
            {
              versionId: 'us_individual_2026-05-29',
              language: 'en',
              acceptedAt: '2026-04-10T12:00:00Z',
            },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'Customer',
    description: 'A customer record returned on read (Get / Create / Update Customer).',
  },
)

export type Customer = Static<typeof CustomerSchema>

export const CapabilityInputSchema = Type.Object(
  {
    requested: Type.Boolean({
      description: 'Whether to request this capability.',
      examples: [true],
    }),
  },
  {
    ref: 'CapabilityInput',
    additionalProperties: false,
    description: 'Request to enable or disable a capability.',
  },
)

export type CapabilityInput = Static<typeof CapabilityInputSchema>

export const CapabilitiesMapInputSchema = Type.Object(
  {
    custodyCrypto: Type.Optional(CapabilityInputSchema),
    custodyFiat: Type.Optional(CapabilityInputSchema),
    custodyStablecoin: Type.Optional(CapabilityInputSchema),
    tradeCrypto: Type.Optional(CapabilityInputSchema),
    tradeStablecoin: Type.Optional(CapabilityInputSchema),
    transferCrypto: Type.Optional(CapabilityInputSchema),
    transferFiat: Type.Optional(CapabilityInputSchema),
    transferStablecoin: Type.Optional(CapabilityInputSchema),
  },
  {
    ref: 'CapabilitiesMapInput',
    additionalProperties: false,
    description:
      'The capabilities to request for a Customer. Each capability can be\nindividually requested. The requirements to enable each capability\nwill be returned in the response.\n',
    examples: [{ custodyCrypto: { requested: true }, transferCrypto: { requested: true } }],
  },
)

export type CapabilitiesMapInput = Static<typeof CapabilitiesMapInputSchema>

export const PhysicalAddressSchema = Type.Object(
  {
    line1: Type.Optional(
      Type.String({ description: 'Primary street address.', examples: ['123 Market St'] }),
    ),
    line2: Type.Optional(
      Type.String({ description: 'Secondary address information.', examples: ['Suite 400'] }),
    ),
    city: Type.Optional(
      Type.String({ description: 'City or locality.', examples: ['San Francisco'] }),
    ),
    state: Type.Optional(
      Type.String({ description: 'State, province, or region.', examples: ['CA'] }),
    ),
    postCode: Type.Optional(
      Type.String({ description: 'Postal or ZIP code.', examples: ['94105'] }),
    ),
    countryCode: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          'ISO 3166-1 alpha-2 country code (2 characters). See https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes.',
        examples: ['US'],
      }),
    ),
  },
  {
    ref: 'PhysicalAddress',
    description:
      'A physical address with standard address components including street, city, state/province, postal code, and country.',
  },
)

export type PhysicalAddress = Static<typeof PhysicalAddressSchema>

export const CustomerAddressSchema = Type.Intersect(
  [
    PhysicalAddressSchema,
    Type.Object({
      line1: Type.Optional(
        Type.Any({
          description:
            'Number and street. At most 35 characters. Abbreviate a long\nstreet with a postal suffix (`St`, `Ave`, `Blvd`, `Rd`) and\ndrop periods so the unit number still fits.\n',
        }),
      ),
      line2: Type.Optional(
        Type.Any({
          description:
            'Apartment, suite, or other secondary line. At most 35\ncharacters. Abbreviate the same way as `line1`. Omit this\nfield when there is no second line.\n',
        }),
      ),
      city: Type.Optional(Type.Any({ description: 'City or locality. At most 40 characters.\n' })),
      postCode: Type.Optional(
        Type.Any({ description: 'Postal or ZIP code. At most 16 characters.\n' }),
      ),
      countryCode: Type.Optional(
        Type.Literal('US', {
          description:
            'ISO 3166-1 alpha-2 country code. Only US addresses\nare currently supported.\n',
        }),
      ),
      state: Type.Optional(
        Type.Any({
          description:
            'Two-letter US state or territory code (`CA`, `DC`, `PR`),\nwithout a country prefix.\n',
        }),
      ),
    }),
  ],
  {
    ref: 'CustomerAddress',
    description:
      'A US customer address. `line1` and `line2` are each at most 35\ncharacters, `city` is at most 40 characters, and `postCode` is at\nmost 16 characters. `state` is a two-letter US state or territory\ncode. Non-US `countryCode` values are rejected with a 400. A value\nover the maximum is rejected, not truncated.\nShorten a long street the way IRS Publication 4164 shortens\nelectronic `AddressLine1Txt` (35 characters). Use a postal suffix\n(`Street` as `St`, `Avenue` as `Ave`, `Boulevard` as `Blvd`, `Road`\nas `Rd`), write a half as `1/2` with no spaces, replace each period\nwith a single space, and do not use two spaces in a row. Do not\nprefix a house, apartment, route, or PO Box number with `No.`,\n`Num`, `#`, or `Number` (`859 Adams Avenue No 7` fits as\n`859 Adams Ave 7`). Keep the apartment, suite, or box number, and\nput it on `line2` when it does not fit on `line1`.\n',
  },
)

export type CustomerAddress = Static<typeof CustomerAddressSchema>

export const DateOfBirthLenientSchema = Type.Object(
  {
    day: Type.Optional(
      Type.String({
        pattern: '^(?:0?[1-9]|[12][0-9]|3[01])$',
        minLength: 1,
        maxLength: 2,
        description:
          'Day of birth (1-31). Both single-digit ("7") and zero-padded ("07") formats are accepted.',
        examples: ['15'],
      }),
    ),
    month: Type.Optional(
      Type.String({
        pattern: '^(?:0?[1-9]|1[0-2])$',
        minLength: 1,
        maxLength: 2,
        description:
          'Month of birth (1-12). Both single-digit ("4") and zero-padded ("04") formats are accepted.',
        examples: ['08'],
      }),
    ),
    year: Type.Optional(
      Type.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        description: 'Year of birth (four digits).',
        examples: ['1990'],
      }),
    ),
  },
  {
    ref: 'DateOfBirthLenient',
    additionalProperties: false,
    description:
      'Date of birth with lenient formatting. Accepts both zero-padded ("04", "07")\nand single-digit ("4", "7") values for day and month.\n',
    examples: [{ day: '15', month: '08', year: '1990' }],
  },
)

export type DateOfBirthLenient = Static<typeof DateOfBirthLenientSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
  description: 'An ISO 3166-1 alpha-2 country code.',
  examples: ['US'],
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const PhoneNumberSchema = Type.String({
  ref: 'PhoneNumber',
  pattern: '^\\+[1-9]\\d{1,14}$',
  description: 'A phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
  examples: ['+12055555555'],
})

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const IndividualInputSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({
        maxLength: 60,
        description: 'First name (given name). At most 60 characters.',
        examples: ['Jane'],
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        maxLength: 60,
        description: 'Last name (family name/surname). At most 60 characters.',
        examples: ['Doe'],
      }),
    ),
    address: Type.Optional(CustomerAddressSchema),
    ssnLast4: Type.Optional(
      Type.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        description:
          'Last 4 digits of the Social Security Number (US only).\nUsed for identity verification.\n',
        examples: ['6789'],
      }),
    ),
    dateOfBirth: Type.Optional(DateOfBirthLenientSchema),
    fullSsn: Type.Optional(
      Type.String({
        pattern: '^([0-9]{3}-[0-9]{2}-[0-9]{4}|\\*\\*\\*-\\*\\*-[0-9]{4})$',
        description: 'Full Social Security Number (US only).\n',
        examples: ['***-**-6789'],
      }),
    ),
    citizenship: Type.Optional(CountryCodeSchema),
    email: Type.Optional(EmailSchema),
    phoneNumber: Type.Optional(PhoneNumberSchema),
    purposeOfAccount: Type.Optional(
      Type.Union(
        [
          Type.Literal('investing'),
          Type.Literal('long_term_investment'),
          Type.Literal('short_term_investment'),
          Type.Literal('trading'),
          Type.Literal('trading_on_coinbase'),
          Type.Literal('trading_on_other_exchanges'),
          Type.Literal('day_trading'),
          Type.Literal('arbitrage_trading'),
          Type.Literal('online_purchases'),
          Type.Literal('online_payments'),
          Type.Literal('payments_or_gifts'),
          Type.Literal('payments_to_friends'),
          Type.Literal('transfer_crypto'),
          Type.Literal('investing_on_other_exchanges'),
          Type.Literal('business'),
          Type.Literal('other'),
        ],
        { description: 'Primary purpose for using Coinbase services.\n', examples: ['investing'] },
      ),
    ),
    sourceOfFunds: Type.Optional(
      Type.Union(
        [
          Type.Literal('salary'),
          Type.Literal('employment_business_income'),
          Type.Literal('investments'),
          Type.Literal('savings'),
          Type.Literal('pension'),
          Type.Literal('business_earnings'),
          Type.Literal('crypto_assets'),
          Type.Literal('inheritance'),
          Type.Literal('sale_of_assets'),
          Type.Literal('sale_of_company_shares_or_dividends'),
          Type.Literal('sale_of_property'),
          Type.Literal('sale_of_other_assets'),
          Type.Literal('credit_or_loan'),
          Type.Literal('government_benefits_or_credits'),
          Type.Literal('legal_settlement'),
          Type.Literal('family_or_third_party'),
          Type.Literal('lottery_or_gambling'),
          Type.Literal('crypto_mining'),
          Type.Literal('other'),
        ],
        { description: 'Primary source of funds for the account.\n', examples: ['salary'] },
      ),
    ),
    employmentStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('employed_fulltime'),
          Type.Literal('employed_parttime'),
          Type.Literal('self_employed'),
          Type.Literal('employed_government_official'),
          Type.Literal('employed_company_officer_or_board_member'),
          Type.Literal('employed_crypto_related_business'),
          Type.Literal('personal_trader_or_angel_investor'),
          Type.Literal('crypto_miner'),
          Type.Literal('student'),
          Type.Literal('retired'),
          Type.Literal('homemaker'),
          Type.Literal('unemployed'),
          Type.Literal('dependent'),
        ],
        { description: 'Current employment status.\n', examples: ['employed_fulltime'] },
      ),
    ),
    occupation: Type.Optional(
      Type.Union(
        [
          Type.Literal('agriculture'),
          Type.Literal('arts_and_media'),
          Type.Literal('casinos_and_gaming'),
          Type.Literal('construction'),
          Type.Literal('cryptocurrency'),
          Type.Literal('defense'),
          Type.Literal('education'),
          Type.Literal('energy_oil_and_gas'),
          Type.Literal('energy_other'),
          Type.Literal('entertainment'),
          Type.Literal('finance'),
          Type.Literal('financial_services_non_crypto'),
          Type.Literal('fintech_non_crypto_software_development'),
          Type.Literal('fintech_non_crypto_internet_only_financial_institution'),
          Type.Literal('fintech_non_crypto_other'),
          Type.Literal('food_and_hospitality'),
          Type.Literal('government'),
          Type.Literal('health_and_fitness'),
          Type.Literal('healthcare'),
          Type.Literal('healthcare_other'),
          Type.Literal('healthcare_pharmaceuticals'),
          Type.Literal('mining'),
          Type.Literal('mining_crypto'),
          Type.Literal('non_profit_and_charity'),
          Type.Literal('pharma_industry'),
          Type.Literal('politics'),
          Type.Literal('professional_services'),
          Type.Literal('property_and_construction_building_work'),
          Type.Literal('property_and_construction_commercial_and_management'),
          Type.Literal('property_and_construction_design'),
          Type.Literal('real_estate'),
          Type.Literal('retail_fashion'),
          Type.Literal('retail_food_and_beverage'),
          Type.Literal('retail_jewelry_and_antiques'),
          Type.Literal('retail_other'),
          Type.Literal('retail_pharmacy'),
          Type.Literal('technology'),
          Type.Literal('technology_and_it'),
          Type.Literal('transportation'),
          Type.Literal('all_other_industries_and_services'),
          Type.Literal('dependent_student_unemployed'),
          Type.Literal('other'),
        ],
        { description: 'Industry or occupation.\n', examples: ['technology'] },
      ),
    ),
    expectedVolume: Type.Optional(
      Type.Union(
        [
          Type.Literal('under_1k'),
          Type.Literal('1k_to_10k'),
          Type.Literal('10k_to_100k'),
          Type.Literal('100k_to_250k'),
          Type.Literal('250k_to_750k'),
          Type.Literal('750k_to_1_5m'),
          Type.Literal('1_5m_plus'),
        ],
        {
          description:
            'Expected annual volume of activity on the account, expressed as a\ndollar range. Use the dollar-honest ids below:\n\n- `under_1k`: $0 – $1,000\n- `1k_to_10k`: $1,000 – $10,000\n- `10k_to_100k`: $10,000 – $100,000\n- `100k_to_250k`: $100,000 – $250,000\n- `250k_to_750k`: $250,000 – $750,000\n- `750k_to_1_5m`: $750,000 – $1.5M\n- `1_5m_plus`: $1.5M+\n',
          examples: ['under_1k'],
        },
      ),
    ),
  },
  {
    ref: 'IndividualInput',
    additionalProperties: false,
    description:
      'Individual customer data submitted on create / update requests. Fields are\norganized by the capabilities they unlock; not all are required for all\ncustomers (the requirements depend on which capabilities are requested).\nRead responses return the narrower `Individual` object (only `firstName`,\n`lastName`, and `email`), not this full request shape.\n',
    examples: [
      {
        firstName: 'Jane',
        lastName: 'Doe',
        address: {
          line1: '500 Main St',
          city: 'Boston',
          state: 'MA',
          postCode: '02108',
          countryCode: 'US',
        },
        ssnLast4: '6789',
        dateOfBirth: { day: '15', month: '08', year: '1990' },
        email: 'jane.doe@example.com',
        phoneNumber: '+15551234567',
      },
    ],
  },
)

export type IndividualInput = Static<typeof IndividualInputSchema>

export const UsW9AttestationSchema = Type.Object(
  {
    form: Type.Literal('us_w9', {
      description:
        'The tax form being attested to, as listed in\n`Customer.requirements.taxAttestation.taxForms[]`. Must be `us_w9`\nfor this variant.\n',
      examples: ['us_w9'],
    }),
    edeliveryConsent: Type.Boolean({
      description:
        'Whether the Customer consents to electronic delivery (e-delivery) of\ntax documents. Both `true` and `false` are recorded as submitted.\n',
      examples: [true],
    }),
    acceptedAt: Type.String({
      format: 'date-time',
      description:
        'Timestamp at which the Customer completed the tax attestation, in\nISO 8601 / RFC 3339 format. The server may reject obviously\nnon-credible timestamps.\n',
      examples: ['2026-04-17T20:00:00Z'],
    }),
    isExemptBackupWithholding: Type.Boolean({
      description:
        'Whether the Customer is exempt from backup withholding, as certified\non IRS Form W-9.\n',
      examples: [true],
    }),
  },
  {
    ref: 'UsW9Attestation',
    additionalProperties: false,
    description:
      'Tax attestation for IRS Form W-9, used for US persons. Carries the\nW-9-specific backup withholding certification alongside the fields common\nto every form (`edeliveryConsent`, `acceptedAt`).\n',
    examples: [
      {
        form: 'us_w9',
        isExemptBackupWithholding: true,
        edeliveryConsent: true,
        acceptedAt: '2026-04-17T20:00:00Z',
      },
    ],
  },
)

export type UsW9Attestation = Static<typeof UsW9AttestationSchema>

export const TaxAttestationSchema = Type.Union(
  [Type.Intersect([UsW9AttestationSchema, Type.Object({ form: Type.Literal('us_w9') })])],
  {
    ref: 'TaxAttestation',
    description:
      "A single tax attestation recorded for a Customer. Submit one entry per\nrequired form listed in `Customer.requirements.taxAttestation.taxForms[]`\n(returned on `Get Customer`, `Create Customer`, and `Update Customer`\nwhenever a `taxAttestation` requirement is unsatisfied). The `form` field\nselects the variant and determines which additional fields are required.\n\nAn attestation certifies the customer's name and taxpayer identification\nnumber as they are at submission. If `firstName`, `lastName`, or `fullSsn`\nchanges later, the attestation is voided and the `taxAttestation`\nrequirement returns until a new one for the same `form` is submitted;\ninclude it in the same update as the change to avoid an interruption.\n",
  },
)

export type TaxAttestation = Static<typeof TaxAttestationSchema>

export const CustomerWriteBaseSchema = Type.Object(
  {
    type: Type.Optional(CustomerTypeSchema),
    capabilities: Type.Optional(CapabilitiesMapInputSchema),
    individual: Type.Optional(IndividualInputSchema),
    projectIds: Type.Optional(
      Type.Array(ProjectIdSchema, {
        description: 'The project IDs that this customer is associated with.',
        examples: [[]],
      }),
    ),
    tosAcceptances: Type.Optional(
      Type.Array(TosAcceptanceSchema, {
        description:
          'Terms of Service acceptances to record on the customer. Submit one\nentry per required version surfaced inline on\n`requirements.tos.tosVersions[]` (returned by `Get Customer`,\n`Create Customer`, and `Update Customer` whenever a `tos` requirement\nis unsatisfied). The server rejects each acceptance whose `language`\nis not listed under `languages` on the matching required version with\n`errorType: "unsupported_tos_language"`.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `requirements.tos.tosVersions[]`; submit\nacceptances for only those new version(s).\n\nOmit `tosAcceptances` on a partial update to leave previously recorded\nacceptances unchanged. Sending `tosAcceptances: []` is invalid\n(`errorType: "invalid_request"`) because it would clear all acceptances\nwithout replacing them; omit the field entirely when you are not\nupdating Terms of Service acceptances.\n',
        examples: [
          [
            {
              versionId: 'us_individual_2026-05-29',
              language: 'en',
              acceptedAt: '2026-04-10T12:00:00Z',
            },
          ],
        ],
      }),
    ),
    taxAttestations: Type.Optional(
      Type.Array(TaxAttestationSchema, {
        description:
          'Tax attestations to record on the customer. Submit one entry per\nrequired form surfaced inline on\n`requirements.taxAttestation.taxForms[]` (returned by `Get Customer`,\n`Create Customer`, and `Update Customer` whenever a `taxAttestation`\nrequirement is unsatisfied). The required fields per entry depend on\n`form`; see `TaxAttestation`. This field is ingestion-only and is\nnever returned on read.\n\nOmit `taxAttestations` on a partial update to leave previously\nrecorded attestations unchanged. Sending `taxAttestations: []` is\ninvalid (`errorType: "invalid_request"`) because it would clear all\nattestations without replacing them; omit the field entirely when you\nare not updating tax attestations.\n',
        examples: [
          [
            {
              form: 'us_w9',
              isExemptBackupWithholding: true,
              edeliveryConsent: true,
              acceptedAt: '2026-04-17T20:00:00Z',
            },
          ],
        ],
        writeOnly: true,
      }),
    ),
    compliance: Type.Optional(ComplianceSchema),
  },
  {
    ref: 'CustomerWriteBase',
    additionalProperties: false,
    description:
      'Fields accepted on customer create and update requests. Shared by\n`CreateCustomerRequest` and `UpdateCustomerRequest`; excludes the\nserver-managed response-only fields that appear on `Customer`.\n',
  },
)

export type CustomerWriteBase = Static<typeof CustomerWriteBaseSchema>

export const CreateCustomerRequestSchema = Type.Intersect(
  [CustomerWriteBaseSchema, Type.Object({}, { required: ['type'] })],
  { ref: 'CreateCustomerRequest' },
)

export type CreateCustomerRequest = Static<typeof CreateCustomerRequestSchema>

export const UpdateCustomerRequestSchema = CustomerWriteBaseSchema

export type UpdateCustomerRequest = Static<typeof UpdateCustomerRequestSchema>

export const DepositDestinationTypeSchema = Type.Union(
  [Type.Literal('crypto'), Type.Literal('fiat')],
  {
    ref: 'DepositDestinationType',
    description: 'The type of deposit destination.',
    examples: ['crypto'],
  },
)

export type DepositDestinationType = Static<typeof DepositDestinationTypeSchema>

export const DepositDestinationStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('inactive'), Type.Literal('pending')],
  {
    ref: 'DepositDestinationStatus',
    description: 'The status of the deposit destination.',
    examples: ['active'],
  },
)

export type DepositDestinationStatus = Static<typeof DepositDestinationStatusSchema>

export const DepositDestinationIdSchema = Type.String({
  ref: 'DepositDestinationId',
  pattern: '^depositDestination_[a-f0-9\\-]{36}$',
  description:
    'The ID of the Deposit Destination, which is a UUID prefixed by the string `depositDestination_`.',
  examples: ['depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
})

export type DepositDestinationId = Static<typeof DepositDestinationIdSchema>

export const PaymentNetworkSchema = Type.Union(
  [
    Type.Literal('base'),
    Type.Literal('ethereum'),
    Type.Literal('solana'),
    Type.Literal('arbitrum'),
    Type.Literal('optimism'),
    Type.Literal('polygon'),
    Type.Literal('monad'),
    Type.Literal('sui'),
    Type.Literal('avacchain'),
    Type.Literal('tempo'),
  ],
  {
    ref: 'PaymentNetwork',
    description: 'The blockchain network for crypto payments, transfers, and deposit destinations.',
    examples: ['base'],
  },
)

export type PaymentNetwork = Static<typeof PaymentNetworkSchema>

export const BlockchainAddressSchema = Type.String({
  ref: 'BlockchainAddress',
  minLength: 1,
  maxLength: 128,
  description:
    'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
  examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
})

export type BlockchainAddress = Static<typeof BlockchainAddressSchema>

export const DepositDestinationCryptoSchema = Type.Object(
  { network: PaymentNetworkSchema, address: BlockchainAddressSchema },
  {
    ref: 'DepositDestinationCrypto',
    description:
      'Crypto-specific deposit destination details. In responses, this object is always present. Contains the network and address for the deposit destination.',
    examples: [{ network: 'base', address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' }],
  },
)

export type DepositDestinationCrypto = Static<typeof DepositDestinationCryptoSchema>

export const DepositDestinationTargetAccountSchema = Type.Object(
  { accountId: Type.Optional(AccountIdSchema), asset: AssetSchema },
  {
    ref: 'DepositDestinationTargetAccount',
    additionalProperties: false,
    description: 'The account and asset where incoming deposits should be credited.',
    examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' }],
  },
)

export type DepositDestinationTargetAccount = Static<typeof DepositDestinationTargetAccountSchema>

export const DestinationTagSchema = Type.String({
  ref: 'DestinationTag',
  description:
    'The destination tag of the onchain address. Destination tags are used by certain networks\n(primarily XRP/Ripple) to identify specific recipients when multiple users share a single address.\nThe tag ensures funds are credited to the correct account within the shared address.\n\nExamples by network:\n- XRP/Ripple: Numeric values like "1234567890" or "123456"\n- Stellar (XLM): Memos which can be text, ID, or hash format\n\nNote: Most networks (Ethereum, Bitcoin, Solana) do not use destination tags.\n',
  examples: ['1234567890'],
})

export type DestinationTag = Static<typeof DestinationTagSchema>

export const OnchainAddressSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    network: PaymentNetworkSchema,
    destinationTag: Type.Optional(DestinationTagSchema),
    asset: AssetSchema,
  },
  {
    ref: 'OnchainAddress',
    description: 'The target of the payment is an onchain address.',
    examples: [
      { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base', asset: 'usdc' },
    ],
  },
)

export type OnchainAddress = Static<typeof OnchainAddressSchema>

export const DepositDestinationTargetOnchainAddressSchema = OnchainAddressSchema

export type DepositDestinationTargetOnchainAddress = Static<
  typeof DepositDestinationTargetOnchainAddressSchema
>

export const DepositDestinationTargetSchema = Type.Union(
  [DepositDestinationTargetAccountSchema, DepositDestinationTargetOnchainAddressSchema],
  { ref: 'DepositDestinationTarget', description: 'The intended target for deposited funds.' },
)

export type DepositDestinationTarget = Static<typeof DepositDestinationTargetSchema>

export const MetadataSchema = Type.Record(
  Type.String(),
  Type.String({ minLength: 0, maxLength: 500 }),
  {
    ref: 'Metadata',
    maxProperties: 10,
    description:
      'Optional metadata as key-value pairs. Use this to store additional structured information on a resource, such as customer IDs, order references, or any application-specific data. Up to 10 key/value pairs may be provided. Keys and values are both strings. Keys must be ≤ 40 characters; values must be ≤ 500 characters.',
    examples: [{ customer_id: 'cust_12345', order_reference: 'order-67890' }],
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const CryptoDepositDestinationSchema = Type.Object(
  {
    depositDestinationId: DepositDestinationIdSchema,
    accountId: AccountIdSchema,
    type: Type.Literal('crypto', {
      description: 'The type of deposit destination.',
      examples: ['crypto'],
    }),
    crypto: DepositDestinationCryptoSchema,
    target: Type.Optional(DepositDestinationTargetSchema),
    status: DepositDestinationStatusSchema,
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the deposit destination was created.',
      examples: ['2023-10-08T14:30:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the deposit destination was last updated.',
      examples: ['2023-10-08T14:30:00Z'],
    }),
  },
  {
    ref: 'CryptoDepositDestination',
    description: 'A cryptocurrency deposit destination.',
    examples: [
      {
        depositDestinationId: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'crypto',
        crypto: { network: 'base', address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' },
        target: { accountId: 'account_bf3847c1-a957-5ae8-cfa0-ddd33e046225', asset: 'usd' },
        status: 'active',
        metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
        createdAt: '2023-10-08T14:30:00Z',
        updatedAt: '2023-10-08T14:30:00Z',
      },
    ],
  },
)

export type CryptoDepositDestination = Static<typeof CryptoDepositDestinationSchema>

export const FiatAccountNumberSchema = Type.String({
  ref: 'FiatAccountNumber',
  pattern: '^[0-9]{4,17}$',
  description: 'The bank account number.',
  examples: ['123456789'],
})

export type FiatAccountNumber = Static<typeof FiatAccountNumberSchema>

export const DepositDestinationPaymentRailSchema = Type.Union(
  [Type.Literal('ach'), Type.Literal('fedwire')],
  {
    ref: 'DepositDestinationPaymentRail',
    description: 'A payment rail supported by a fiat deposit destination.',
    examples: ['ach'],
  },
)

export type DepositDestinationPaymentRail = Static<typeof DepositDestinationPaymentRailSchema>

export const BankAccountUSSchema = Type.Object(
  {
    accountType: Type.Literal('us_bank', {
      description:
        'The type of bank account, based on the account identification scheme (e.g., `us_bank`).',
      examples: ['us_bank'],
    }),
    currency: Type.Literal('usd', {
      description: 'The fiat currency for the deposit destination.',
      examples: ['usd'],
    }),
    bankName: Type.String({
      description: 'The name of the bank holding the account.',
      examples: ['Citibank N.A.'],
    }),
    beneficiaryName: Type.String({
      description: 'The name of the account beneficiary.',
      examples: ['John Smith'],
    }),
    routingNumber: Type.String({
      pattern: '^[0-9]{9}$',
      description: 'The ABA routing number of the bank.',
      examples: ['987654321'],
    }),
    accountNumber: FiatAccountNumberSchema,
    bankAddress: Type.Optional(
      Type.String({
        description: 'The address of the bank. Present when required by the receiving institution.',
        examples: ['399 Park Avenue, New York, NY 10022'],
      }),
    ),
    referenceCode: Type.Optional(
      Type.String({
        description:
          'A reference code that must be included in the payment memo or reference field so the receiving institution can route the deposit to the correct account. Only present when required by the receiving institution.',
        examples: ['CBAUSD1A2B3C4D'],
      }),
    ),
    supportedRails: Type.Array(DepositDestinationPaymentRailSchema, {
      description: 'The payment rails this account can receive deposits on.',
      examples: [['ach', 'fedwire']],
    }),
  },
  {
    ref: 'BankAccountUS',
    description: 'A US bank account identified by ABA routing number and account number.',
    examples: [
      {
        accountType: 'us_bank',
        currency: 'usd',
        bankName: 'Citibank N.A.',
        beneficiaryName: 'John Smith',
        routingNumber: '987654321',
        accountNumber: '123456789',
        bankAddress: '399 Park Avenue, New York, NY 10022',
        supportedRails: ['ach', 'fedwire'],
      },
    ],
  },
)

export type BankAccountUS = Static<typeof BankAccountUSSchema>

export const DepositDestinationFiatSchema = Type.Union(
  [Type.Intersect([BankAccountUSSchema, Type.Object({ accountType: Type.Literal('us_bank') })])],
  {
    ref: 'DepositDestinationFiat',
    description:
      'Fiat bank account details for a deposit destination. The `accountType` field indicates the account identification scheme and determines which fields are present.',
  },
)

export type DepositDestinationFiat = Static<typeof DepositDestinationFiatSchema>

export const FiatDepositDestinationSchema = Type.Object(
  {
    depositDestinationId: DepositDestinationIdSchema,
    accountId: AccountIdSchema,
    type: Type.Literal('fiat', {
      description: 'The type of deposit destination.',
      examples: ['fiat'],
    }),
    fiat: DepositDestinationFiatSchema,
    target: Type.Optional(DepositDestinationTargetSchema),
    status: DepositDestinationStatusSchema,
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the deposit destination was created.',
      examples: ['2025-06-01T00:00:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the deposit destination was last updated.',
      examples: ['2025-06-01T00:00:00Z'],
    }),
  },
  {
    ref: 'FiatDepositDestination',
    description:
      'A fiat deposit destination. Represents a single bank account provisioned at a single banking partner. Each deposit destination has one status and one lifecycle. The `fiat` object contains the bank account details, keyed by account type.',
    examples: [
      {
        depositDestinationId: 'depositDestination_cf4958d2-b068-6bf9-da01-eee44f157336',
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'fiat',
        status: 'pending',
        fiat: {
          accountType: 'us_bank',
          currency: 'usd',
          bankName: 'Citibank N.A.',
          beneficiaryName: 'John Smith',
          routingNumber: '987654321',
          accountNumber: '123456789',
          bankAddress: '399 Park Avenue, New York, NY 10022',
          supportedRails: ['ach', 'fedwire'],
        },
        target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
        createdAt: '2025-06-01T00:00:00Z',
        updatedAt: '2025-06-01T00:00:00Z',
      },
    ],
  },
)

export type FiatDepositDestination = Static<typeof FiatDepositDestinationSchema>

export const DepositDestinationSchema = Type.Union(
  [
    Type.Intersect([CryptoDepositDestinationSchema, Type.Object({ type: Type.Literal('crypto') })]),
    Type.Intersect([FiatDepositDestinationSchema, Type.Object({ type: Type.Literal('fiat') })]),
  ],
  {
    ref: 'DepositDestination',
    description: 'A deposit destination for receiving funds to an account.',
  },
)

export type DepositDestination = Static<typeof DepositDestinationSchema>

export const CreateDepositDestinationRequestBaseSchema = Type.Object(
  {
    accountId: AccountIdSchema,
    type: DepositDestinationTypeSchema,
    target: Type.Optional(DepositDestinationTargetSchema),
    metadata: Type.Optional(MetadataSchema),
    compliance: Type.Optional(ComplianceSchema),
  },
  {
    ref: 'CreateDepositDestinationRequestBase',
    description: 'Common fields for creating a deposit destination.',
    examples: [
      {
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'crypto',
        target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
      },
    ],
  },
)

export type CreateDepositDestinationRequestBase = Static<
  typeof CreateDepositDestinationRequestBaseSchema
>

export const CreateDepositDestinationCryptoSchema = Type.Object(
  { network: PaymentNetworkSchema },
  {
    ref: 'CreateDepositDestinationCrypto',
    description: 'Crypto-specific details for creating a deposit destination.',
    examples: [{ network: 'base' }],
  },
)

export type CreateDepositDestinationCrypto = Static<typeof CreateDepositDestinationCryptoSchema>

export const CreateCryptoDepositDestinationRequestSchema = Type.Intersect(
  [
    CreateDepositDestinationRequestBaseSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('crypto')),
      crypto: CreateDepositDestinationCryptoSchema,
    }),
  ],
  {
    ref: 'CreateCryptoDepositDestinationRequest',
    description:
      'Request to create a new crypto deposit destination. Provide the crypto-specific details.',
    examples: [
      {
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'crypto',
        crypto: { network: 'base' },
        target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
        metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
      },
    ],
  },
)

export type CreateCryptoDepositDestinationRequest = Static<
  typeof CreateCryptoDepositDestinationRequestSchema
>

export const CreateDepositDestinationFiatSchema = Type.Object(
  {
    currency: Type.Literal('usd', {
      description: 'The fiat currency for the deposit destination.',
      examples: ['usd'],
    }),
    paymentRail: Type.Optional(DepositDestinationPaymentRailSchema),
  },
  {
    ref: 'CreateDepositDestinationFiat',
    description:
      "Fiat-specific request fields for creating a deposit destination. The server determines the account type and provisioning method based on the account's eligibility. Optionally specify a `paymentRail` to target a specific payment rail, which may influence banking partner selection.",
    examples: [{ currency: 'usd' }],
  },
)

export type CreateDepositDestinationFiat = Static<typeof CreateDepositDestinationFiatSchema>

export const CreateFiatDepositDestinationRequestSchema = Type.Intersect(
  [
    CreateDepositDestinationRequestBaseSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('fiat')),
      fiat: CreateDepositDestinationFiatSchema,
    }),
  ],
  {
    ref: 'CreateFiatDepositDestinationRequest',
    examples: [
      {
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'fiat',
        fiat: { currency: 'usd' },
        target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
      },
    ],
  },
)

export type CreateFiatDepositDestinationRequest = Static<
  typeof CreateFiatDepositDestinationRequestSchema
>

export const CreateDepositDestinationRequestSchema = Type.Union(
  [
    Type.Intersect([
      CreateCryptoDepositDestinationRequestSchema,
      Type.Object({ type: Type.Literal('crypto') }),
    ]),
    Type.Intersect([
      CreateFiatDepositDestinationRequestSchema,
      Type.Object({ type: Type.Literal('fiat') }),
    ]),
  ],
  {
    ref: 'CreateDepositDestinationRequest',
    description:
      'Request to create a new deposit destination. Provide the type-specific details matching the chosen `type`.',
  },
)

export type CreateDepositDestinationRequest = Static<typeof CreateDepositDestinationRequestSchema>

export const TransferStatusSchema = Type.Union(
  [
    Type.Literal('quoted'),
    Type.Literal('processing'),
    Type.Literal('completed'),
    Type.Literal('failed'),
  ],
  {
    ref: 'TransferStatus',
    description:
      'The current status of the transfer, indicating what action you need to take next. Required when validateOnly is false.',
    examples: ['quoted'],
  },
)

export type TransferStatus = Static<typeof TransferStatusSchema>

export const TransfersAccountSchema = Type.Object(
  { accountId: AccountIdSchema, asset: AssetSchema },
  {
    ref: 'transfers_Account',
    description: 'The Account specific details for the transfer.',
    examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
  },
)

export type TransfersAccount = Static<typeof TransfersAccountSchema>

export const PaymentMethodIdSchema = Type.String({
  ref: 'PaymentMethodId',
  pattern: '^paymentMethod_[a-f0-9\\-]{36}$',
  description:
    'The ID of the Payment Method, which is a UUID prefixed by the string `paymentMethod_`.',
  examples: ['paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324'],
})

export type PaymentMethodId = Static<typeof PaymentMethodIdSchema>

export const PaymentMethodSchema = Type.Object(
  { paymentMethodId: PaymentMethodIdSchema, asset: AssetSchema },
  {
    ref: 'PaymentMethod',
    description: 'The Payment Method specific details for the transfer.',
    examples: [
      { paymentMethodId: 'paymentMethod_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
    ],
  },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const AchDepositSourceSchema = Type.Object(
  {
    currency: AssetSchema,
    companyName: Type.String({
      maxLength: 16,
      description: 'The company name from the ACH batch header record. Masked on webhook payloads.',
      examples: ['Acme Corp'],
    }),
    companyEntryDescription: Type.String({
      maxLength: 10,
      description: 'The company entry description from the ACH batch header record.',
      examples: ['PAYROLL'],
    }),
    individualIdentificationNumber: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          'The individual identification number from the ACH entry detail record. For Person-to-Person WEB credit Entries, this field is required and contains the name of the consumer Originator. Masked on webhook payloads.',
        examples: ['JANE DOE'],
      }),
    ),
  },
  {
    ref: 'AchDepositSource',
    description:
      'The originating ACH deposit details for the transfer source. Present when funds were deposited via ACH into a deposit destination.',
    examples: [
      {
        currency: 'usd',
        companyName: 'Acme Corp',
        companyEntryDescription: 'PAYROLL',
        individualIdentificationNumber: 'JANE DOE',
      },
    ],
  },
)

export type AchDepositSource = Static<typeof AchDepositSourceSchema>

export const FedwireDepositSourceSchema = Type.Object(
  {
    currency: AssetSchema,
    omad: Type.String({
      maxLength: 22,
      description:
        'The Output Message Accountability Data (OMAD), a unique identifier assigned by the Fedwire network to the wire transfer message. Returned empty for entity Fedwire deposits.',
      examples: ['20240101MMQFMP2P000001'],
    }),
    accountNumber: Type.String({
      minLength: 4,
      maxLength: 17,
      description:
        "The originator's bank account number. Masked on webhook payloads. Returned empty for entity Fedwire deposits.",
      examples: ['89770098'],
    }),
    originatorName: Type.String({
      maxLength: 35,
      description:
        'The name of the originator. Masked on webhook payloads. Returned empty for entity Fedwire deposits.',
      examples: ['Acme Corp'],
    }),
    originatorToBeneficiary: Type.Optional(
      Type.Array(Type.String({ maxLength: 35 }), {
        maxItems: 4,
        description:
          'The Originator to Beneficiary Information (OBI) lines from the Fedwire message. Up to 4 lines, each up to 35 characters. Free-form and may contain identifying information about the originator. Masked on webhook payloads. May be absent for entity Fedwire deposits.',
        examples: [['Invoice 1234', 'Payment for services rendered']],
      }),
    ),
  },
  {
    ref: 'FedwireDepositSource',
    description:
      'The originating Fedwire deposit details for the transfer source. Present when funds were deposited via Fedwire into a deposit destination. Sender details (`omad`, `accountNumber`, `originatorName`, and `originatorToBeneficiary`) are not captured for entity-owned Fedwire deposits: the first three are returned empty and `originatorToBeneficiary` may be absent. Match those deposits by deposit destination and reference code rather than by sender.',
    examples: [
      {
        currency: 'usd',
        omad: '20240101MMQFMP2P000001',
        accountNumber: '89770098',
        originatorName: 'Acme Corp',
        originatorToBeneficiary: ['Invoice 1234', 'Payment for services rendered'],
      },
    ],
  },
)

export type FedwireDepositSource = Static<typeof FedwireDepositSourceSchema>

export const TransferSourceSchema = Type.Union(
  [
    TransfersAccountSchema,
    PaymentMethodSchema,
    OnchainAddressSchema,
    AchDepositSourceSchema,
    FedwireDepositSourceSchema,
  ],
  { ref: 'TransferSource', description: 'The source of the transfer.', examples: [{}] },
)

export type TransferSource = Static<typeof TransferSourceSchema>

export const EmailAddressSchema = Type.Object(
  { email: EmailSchema },
  {
    ref: 'EmailAddress',
    description: 'The target of the payment is an email address.',
    examples: [{ email: 'recipient@example.com' }],
  },
)

export type EmailAddress = Static<typeof EmailAddressSchema>

export const EmailInstrumentSchema = Type.Intersect(
  [EmailAddressSchema, Type.Object({ asset: AssetSchema })],
  {
    ref: 'EmailInstrument',
    description: 'The target of the payment is an email address.',
    examples: [{ email: 'recipient@example.com', asset: 'usd' }],
  },
)

export type EmailInstrument = Static<typeof EmailInstrumentSchema>

export const TransferTargetSchema = Type.Union(
  [TransfersAccountSchema, PaymentMethodSchema, OnchainAddressSchema, EmailInstrumentSchema],
  { ref: 'TransferTarget', description: 'The target of the transfer.', examples: [{}] },
)

export type TransferTarget = Static<typeof TransferTargetSchema>

export const TransferExchangeRateSchema = Type.Object(
  {
    sourceAsset: AssetSchema,
    targetAsset: AssetSchema,
    rate: Type.String({
      description:
        'The exchange rate value as a decimal string. Indicates how many units of the target asset equal one unit of the source asset.',
      examples: ['1'],
    }),
  },
  {
    ref: 'TransferExchangeRate',
    description:
      'Exchange rate information for currency conversion. The rate indicates how much of the target asset is equivalent to one unit of the source asset.',
    examples: [{ sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' }],
  },
)

export type TransferExchangeRate = Static<typeof TransferExchangeRateSchema>

export const TransferFeeSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('bank'),
        Type.Literal('conversion'),
        Type.Literal('network'),
        Type.Literal('other'),
      ],
      { description: 'The type of the fee, indicating its purpose.', examples: ['network'] },
    ),
    amount: Type.String({
      description: 'The amount of the fee in units of the asset specified by `asset`.',
      examples: ['1500000'],
    }),
    asset: AssetSchema,
  },
  { ref: 'TransferFee', description: 'A single fee for a transfer.' },
)

export type TransferFee = Static<typeof TransferFeeSchema>

export const TransferFeesSchema = Type.Array(TransferFeeSchema, {
  ref: 'TransferFees',
  description:
    'The fees associated with this transfer. Different transfer types have different fee structures.\n\n**NOTE:** These examples are not exhaustive.\n\nCommon examples:\n* **Crypto transfers**: Network fees (gas) paid in the native token\n* **Fiat conversions**: Processing fees + exchange fees in USD\n* **Wire transfers**: Wire fees ($15) + processing fees ($5) in USD\n* **Crypto conversions**: Spread fees paid in the source asset.',
  examples: [
    [
      { type: 'bank', amount: '20', asset: 'usd' },
      { type: 'conversion', amount: '1.00', asset: 'usdc' },
      { type: 'network', amount: '0.01', asset: 'usdc' },
    ],
  ],
})

export type TransferFees = Static<typeof TransferFeesSchema>

export const TransferEstimateSchema = Type.Object(
  {
    exchangeRate: Type.Optional(TransferExchangeRateSchema),
    targetAmount: Type.Optional(
      Type.String({
        description:
          'Estimated amount of the target asset that will be received, as a decimal string in standard unit denomination.',
        examples: ['85.00'],
      }),
    ),
    targetAsset: Type.Optional(AssetSchema),
    fees: Type.Optional(TransferFeesSchema),
    estimatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this estimate was captured.',
      examples: ['2023-10-08T14:30:00Z'],
    }),
  },
  {
    ref: 'TransferEstimate',
    description:
      "Captures estimated values for transfers where amounts can't be guaranteed (e.g., USDC -> EURC).\n\nThe values in `estimate` are not modified after a transfer is executed. They are preserved as an immutable record of the original pre-execution snapshot.\n\nThe actual executed values are populated in the `transfer` resource post-execution.",
    examples: [
      {
        exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
        targetAmount: '85.00',
        targetAsset: 'eur',
        fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
        estimatedAt: '2023-10-08T14:30:00Z',
      },
    ],
  },
)

export type TransferEstimate = Static<typeof TransferEstimateSchema>

export const TransferFailureCodeSchema = Type.Union(
  [
    Type.Literal('risk_review_rejected'),
    Type.Literal('insufficient_balance'),
    Type.Literal('quote_validation_failed'),
    Type.Literal('validation_failed'),
    Type.Literal('timeout'),
    Type.Literal('reversed'),
    Type.Literal('provider_error'),
    Type.Literal('internal_error'),
    Type.Literal('capability_rejected'),
    Type.Literal('generic_failure'),
  ],
  {
    ref: 'TransferFailureCode',
    description:
      'A stable, machine-readable code indicating why the transfer reached the terminal `failed` state. New values may be added over time, so clients should tolerate an unrecognized value by falling back to `failureMessage`. See the [failures reference](https://docs.cdp.coinbase.com/api-reference/v2/failures#transfers) for per-code detail, including retry guidance.',
    examples: ['insufficient_balance'],
  },
)

export type TransferFailureCode = Static<typeof TransferFailureCodeSchema>

export const TransferFailureDetailsSchema = Type.Object(
  {
    failureCode: TransferFailureCodeSchema,
    failureMessage: Type.String({
      description: 'A human-readable description of why the transfer failed.',
      examples: ['Insufficient balance to complete this transfer.'],
    }),
    failureLink: UrlSchema,
  },
  {
    ref: 'TransferFailureDetails',
    description:
      'Structured, machine-readable information about why a transfer failed. Always present when `status` is `failed` (a `generic_failure` code is used when no more specific code applies), and omitted otherwise.',
    examples: [
      {
        failureCode: 'insufficient_balance',
        failureMessage: 'Insufficient balance to complete this transfer.',
        failureLink: 'https://docs.cdp.coinbase.com/api-reference/v2/failures#insufficient_balance',
      },
    ],
  },
)

export type TransferFailureDetails = Static<typeof TransferFailureDetailsSchema>

export const DepositDestinationReferenceSchema = Type.Object(
  { id: DepositDestinationIdSchema },
  {
    ref: 'DepositDestinationReference',
    description: 'A reference to the deposit destination associated with the transfer.',
    examples: [{ id: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' }],
  },
)

export type DepositDestinationReference = Static<typeof DepositDestinationReferenceSchema>

export const TravelRuleStatusSchema = Type.Union(
  [Type.Literal('incomplete'), Type.Literal('completed')],
  {
    ref: 'TravelRuleStatus',
    description: 'The status of a travel rule submission.',
    examples: ['incomplete'],
  },
)

export type TravelRuleStatus = Static<typeof TravelRuleStatusSchema>

export const TransferDetailsSchema = Type.Object(
  {
    depositDestination: Type.Optional(DepositDestinationReferenceSchema),
    onchainTransactions: Type.Optional(
      Type.Array(
        Type.Object(
          {
            transactionHash: Type.String({
              description: 'The transaction hash.',
              examples: ['0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb'],
            }),
            network: PaymentNetworkSchema,
          },
          { description: 'An onchain transaction associated with the transfer.' },
        ),
        {
          description: 'The onchain transactions associated with the transfer.',
          examples: [
            [
              {
                transactionHash:
                  '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
                network: 'base',
              },
            ],
          ],
        },
      ),
    ),
    travelRule: Type.Optional(
      Type.Object(
        {
          status: Type.Optional(TravelRuleStatusSchema),
          statusMessage: Type.Optional(
            Type.String({
              description:
                'Additional details about the current travel rule status. For example, when status is `incomplete`, this may indicate the specific missing information required to proceed.',
              examples: ['Originator date of birth is required.'],
            }),
          ),
        },
        {
          description:
            'Travel rule compliance status for deposit transfers. Present when the transfer requires travel rule information.',
          examples: [
            { status: 'incomplete', statusMessage: 'Originator date of birth is required.' },
          ],
        },
      ),
    ),
  },
  {
    ref: 'TransferDetails',
    description:
      'Additional details about the transfer. For example, if the transfer was sent to a deposit destination, the information about that destination will be included in this field.',
    examples: [
      {
        depositDestination: { id: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' },
        onchainTransactions: [
          {
            transactionHash: '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
            network: 'base',
          },
        ],
      },
    ],
  },
)

export type TransferDetails = Static<typeof TransferDetailsSchema>

export const TransferSchema = Type.Object(
  {
    transferId: Type.Optional(
      Type.String({
        description: 'The ID of the transfer. Required when validateOnly is false.',
        examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    ),
    status: Type.Optional(TransferStatusSchema),
    source: TransferSourceSchema,
    target: TransferTargetSchema,
    sourceAmount: Type.Optional(
      Type.String({
        description:
          'The amount of the source asset that will be transferred out, as a decimal string in standard unit denomination.',
        examples: ['103.50'],
      }),
    ),
    sourceAsset: Type.Optional(AssetSchema),
    targetAmount: Type.Optional(
      Type.String({
        description:
          'The amount of the target asset received, as a decimal string in standard unit denomination. May be omitted in the `quoted` state if the value cannot be guaranteed; see `estimate.targetAmount` for the expected value. Populated with the actual executed amount once the transfer completes.',
        examples: ['100.00'],
      }),
    ),
    targetAsset: Type.Optional(AssetSchema),
    exchangeRate: Type.Optional(TransferExchangeRateSchema),
    fees: Type.Optional(TransferFeesSchema),
    estimate: Type.Optional(TransferEstimateSchema),
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the transfer was completed.',
        examples: ['2025-01-01T00:05:00Z'],
      }),
    ),
    failureReason: Type.Optional(
      Type.String({
        description:
          'The reason for failure, if the transfer failed. Only present when status is `failed`.',
        examples: ['Insufficient balance to complete this transfer.'],
      }),
    ),
    failureDetails: Type.Optional(TransferFailureDetailsSchema),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when this transfer will expire if not executed. Only present for `quoted` status. A new transfer must be created to obtain an updated quote after expiration. Required when validateOnly is false.',
        examples: ['2025-01-01T00:15:00Z'],
      }),
    ),
    executedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transfer was executed and moved to processing. Only present when status has progressed beyond `quoted`.',
        examples: ['2025-01-01T00:01:30Z'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transfer was created. Required when validateOnly is false.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transfer was last updated. Required when validateOnly is false.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    details: Type.Optional(TransferDetailsSchema),
  },
  {
    ref: 'Transfer',
    description:
      'A Transfer represents all the information needed to execute a transfer and tracks the lifecycle of a transfer from initiation through completion or failure.',
    examples: [
      {
        transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        status: 'completed',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
        target: {
          address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          network: 'base',
          asset: 'usdc',
        },
        sourceAmount: '103.50',
        sourceAsset: 'usd',
        targetAmount: '100.00',
        targetAsset: 'usdc',
        completedAt: '2025-01-01T00:05:00Z',
        createdAt: '2025-01-01T00:00:00Z',
        updatedAt: '2025-01-01T00:05:00Z',
      },
    ],
  },
)

export type Transfer = Static<typeof TransferSchema>

export const CreateTransferSourceSchema = Type.Union([TransfersAccountSchema], {
  ref: 'CreateTransferSource',
  description: 'The source of the transfer.',
  examples: [{}],
})

export type CreateTransferSource = Static<typeof CreateTransferSourceSchema>

export const PositiveDecimalSchema = Type.String({
  ref: 'PositiveDecimal',
  pattern: '^\\+?(?:(?:0*[1-9]\\d*)(?:\\.\\d*)?|0*\\.\\d*[1-9]\\d*)$',
  description: 'A positive decimal string without scientific notation or whitespace.',
  examples: ['100.00'],
})

export type PositiveDecimal = Static<typeof PositiveDecimalSchema>

export const IsIntermediarySchema = Type.Boolean({
  ref: 'IsIntermediary',
  description:
    "Indicates whether **Coinbase is acting as the intermediary Virtual Asset Service Provider (VASP)**, and your organization is acting as an originating VASP on behalf of your own end customer.\n\n**Background:**\n\nThe Travel Rule (FATF Recommendation 16) requires VASPs to collect and share certain information about virtual asset transfers. If your organization is a VASP, and you are acting on behalf of your end customer, you must provide additional Travel Rule data to satisfy compliance requirements.\n\n**Set to `true` when** your organization is itself a VASP acting on behalf of your own end customer (the true originator).\n\n**Set to `false` (or omit) when** your organization is not itself a VASP acting on behalf of an end customer — for example, if the virtual assets involved are your organization's own funds.\n\n**Impact on required fields:**\n\nWhen `isIntermediary` is `true`, you must provide the `originator` object with the following details:\n- The originator's (i.e. your end customer's) name\n- The originator's address\n- The originating institution (`financialServiceProvider` object with `name`, `address`, and `identifier`)\n- The originator's `accountNumber` at that institution when the originator is not directly custodied; omit otherwise\n\nIn certain jurisdictions, `personalId` and `dateOfBirth` must also reflect the **original sender's** identity — not your organization's. These fields will not be auto-populated from any internal KYC data when `isIntermediary` is `true`.\n",
  examples: [true],
})

export type IsIntermediary = Static<typeof IsIntermediarySchema>

export const FinancialServiceProviderIdentifierSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('registry_id'), Type.Literal('lei')], {
      description:
        'The identifier scheme used by `value`. Accepted schemes depend on the party; see the `financialServiceProvider` property on each party.',
    }),
    value: Type.String({
      description:
        'The identifier value, in the scheme declared by `type`: a UUID for `registry_id`, or a 20-character ISO 17442 LEI for `lei`.',
      examples: ['5493001KJTIIGC8Y1R17'],
    }),
  },
  {
    ref: 'FinancialServiceProviderIdentifier',
    description:
      'Identifier for a financial service provider. The scheme in `type` determines how `value` is interpreted and validated.',
    examples: [{ type: 'lei', value: '5493001KJTIIGC8Y1R17' }],
  },
)

export type FinancialServiceProviderIdentifier = Static<
  typeof FinancialServiceProviderIdentifierSchema
>

export const FinancialServiceProviderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Display name of the financial service provider.',
        examples: ['Fidelity Digital Asset Services, LLC'],
      }),
    ),
    identifier: Type.Optional(FinancialServiceProviderIdentifierSchema),
    address: Type.Optional(PhysicalAddressSchema),
  },
  {
    ref: 'FinancialServiceProvider',
    description:
      "A financial service provider associated with a travel rule party: the institution that holds the party's account and moves funds on their behalf. Use this instead of the deprecated `financialInstitution` and `virtualAssetServiceProvider` inputs.",
    examples: [
      {
        name: 'Fidelity Digital Asset Services, LLC',
        identifier: { type: 'lei', value: '5493001KJTIIGC8Y1R17' },
        address: {
          line1: '123 Market St',
          line2: 'Suite 400',
          city: 'San Francisco',
          state: 'California',
          postCode: '94105',
          countryCode: 'US',
        },
      },
    ],
  },
)

export type FinancialServiceProvider = Static<typeof FinancialServiceProviderSchema>

export const TravelRulePartySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Full name of the party.', examples: ['John Doe'] }),
    ),
    address: Type.Optional(PhysicalAddressSchema),
    financialInstitution: Type.Optional(
      Type.String({
        description:
          'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with a typed `identifier` — `registry_id` on\n> the beneficiary, `registry_id` or `lei` on the intermediary send originator.\n> Do not send both fields for the same party.',
        examples: ['PayPal, Inc.'],
        deprecated: true,
      }),
    ),
    financialServiceProvider: Type.Optional(FinancialServiceProviderSchema),
  },
  {
    ref: 'TravelRuleParty',
    description:
      'Information about a party (originator or beneficiary) for travel rule compliance.',
    examples: [
      {
        name: 'John Doe',
        address: {
          line1: '123 Main St',
          line2: 'Unit 201',
          city: 'San Francisco',
          state: 'California',
          postCode: '94105',
          countryCode: 'US',
        },
      },
    ],
  },
)

export type TravelRuleParty = Static<typeof TravelRulePartySchema>

export const DateOfBirthSchema = Type.Object(
  {
    day: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}$',
        minLength: 2,
        maxLength: 2,
        description: 'Day of birth (01-31).',
        examples: ['15'],
      }),
    ),
    month: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}$',
        minLength: 2,
        maxLength: 2,
        description: 'Month of birth (01-12).',
        examples: ['08'],
      }),
    ),
    year: Type.Optional(
      Type.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        description: 'Year of birth (four digits).',
        examples: ['1990'],
      }),
    ),
  },
  {
    ref: 'DateOfBirth',
    description: 'Date of birth.',
    examples: [{ day: '15', month: '08', year: '1990' }],
  },
)

export type DateOfBirth = Static<typeof DateOfBirthSchema>

export const TravelRuleOriginatorSchema = Type.Intersect(
  [
    TravelRulePartySchema,
    Type.Object({
      accountNumber: Type.Optional(
        Type.String({
          description:
            "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
          examples: ['123456789'],
        }),
      ),
      virtualAssetServiceProvider: Type.Optional(
        Type.Object(
          {
            identifier: Type.Optional(
              Type.String({
                description:
                  'Identifier of the originating Virtual Asset Service Provider (VASP), passed through as provided.',
                examples: ['5493001KJTIIGC8Y1R17'],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'The name of the originating Virtual Asset Service Provider (VASP).',
                examples: ['Fidelity Digital Asset Services, LLC'],
              }),
            ),
            address: Type.Optional(PhysicalAddressSchema),
          },
          {
            description:
              'Information about the originating Virtual Asset Service Provider (VASP) that\nhandles cryptocurrency or other virtual assets on behalf of customers.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider` with the same `name` and `address` and a typed\n> `identifier`. This party, the intermediary send originator, accepts\n> `identifier.type` of `registry_id` (a UUID) or `lei`. The legacy `identifier`\n> string is passed through unchanged and is not converted into a typed\n> identifier. Do not send this field and `financialServiceProvider` for the\n> same party.',
            deprecated: true,
          },
        ),
      ),
      personalId: Type.Optional(
        Type.String({
          description:
            "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
          examples: ['123-45-6789'],
        }),
      ),
      dateOfBirth: Type.Optional(DateOfBirthSchema),
    }),
  ],
  { ref: 'TravelRuleOriginator', description: 'Originator (sender) party.' },
)

export type TravelRuleOriginator = Static<typeof TravelRuleOriginatorSchema>

export const TravelRuleBeneficiarySchema = Type.Intersect(
  [
    TravelRulePartySchema,
    Type.Object({
      walletType: Type.Optional(
        Type.Union([Type.Literal('custodial'), Type.Literal('self_custody')], {
          description: "The type of the beneficiary's wallet.",
          examples: ['custodial'],
        }),
      ),
    }),
  ],
  { ref: 'TravelRuleBeneficiary', description: 'Beneficiary (receiver) party.' },
)

export type TravelRuleBeneficiary = Static<typeof TravelRuleBeneficiarySchema>

export const TravelRuleSchema = Type.Object(
  {
    isSelf: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the user attests that the receiving wallet belongs to them.',
        examples: [true],
      }),
    ),
    isIntermediary: Type.Optional(IsIntermediarySchema),
    attestVerifiedWalletOwnership: Type.Optional(
      Type.Boolean({
        description:
          "When `true`, you attest that the beneficiary's wallet ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this transfer.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the beneficiary's wallet ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
        examples: [true],
      }),
    ),
    originator: Type.Optional(TravelRuleOriginatorSchema),
    beneficiary: Type.Optional(TravelRuleBeneficiarySchema),
  },
  {
    ref: 'TravelRule',
    description:
      'Required Travel Rule fields differ by region. These requirements are determined based on which Coinbase entity the customer has signed the service agreement for.',
    examples: [
      {
        isSelf: false,
        isIntermediary: true,
        attestVerifiedWalletOwnership: true,
        originator: {
          name: 'John Doe',
          address: {
            line1: '123 Main St',
            line2: 'Unit 201',
            city: 'San Francisco',
            state: 'California',
            postCode: '94105',
            countryCode: 'US',
          },
          accountNumber: '123456789',
          financialServiceProvider: {
            name: 'Fidelity Digital Asset Services, LLC',
            identifier: { type: 'lei', value: '5493001KJTIIGC8Y1R17' },
            address: {
              line1: '123 Market St',
              line2: 'Suite 400',
              city: 'San Francisco',
              state: 'California',
              postCode: '94105',
              countryCode: 'US',
            },
          },
          personalId: '123-45-6789',
          dateOfBirth: { day: '15', month: '08', year: '1990' },
        },
        beneficiary: {
          name: 'Jane Smith',
          address: { line1: '456 Oak Ave', city: 'Paris', postCode: '75001', countryCode: 'FR' },
          walletType: 'custodial',
          financialServiceProvider: {
            name: 'Example Beneficiary VASP',
            identifier: { type: 'registry_id', value: '3f2504e0-4f89-41d3-9a0c-0305e82c3301' },
          },
        },
      },
    ],
  },
)

export type TravelRule = Static<typeof TravelRuleSchema>

export const TransferRequestSchema = Type.Object(
  {
    source: CreateTransferSourceSchema,
    target: TransferTargetSchema,
    amount: PositiveDecimalSchema,
    asset: AssetSchema,
    amountType: Type.Optional(
      Type.Union([Type.Literal('target'), Type.Literal('source')], {
        description:
          'Specifies whether the given amount is to be received by the target or taken from the source.\n\n- `target`: The transfer `target` receives the exact value specified in `amount`. Fees are added to the amount taken from the transfer `source`.\n- `source`: The transfer `target` receives the value specified in `amount`, minus any fees.\n',
        examples: ['source'],
        default: 'source',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If true, validates the transfer without initiating it.  If the request is valid, a 2xx will be returned. If the request is invalid, a 4xx error will be returned. The response will include an errorType, for e.g. invalid_target if the specified target cannot receive funds.',
        examples: [false],
        default: false,
      }),
    ),
    execute: Type.Boolean({
      description:
        'Whether to immediately execute the transfer. If false, the transfer will be created in quoted status and must be executed manually via the /execute endpoint.',
      examples: [true],
    }),
    metadata: Type.Optional(MetadataSchema),
    travelRule: Type.Optional(TravelRuleSchema),
  },
  { ref: 'TransferRequest', description: 'A request to create a transfer.' },
)

export type TransferRequest = Static<typeof TransferRequestSchema>

export const DepositTravelRuleVaspSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.String({
        description:
          'Identifier of the Virtual Asset Service Provider (VASP), passed through as provided.',
        examples: ['5493001KJTIIGC8Y1R17'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the Virtual Asset Service Provider (VASP).',
        examples: ['Fidelity Digital Asset Services, LLC'],
      }),
    ),
  },
  {
    ref: 'DepositTravelRuleVasp',
    description:
      'Information about the Virtual Asset Service Provider (VASP) for a deposit\ntravel rule submission.\n\n> **Deprecation Notice:** Superseded by\n> `DepositTravelRuleOriginator.financialServiceProvider`. Accepted for backward\n> compatibility; no removal date has been announced. The deposit originator\n> accepts `identifier.type: registry_id` only, as a UUID; `lei` is rejected. The\n> legacy `identifier` string is passed through unchanged and is not a substitute\n> for a registry ID. Do not send this field and `financialServiceProvider` for the\n> same party.',
    examples: [
      { identifier: '5493001KJTIIGC8Y1R17', name: 'Fidelity Digital Asset Services, LLC' },
    ],
    deprecated: true,
  },
)

export type DepositTravelRuleVasp = Static<typeof DepositTravelRuleVaspSchema>

export const DepositTravelRuleOriginatorSchema = Type.Object(
  {
    accountNumber: Type.Optional(
      Type.String({
        description:
          "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
        examples: ['123456789'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Full name of the originator.', examples: ['John Doe'] }),
    ),
    address: Type.Optional(PhysicalAddressSchema),
    financialInstitution: Type.Optional(
      Type.String({
        description:
          'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with `identifier.type: registry_id`. Do not\n> send both fields for the same party.',
        examples: ['PayPal, Inc.'],
        deprecated: true,
      }),
    ),
    virtualAssetServiceProvider: Type.Optional(DepositTravelRuleVaspSchema),
    financialServiceProvider: Type.Optional(FinancialServiceProviderSchema),
    personalId: Type.Optional(
      Type.String({
        description:
          "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
        examples: ['123-45-6789'],
      }),
    ),
    dateOfBirth: Type.Optional(DateOfBirthSchema),
    walletType: Type.Optional(
      Type.Union([Type.Literal('custodial'), Type.Literal('self_custody')], {
        description: "The type of the originator's wallet.",
        examples: ['custodial'],
      }),
    ),
  },
  {
    ref: 'DepositTravelRuleOriginator',
    description: 'Originator information for a deposit travel rule submission.',
    examples: [
      {
        name: 'John Doe',
        address: {
          line1: '123 Main St',
          city: 'San Francisco',
          state: 'CA',
          postCode: '94105',
          countryCode: 'US',
        },
        accountNumber: '123456789',
        financialServiceProvider: {
          name: 'Fidelity Digital Asset Services, LLC',
          identifier: { type: 'registry_id', value: '3f2504e0-4f89-41d3-9a0c-0305e82c3301' },
        },
        personalId: '123-45-6789',
        dateOfBirth: { day: '15', month: '08', year: '1990' },
        walletType: 'custodial',
      },
    ],
  },
)

export type DepositTravelRuleOriginator = Static<typeof DepositTravelRuleOriginatorSchema>

export const DepositTravelRuleBeneficiarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Full name of the beneficiary.', examples: ['Jane Smith'] }),
    ),
  },
  {
    ref: 'DepositTravelRuleBeneficiary',
    description: 'Beneficiary information for a deposit travel rule submission.',
    examples: [{ name: 'Jane Smith' }],
  },
)

export type DepositTravelRuleBeneficiary = Static<typeof DepositTravelRuleBeneficiarySchema>

export const DepositTravelRuleRequestSchema = Type.Object(
  {
    isSelf: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the user attests that the originating wallet belongs to them.',
        examples: [false],
      }),
    ),
    isIntermediary: Type.Optional(IsIntermediarySchema),
    attestVerifiedWalletOwnership: Type.Optional(
      Type.Boolean({
        description:
          "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
        examples: [true],
      }),
    ),
    originator: Type.Optional(DepositTravelRuleOriginatorSchema),
    beneficiary: Type.Optional(DepositTravelRuleBeneficiarySchema),
  },
  {
    ref: 'DepositTravelRuleRequest',
    description:
      'Request body for submitting travel rule information for a deposit transfer. Required fields vary by jurisdiction.',
    examples: [
      {
        isSelf: false,
        isIntermediary: true,
        attestVerifiedWalletOwnership: true,
        originator: {
          name: 'John Doe',
          address: {
            line1: '123 Main St',
            city: 'San Francisco',
            state: 'CA',
            postCode: '94105',
            countryCode: 'US',
          },
          accountNumber: '123456789',
          financialServiceProvider: {
            name: 'Fidelity Digital Asset Services, LLC',
            identifier: { type: 'registry_id', value: '3f2504e0-4f89-41d3-9a0c-0305e82c3301' },
          },
          personalId: '123-45-6789',
          dateOfBirth: { day: '15', month: '08', year: '1990' },
          walletType: 'custodial',
        },
        beneficiary: { name: 'Jane Smith' },
      },
    ],
  },
)

export type DepositTravelRuleRequest = Static<typeof DepositTravelRuleRequestSchema>

export const DepositTravelRuleResponseSchema = Type.Object(
  {
    status: TravelRuleStatusSchema,
    missingFields: Type.Optional(
      Type.Array(Type.String({ examples: ['originator.name'] }), {
        description:
          'List of field paths that are still required to complete travel rule compliance. Each entry is a dot-separated path (e.g., "originator.name", "originator.address.countryCode"). Empty when status is "completed".',
        examples: [['originator.address.countryCode']],
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Additional context about the current status. Present when status is `incomplete` to explain what needs to be fixed before the transfer can proceed.',
        examples: ['Originator date of birth is required.'],
      }),
    ),
  },
  {
    ref: 'DepositTravelRuleResponse',
    description: 'Response from submitting travel rule information for a deposit transfer.',
    examples: [{ status: 'incomplete', missingFields: ['originator.address.countryCode'] }],
  },
)

export type DepositTravelRuleResponse = Static<typeof DepositTravelRuleResponseSchema>

export const PaymentSessionIdSchema = Type.String({
  ref: 'PaymentSessionId',
  pattern: '^paymentSession_[a-f0-9\\-]{36}$',
  description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
  examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type PaymentSessionId = Static<typeof PaymentSessionIdSchema>

export const PaymentTargetNetworkSchema = Type.Union(
  [Type.Literal('base'), Type.Literal('base-sepolia')],
  {
    ref: 'PaymentTargetNetwork',
    description:
      'The blockchain network supported for payment session targets. Testnet networks are only available in sandbox environments.',
    examples: ['base'],
  },
)

export type PaymentTargetNetwork = Static<typeof PaymentTargetNetworkSchema>

export const PaymentTargetWalletSchema = Type.Object(
  { address: BlockchainAddressSchema, network: Type.Optional(PaymentTargetNetworkSchema) },
  {
    ref: 'PaymentTargetWallet',
    description: 'A blockchain wallet address used as a payment target (merchant recipient).',
    examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
  },
)

export type PaymentTargetWallet = Static<typeof PaymentTargetWalletSchema>

export const PaymentSessionTargetSchema = Type.Union(
  [PaymentTargetWalletSchema, TransfersAccountSchema],
  { ref: 'PaymentSessionTarget', description: 'The target of the payment.' },
)

export type PaymentSessionTarget = Static<typeof PaymentSessionTargetSchema>

export const PaymentExpiriesSchema = Type.Object(
  {
    authorizationExpiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp after which authorization attempts are rejected. Defaults to now + 1 day if omitted. The session remains in its current pre-authorization status; the merchant must explicitly cancel the session.',
        examples: ['2025-12-31T23:59:59.000Z'],
      }),
    ),
    captureExpiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp after which capture attempts are rejected. Defaults to now + 7 days if omitted. The session remains in its current status; the merchant must explicitly void to release uncaptured funds.',
        examples: ['2026-01-15T23:59:59.000Z'],
      }),
    ),
    refundExpiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp after which refund attempts are rejected. Defaults to now + 30 days if omitted. The session remains in its current status; the refund window is simply closed.',
        examples: ['2026-02-15T23:59:59.000Z'],
      }),
    ),
  },
  {
    ref: 'PaymentExpiries',
    description:
      'Deadlines for each stage of the payment session lifecycle. All fields are optional; when omitted from a create request, the following defaults apply: `authorizationExpiresAt` = now + 1 day, `captureExpiresAt` = now + 7 days, `refundExpiresAt` = now + 30 days.\n\nExpiries must satisfy `authorizationExpiresAt` ≤ `captureExpiresAt` ≤ `refundExpiresAt`. The API returns a 400 error if this constraint is violated.\n\nEach deadline acts as a guard — after it passes, the corresponding action is rejected, but the session remains in its current status. No automatic state transitions occur; the merchant must take explicit action (e.g., cancel or void) to move the session to a terminal state.',
    examples: [
      {
        authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
        captureExpiresAt: '2026-01-15T23:59:59.000Z',
        refundExpiresAt: '2026-02-15T23:59:59.000Z',
      },
    ],
  },
)

export type PaymentExpiries = Static<typeof PaymentExpiriesSchema>

export const PaymentSourceNetworkSchema = Type.Union(
  [
    Type.Literal('arbitrum'),
    Type.Literal('arbitrum-sepolia'),
    Type.Literal('avalanche'),
    Type.Literal('base'),
    Type.Literal('base-sepolia'),
    Type.Literal('ethereum'),
    Type.Literal('ethereum-sepolia'),
    Type.Literal('optimism'),
    Type.Literal('optimism-sepolia'),
    Type.Literal('polygon'),
    Type.Literal('polygon-amoy'),
    Type.Literal('solana'),
    Type.Literal('solana-devnet'),
  ],
  {
    ref: 'PaymentSourceNetwork',
    description:
      'The blockchain network supported for payment session sources. Testnet networks are only available in sandbox environments.',
    examples: ['base'],
  },
)

export type PaymentSourceNetwork = Static<typeof PaymentSourceNetworkSchema>

export const PaymentSourceWalletSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    network: Type.Optional(PaymentSourceNetworkSchema),
    asset: Type.Optional(AssetSchema),
  },
  {
    ref: 'PaymentSourceWallet',
    description: 'A blockchain wallet address used as a payment source.',
    examples: [
      { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
    ],
  },
)

export type PaymentSourceWallet = Static<typeof PaymentSourceWalletSchema>

export const PaymentSourceCoinbaseSchema = Type.Object(
  {
    coinbaseUserId: Type.String({
      description: 'The unique identifier of the payer within Coinbase.',
      examples: ['coinbase_user_abc123'],
    }),
  },
  {
    ref: 'PaymentSourceCoinbase',
    description: 'A Coinbase account authenticated via OAuth, used as a payment source.',
  },
)

export type PaymentSourceCoinbase = Static<typeof PaymentSourceCoinbaseSchema>

export const PaymentSessionSourceSchema = Type.Union(
  [PaymentSourceWalletSchema, PaymentSourceCoinbaseSchema],
  {
    ref: 'PaymentSessionSource',
    description:
      'The source of the payment. Can be either an onchain wallet address or a Coinbase account authenticated via OAuth.',
    examples: [
      { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
    ],
  },
)

export type PaymentSessionSource = Static<typeof PaymentSessionSourceSchema>

export const PaymentSessionStatusSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('canceled'),
    Type.Literal('authorization_pending'),
    Type.Literal('authorization_succeeded'),
    Type.Literal('authorization_failed'),
    Type.Literal('capture_pending'),
    Type.Literal('capture_succeeded'),
    Type.Literal('capture_failed'),
    Type.Literal('void_pending'),
    Type.Literal('void_succeeded'),
    Type.Literal('void_failed'),
    Type.Literal('refund_pending'),
    Type.Literal('refund_succeeded'),
    Type.Literal('refund_failed'),
  ],
  {
    ref: 'PaymentSessionStatus',
    description:
      'The most recent meaningful event on the payment session.\nFor session-level milestones the value is one of `created` or `canceled`. For action outcomes the value follows the pattern `{action}_{result}` — e.g. `authorization_succeeded`, `capture_pending`, `refund_failed`.',
    examples: ['created'],
  },
)

export type PaymentSessionStatus = Static<typeof PaymentSessionStatusSchema>

export const PaymentSessionBalancesSchema = Type.Object(
  {
    capturable: Type.Optional(
      Type.String({
        description:
          'Authorized funds not yet captured or voided. Decreases with each capture or void.',
        examples: ['1.00'],
      }),
    ),
    captured: Type.Optional(
      Type.String({ description: 'Total funds captured across all captures.', examples: ['0'] }),
    ),
    refundable: Type.Optional(
      Type.String({
        description: 'Captured funds not yet refunded. Equals `captured` minus `refunded`.',
        examples: ['0'],
      }),
    ),
    refunded: Type.Optional(
      Type.String({ description: 'Total funds refunded across all refunds.', examples: ['0'] }),
    ),
  },
  {
    ref: 'PaymentSessionBalances',
    description:
      "Running totals tracking how funds move through the session. All amounts are decimal representations denominated in the session's `asset`.",
    examples: [{ capturable: '1.00', captured: '0', refundable: '0', refunded: '0' }],
  },
)

export type PaymentSessionBalances = Static<typeof PaymentSessionBalancesSchema>

export const AuthorizationIdSchema = Type.String({
  ref: 'AuthorizationId',
  pattern: '^authorization_[a-f0-9\\-]{36}$',
  description: 'The ID of the authorization, a UUID prefixed by `authorization_`.',
  examples: ['authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type AuthorizationId = Static<typeof AuthorizationIdSchema>

export const PaymentActionStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
  {
    ref: 'PaymentActionStatus',
    description:
      'The current status of a payment action (authorization, capture, void, or refund).',
    examples: ['pending'],
  },
)

export type PaymentActionStatus = Static<typeof PaymentActionStatusSchema>

export const PaymentErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'A machine-readable error code.',
        examples: ['insufficient_funds'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable description of the error.',
        examples: ['The payer does not have sufficient funds.'],
      }),
    ),
    occurredAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the error occurred.',
        examples: ['2025-06-15T12:00:00.000Z'],
      }),
    ),
  },
  {
    ref: 'PaymentError',
    description: 'An error that occurred during a payment operation.',
    examples: [
      {
        code: 'insufficient_funds',
        message: 'The payer does not have sufficient funds.',
        occurredAt: '2025-06-15T12:00:00.000Z',
      },
    ],
  },
)

export type PaymentError = Static<typeof PaymentErrorSchema>

export const ExternalReferenceIdSchema = Type.String({
  ref: 'ExternalReferenceId',
  maxLength: 256,
  description:
    "A merchant-provided internal identifier for a resource from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
  examples: ['merchant-reference-abc123'],
})

export type ExternalReferenceId = Static<typeof ExternalReferenceIdSchema>

export const CustomerReferenceCodeSchema = Type.String({
  ref: 'CustomerReferenceCode',
  maxLength: 128,
  description:
    'A short customer-facing reference for an operation. It must not contain personally identifiable information (PII) or payment credentials.',
  examples: ['REF-ABC123'],
})

export type CustomerReferenceCode = Static<typeof CustomerReferenceCodeSchema>

export const OperationCustomerDisplaySchema = Type.Object(
  { referenceCode: Type.Optional(CustomerReferenceCodeSchema) },
  {
    ref: 'OperationCustomerDisplay',
    description: 'Customer-facing display information for a payment operation.',
    examples: [{ referenceCode: 'REF-ABC123' }],
  },
)

export type OperationCustomerDisplay = Static<typeof OperationCustomerDisplaySchema>

export const OnchainTransactionSchema = Type.Object(
  {
    transactionHash: Type.String({
      description: 'The blockchain transaction hash.',
      examples: ['0xabc123def456789012345678901234567890abcdef1234567890abcdef123456'],
    }),
    network: PaymentSourceNetworkSchema,
  },
  {
    ref: 'OnchainTransaction',
    description: 'An onchain transaction associated with a payment action.',
  },
)

export type OnchainTransaction = Static<typeof OnchainTransactionSchema>

export const AuthorizationSchema = Type.Object(
  {
    authorizationId: Type.Optional(AuthorizationIdSchema),
    paymentSessionId: Type.Optional(PaymentSessionIdSchema),
    status: Type.Optional(PaymentActionStatusSchema),
    amount: Type.Optional(
      Type.String({
        description:
          "A decimal representation of the authorized amount, denominated in the session's `asset`.",
        examples: ['1.00'],
      }),
    ),
    error: Type.Optional(PaymentErrorSchema),
    message: Type.Optional(
      Type.String({
        description:
          'A human-readable message describing the outcome or status for display. Returned for x402 authorizations; omitted for other authorization flows unless documented otherwise.',
        examples: ['Your payment was successfully submitted'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    source: Type.Optional(PaymentSessionSourceSchema),
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description: 'The onchain transactions associated with this authorization.',
        examples: [
          [
            {
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the authorization was created.',
        examples: ['2025-06-15T12:00:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the authorization was last updated.',
        examples: ['2025-06-15T12:01:00.000Z'],
      }),
    ),
  },
  {
    ref: 'Authorization',
    description:
      "A hold placed on the payer's funds. Once authorized, the merchant can capture (collect) the funds. Only one authorization is allowed per session.",
    examples: [
      {
        authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        status: 'succeeded',
        amount: '1.00',
        source: {
          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
          network: 'base',
          asset: 'usdc',
        },
        onchainTransactions: [
          {
            transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
            network: 'base',
          },
        ],
        metadata: { customer_id: 'cust_12345' },
        createdAt: '2025-06-15T12:00:00.000Z',
        updatedAt: '2025-06-15T12:01:00.000Z',
      },
    ],
  },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const CaptureIdSchema = Type.String({
  ref: 'CaptureId',
  pattern: '^capture_[a-f0-9\\-]{36}$',
  description: 'The ID of the capture, a UUID prefixed by `capture_`.',
  examples: ['capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type CaptureId = Static<typeof CaptureIdSchema>

export const CaptureSchema = Type.Object(
  {
    captureId: Type.Optional(CaptureIdSchema),
    paymentSessionId: Type.Optional(PaymentSessionIdSchema),
    status: Type.Optional(PaymentActionStatusSchema),
    amount: Type.Optional(
      Type.String({
        description:
          "A decimal representation of the captured amount, denominated in the session's `asset`.",
        examples: ['1.00'],
      }),
    ),
    finalCapture: Type.Boolean({
      description:
        'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
      examples: [true],
    }),
    error: Type.Optional(PaymentErrorSchema),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description: 'The onchain transactions associated with this capture.',
        examples: [
          [
            {
              transactionHash: '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the capture was created.',
        examples: ['2025-06-15T12:20:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the capture was last updated.',
        examples: ['2025-06-15T12:21:00.000Z'],
      }),
    ),
  },
  {
    ref: 'Capture',
    description:
      "A collection of authorized funds. Multiple partial captures are allowed up to the authorized amount. Each capture settles funds to the merchant's target.",
    examples: [
      {
        captureId: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        status: 'succeeded',
        amount: '1.00',
        finalCapture: true,
        onchainTransactions: [
          {
            transactionHash: '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
            network: 'base',
          },
        ],
        metadata: { customer_id: 'cust_12345' },
        createdAt: '2025-06-15T12:20:00.000Z',
        updatedAt: '2025-06-15T12:21:00.000Z',
      },
    ],
  },
)

export type Capture = Static<typeof CaptureSchema>

export const VoidIdSchema = Type.String({
  ref: 'VoidId',
  pattern: '^void_[a-f0-9\\-]{36}$',
  description: 'The ID of the void, a UUID prefixed by `void_`.',
  examples: ['void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type VoidId = Static<typeof VoidIdSchema>

export const VoidSchema = Type.Object(
  {
    voidId: Type.Optional(VoidIdSchema),
    paymentSessionId: Type.Optional(PaymentSessionIdSchema),
    status: Type.Optional(PaymentActionStatusSchema),
    amount: Type.Optional(
      Type.String({
        description:
          "A decimal representation of the voided amount, denominated in the session's `asset`.",
        examples: ['1.00'],
      }),
    ),
    error: Type.Optional(PaymentErrorSchema),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description: 'The onchain transactions associated with this void.',
        examples: [
          [
            {
              transactionHash: '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the void was created.',
        examples: ['2025-06-15T12:30:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the void was last updated.',
        examples: ['2025-06-15T12:31:00.000Z'],
      }),
    ),
  },
  {
    ref: 'Void',
    description:
      'A release of uncaptured authorized funds back to the payer. Voids release all remaining capturable funds in a single operation, including after partial refunds as long as a capturableAmount remains.',
    examples: [
      {
        voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        status: 'succeeded',
        amount: '1.00',
        onchainTransactions: [
          {
            transactionHash: '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
            network: 'base',
          },
        ],
        metadata: { customer_id: 'cust_12345' },
        createdAt: '2025-06-15T12:30:00.000Z',
        updatedAt: '2025-06-15T12:31:00.000Z',
      },
    ],
  },
)

export type Void = Static<typeof VoidSchema>

export const RefundIdSchema = Type.String({
  ref: 'RefundId',
  pattern: '^refund_[a-f0-9\\-]{36}$',
  description: 'The ID of the refund, a UUID prefixed by `refund_`.',
  examples: ['refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type RefundId = Static<typeof RefundIdSchema>

export const RefundWalletSchema = Type.Object(
  { address: BlockchainAddressSchema },
  {
    ref: 'RefundWallet',
    description:
      'An onchain address from which funds are pulled to fund the refund. Network and asset are inferred from the payment session.',
  },
)

export type RefundWallet = Static<typeof RefundWalletSchema>

export const RefundCoinbaseSchema = Type.Object(
  {
    coinbaseUserId: Type.String({
      description: 'The unique identifier of the Coinbase retail account.',
      examples: ['coinbase_user_abc123'],
    }),
    asset: AssetSchema,
  },
  {
    ref: 'RefundCoinbase',
    description:
      "The merchant's Coinbase retail account the refund is paid from, identified by `coinbaseUserId`.",
    examples: [{ coinbaseUserId: 'coinbase_user_abc123', asset: 'usdc' }],
  },
)

export type RefundCoinbase = Static<typeof RefundCoinbaseSchema>

export const RefundSourceSchema = Type.Union(
  [TransfersAccountSchema, RefundWalletSchema, RefundCoinbaseSchema],
  {
    ref: 'RefundSource',
    description:
      'The source from which a refund is funded: a CDP account (`accountId`), an onchain address (`address`), or a Coinbase retail account (`coinbaseUserId`).',
  },
)

export type RefundSource = Static<typeof RefundSourceSchema>

export const RefundSchema = Type.Object(
  {
    refundId: Type.Optional(RefundIdSchema),
    paymentSessionId: Type.Optional(PaymentSessionIdSchema),
    source: Type.Optional(RefundSourceSchema),
    status: Type.Optional(PaymentActionStatusSchema),
    amount: Type.Optional(
      Type.String({
        description:
          "A decimal representation of the refunded amount, denominated in the session's `asset`.",
        examples: ['0.50'],
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason for the refund.',
        examples: ['Customer returned the item.'],
      }),
    ),
    error: Type.Optional(PaymentErrorSchema),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description: 'The onchain transactions associated with this refund.',
        examples: [
          [
            {
              transactionHash: '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the refund was created.',
        examples: ['2025-06-15T12:40:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the refund was last updated.',
        examples: ['2025-06-15T12:41:00.000Z'],
      }),
    ),
  },
  {
    ref: 'Refund',
    description:
      'A return of previously captured funds to the payer. Multiple partial refunds are allowed up to the total captured amount.',
    examples: [
      {
        refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        status: 'succeeded',
        amount: '0.50',
        reason: 'Customer returned the item.',
        onchainTransactions: [
          {
            transactionHash: '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
            network: 'base',
          },
        ],
        metadata: { customer_id: 'cust_12345' },
        createdAt: '2025-06-15T12:40:00.000Z',
        updatedAt: '2025-06-15T12:41:00.000Z',
      },
    ],
  },
)

export type Refund = Static<typeof RefundSchema>

export const PaymentRedirectSchema = Type.Object(
  { failureUrl: Type.Optional(UrlSchema), successUrl: Type.Optional(UrlSchema) },
  {
    ref: 'PaymentRedirect',
    description:
      'Redirect URLs used to direct the payer after a web-based payment flow completes or fails.',
    examples: [
      {
        failureUrl: 'https://merchant.example.com/payment/failed',
        successUrl: 'https://merchant.example.com/payment/success',
      },
    ],
  },
)

export type PaymentRedirect = Static<typeof PaymentRedirectSchema>

export const CustomerDisplaySchema = Type.Object(
  {
    merchantName: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          "The merchant name to display on the payment UI. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
        examples: ['Acme Store'],
      }),
    ),
    displayAmount: Type.Optional(
      Type.Object(
        {
          amount: Type.String({
            description: 'The display amount as a decimal string (e.g., `"1.37"`).',
            examples: ['1.37'],
          }),
          currency: Type.String({
            description:
              'An ISO 4217 currency code in lowercase for the display amount (e.g., `cad`, `usd`).',
            examples: ['cad'],
          }),
        },
        {
          description:
            "The amount to present to the payer, which may differ from the authoritative settlement amount and asset. Commonly used when the payer's local currency differs from the settlement currency (e.g., charging in USD but displaying the equivalent in CAD). Stored and returned as-is — no cross-validation is performed against the authoritative `amount` and `asset`. Both `amount` and `currency` must be provided together.",
          examples: [{ amount: '1.37', currency: 'cad' }],
        },
      ),
    ),
    orderCode: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'A customer-visible code for the overall order. When omitted, CDP generates one and returns it. It must not contain personally identifiable information (PII) or payment credentials.',
        examples: ['ORDER-ABC123'],
      }),
    ),
  },
  {
    ref: 'CustomerDisplay',
    description:
      'Merchant-provided display data shown to the payer during checkout. All fields are informational only — stored and returned as-is, with no effect on payment processing, settlement, or validation.',
    examples: [{ merchantName: 'Acme Store', displayAmount: { amount: '1.37', currency: 'cad' } }],
  },
)

export type CustomerDisplay = Static<typeof CustomerDisplaySchema>

export const PaymentSessionSchema = Type.Object(
  {
    paymentSessionId: Type.Optional(PaymentSessionIdSchema),
    entityId: Type.Optional(
      Type.String({
        description: 'The ID of the entity that owns the payment session.',
        examples: ['entity_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    ),
    amount: Type.Optional(
      Type.String({
        description: 'A decimal representation of the payment amount, denominated in `asset`.',
        examples: ['1.00'],
      }),
    ),
    asset: Type.Optional(AssetSchema),
    target: Type.Optional(PaymentSessionTargetSchema),
    autoCapture: Type.Optional(
      Type.Boolean({
        description:
          'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
        examples: [false],
        default: false,
      }),
    ),
    expiries: Type.Optional(PaymentExpiriesSchema),
    source: Type.Optional(PaymentSessionSourceSchema),
    status: Type.Optional(PaymentSessionStatusSchema),
    balances: Type.Optional(PaymentSessionBalancesSchema),
    authorizations: Type.Optional(
      Type.Array(AuthorizationSchema, {
        description: 'The authorizations for this payment session.',
      }),
    ),
    captures: Type.Optional(
      Type.Array(CaptureSchema, { description: 'The captures for this payment session.' }),
    ),
    voids: Type.Optional(
      Type.Array(VoidSchema, { description: 'The voids for this payment session.' }),
    ),
    refunds: Type.Optional(
      Type.Array(RefundSchema, { description: 'The refunds for this payment session.' }),
    ),
    url: Type.Optional(UrlSchema),
    x402Url: Type.Optional(UrlSchema),
    redirect: Type.Optional(PaymentRedirectSchema),
    customerDisplay: Type.Optional(CustomerDisplaySchema),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
        examples: ['merchant-order-abc123'],
      }),
    ),
    cancellationReason: Type.Optional(
      Type.String({
        description:
          'The reason the payment session was canceled. Only present when the session has been canceled.',
        examples: ['Customer requested cancellation.'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the payment session was created.',
        examples: ['2025-06-15T12:00:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the payment session was last updated.',
        examples: ['2025-06-15T12:05:00.000Z'],
      }),
    ),
  },
  {
    ref: 'PaymentSession',
    description:
      'Tracks the full lifecycle of a payment from creation through settlement. Typical flow: **Create** → **Authorize** (via payment method) → **Capture**. Optional: **Void** to release uncaptured funds, or **Refund** to return captured funds.',
    examples: [
      {
        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        amount: '1.00',
        asset: 'usdc',
        target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
        autoCapture: false,
        expiries: {
          authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
          captureExpiresAt: '2026-01-15T23:59:59.000Z',
          refundExpiresAt: '2026-02-15T23:59:59.000Z',
        },
        status: 'created',
        balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
        url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        x402Url:
          'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
        redirect: {
          failureUrl: 'https://merchant.example.com/payment/failed',
          successUrl: 'https://merchant.example.com/payment/success',
        },
        customerDisplay: {
          merchantName: 'Acme Store',
          displayAmount: { amount: '1.37', currency: 'cad' },
        },
        externalReferenceId: 'merchant-order-abc123',
        metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
        createdAt: '2025-06-15T12:00:00.000Z',
        updatedAt: '2025-06-15T12:05:00.000Z',
      },
    ],
  },
)

export type PaymentSession = Static<typeof PaymentSessionSchema>

export const PersonSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Full legal name of the person.', examples: ['John Doe'] }),
    ),
    address: Type.Optional(PhysicalAddressSchema),
  },
  {
    ref: 'Person',
    description: 'A natural person, identified by name and physical address.',
    examples: [
      {
        name: 'John Doe',
        address: {
          line1: '123 Market St',
          city: 'San Francisco',
          state: 'CA',
          postCode: '94105',
          countryCode: 'US',
        },
      },
    ],
  },
)

export type Person = Static<typeof PersonSchema>

export const PaymentSessionComplianceSchema = Type.Intersect(
  [ComplianceSchema, Type.Object({ buyer: Type.Optional(PersonSchema) })],
  {
    ref: 'PaymentSessionCompliance',
    description:
      'Compliance context for a payment session request. Extends the base Compliance schema with buyer information required for travel rule obligations.\nThis object is request-only — it is never echoed back in responses.',
    examples: [
      {
        buyer: {
          name: 'John Doe',
          address: {
            line1: '123 Market St',
            city: 'San Francisco',
            state: 'CA',
            postCode: '94105',
            countryCode: 'US',
          },
        },
      },
    ],
  },
)

export type PaymentSessionCompliance = Static<typeof PaymentSessionComplianceSchema>

export const CreatePaymentSessionRequestSchema = Type.Object(
  {
    amount: Type.String({
      description: 'A decimal representation of the payment amount, denominated in `asset`.',
      examples: ['1.00'],
    }),
    asset: AssetSchema,
    target: PaymentSessionTargetSchema,
    expiries: Type.Optional(PaymentExpiriesSchema),
    redirect: Type.Optional(PaymentRedirectSchema),
    autoCapture: Type.Optional(
      Type.Boolean({
        description:
          'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
        examples: [false],
        default: false,
      }),
    ),
    externalReferenceId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
        examples: ['merchant-order-abc123'],
      }),
    ),
    customerDisplay: Type.Optional(CustomerDisplaySchema),
    metadata: Type.Optional(MetadataSchema),
    compliance: Type.Optional(PaymentSessionComplianceSchema),
  },
  { ref: 'CreatePaymentSessionRequest', description: 'A request to create a new payment session.' },
)

export type CreatePaymentSessionRequest = Static<typeof CreatePaymentSessionRequestSchema>

export const CancelPaymentSessionRequestSchema = Type.Object(
  {
    cancellationReason: Type.Optional(
      Type.String({
        description: 'The reason for cancelling the payment session.',
        examples: ['Customer requested cancellation.'],
      }),
    ),
  },
  { ref: 'CancelPaymentSessionRequest', description: 'A request to cancel a payment session.' },
)

export type CancelPaymentSessionRequest = Static<typeof CancelPaymentSessionRequestSchema>

export const EIP712DomainSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the DApp or protocol.', examples: ['Permit2'] }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The version of the DApp or protocol.', examples: ['1'] }),
    ),
    chainId: Type.Optional(
      Type.Integer({ description: 'The chain ID of the EVM network.', examples: [1] }),
    ),
    verifyingContract: Type.Optional(
      Type.String({
        pattern: '^0x[a-fA-F0-9]{40}$',
        description: 'The 0x-prefixed EVM address of the verifying smart contract.',
        examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
      }),
    ),
    salt: Type.Optional(
      Type.String({
        pattern: '^0x[a-fA-F0-9]{64}$',
        description: 'The optional 32-byte 0x-prefixed hex salt for domain separation.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    ),
  },
  {
    ref: 'EIP712Domain',
    description: 'The domain of the EIP-712 typed data.',
    examples: [
      {
        name: 'Permit2',
        chainId: 1,
        verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
      },
    ],
  },
)

export type EIP712Domain = Static<typeof EIP712DomainSchema>

export const EIP712TypesSchema = Type.Object(
  {},
  {
    ref: 'EIP712Types',
    description:
      'A mapping of struct names to an array of type objects (name + type).\nEach key corresponds to a type name (e.g., "`EIP712Domain`", "`PermitTransferFrom`").\n',
    examples: [
      {
        EIP712Domain: [
          { name: 'name', type: 'string' },
          { name: 'chainId', type: 'uint256' },
          { name: 'verifyingContract', type: 'address' },
        ],
        PermitTransferFrom: [
          { name: 'permitted', type: 'TokenPermissions' },
          { name: 'spender', type: 'address' },
          { name: 'nonce', type: 'uint256' },
          { name: 'deadline', type: 'uint256' },
        ],
        TokenPermissions: [
          { name: 'token', type: 'address' },
          { name: 'amount', type: 'uint256' },
        ],
      },
    ],
  },
)

export type EIP712Types = Static<typeof EIP712TypesSchema>

export const EIP712MessageSchema = Type.Object(
  {
    domain: EIP712DomainSchema,
    types: EIP712TypesSchema,
    primaryType: Type.String({
      description:
        'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
      examples: ['PermitTransferFrom'],
    }),
    message: Type.Object(
      {},
      {
        description:
          'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
        examples: [
          {
            permitted: { token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', amount: '1000000' },
            spender: '0x1111111254EEB25477B68fb85Ed929f73A960582',
            nonce: '0',
            deadline: '1716239020',
          },
        ],
      },
    ),
  },
  {
    ref: 'EIP712Message',
    description: 'The message to sign using EIP-712.',
    examples: [
      {
        domain: {
          name: 'Permit2',
          chainId: 1,
          verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
        },
        types: {
          EIP712Domain: [
            { name: 'name', type: 'string' },
            { name: 'chainId', type: 'uint256' },
            { name: 'verifyingContract', type: 'address' },
          ],
          PermitTransferFrom: [
            { name: 'permitted', type: 'TokenPermissions' },
            { name: 'spender', type: 'address' },
            { name: 'nonce', type: 'uint256' },
            { name: 'deadline', type: 'uint256' },
          ],
          TokenPermissions: [
            { name: 'token', type: 'address' },
            { name: 'amount', type: 'uint256' },
          ],
        },
        primaryType: 'PermitTransferFrom',
        message: {
          permitted: { token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', amount: '1000000' },
          spender: '0xFfFfFfFFfFFfFFfFFfFFFFFffFFFffffFfFFFfFf',
          nonce: '123456',
          deadline: '1717123200',
        },
      },
    ],
  },
)

export type EIP712Message = Static<typeof EIP712MessageSchema>

export const EIP3009PayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
    type: Type.Literal('eip3009', { description: 'The payload type.', examples: ['eip3009'] }),
    data: EIP712MessageSchema,
  },
  {
    ref: 'EIP3009Payload',
    description:
      'An EIP-3009 TransferWithAuthorization typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature.',
    examples: [
      {
        payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'eip3009',
        data: {
          types: {
            EIP712Domain: [
              { name: 'name', type: 'string' },
              { name: 'version', type: 'string' },
              { name: 'chainId', type: 'uint256' },
              { name: 'verifyingContract', type: 'address' },
            ],
            TransferWithAuthorization: [
              { name: 'from', type: 'address' },
              { name: 'to', type: 'address' },
              { name: 'value', type: 'uint256' },
              { name: 'validAfter', type: 'uint256' },
              { name: 'validBefore', type: 'uint256' },
              { name: 'nonce', type: 'bytes32' },
            ],
          },
          primaryType: 'TransferWithAuthorization',
          domain: {
            name: 'USD Coin',
            version: '2',
            chainId: 8453,
            verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          },
          message: {
            from: '0x1111111111111111111111111111111111111111',
            to: '0x2222222222222222222222222222222222222222',
            value: '1000000',
            validAfter: '0',
            validBefore: '1767225600',
            nonce: '0x8f5c2d6f4b9a1e3c7d2f8a6b5c4e3d2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d',
          },
        },
      },
    ],
  },
)

export type EIP3009Payload = Static<typeof EIP3009PayloadSchema>

export const Permit2PayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_cg4059d2-b068-6ih9-dha1-eee44f157336'],
    }),
    type: Type.Literal('permit2', { description: 'The payload type.', examples: ['permit2'] }),
    data: EIP712MessageSchema,
  },
  {
    ref: 'Permit2Payload',
    description:
      'A Permit2 PermitTransferFrom typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature.',
    examples: [
      {
        payloadId: 'payload_cg4059d2-b068-6ih9-dha1-eee44f157336',
        type: 'permit2',
        data: {
          types: {
            EIP712Domain: [
              { name: 'name', type: 'string' },
              { name: 'version', type: 'string' },
              { name: 'chainId', type: 'uint256' },
              { name: 'verifyingContract', type: 'address' },
            ],
            PermitTransferFrom: [
              { name: 'permitted', type: 'TokenPermissions' },
              { name: 'spender', type: 'address' },
              { name: 'nonce', type: 'uint256' },
              { name: 'deadline', type: 'uint256' },
            ],
            TokenPermissions: [
              { name: 'token', type: 'address' },
              { name: 'amount', type: 'uint256' },
            ],
          },
          primaryType: 'PermitTransferFrom',
          domain: {
            name: 'Permit2',
            chainId: 1,
            verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
          },
          message: {
            permitted: { token: '0xdAC17F958D2ee523a2206206994597C13D831ec7', amount: '1000000' },
            spender: '0x3333333333333333333333333333333333333333',
            nonce: '0',
            deadline: '1767225600',
          },
        },
      },
    ],
  },
)

export type Permit2Payload = Static<typeof Permit2PayloadSchema>

export const Erc20ApprovalPayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_bf3948c1-a957-5gh8-cgf0-ddd33e046225'],
    }),
    type: Type.Literal('erc20_approval', {
      description: 'The payload type.',
      examples: ['erc20_approval'],
    }),
    data: Type.Object(
      {
        chainId: Type.Integer({
          description: 'The EVM chain ID for the transaction.',
          examples: [1],
        }),
        to: Type.String({
          pattern: '^0x[a-fA-F0-9]{40}$',
          description: 'The 0x-prefixed address of the ERC-20 token contract to approve.',
          examples: ['0xdAC17F958D2ee523a2206206994597C13D831ec7'],
        }),
        data: Type.String({
          description: 'The ABI-encoded `approve()` calldata.',
          examples: [
            '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3000000000000000000000000ffffffffffffffffffffffffffffffffffffffff',
          ],
        }),
        value: Type.String({
          description: 'The native token value to send (always `"0"` for approvals).',
          examples: ['0'],
        }),
        gas: Type.Optional(
          Type.String({
            description: 'The estimated gas limit for the transaction.',
            examples: ['63804'],
          }),
        ),
        maxFeePerGas: Type.Optional(
          Type.String({
            description: 'The maximum fee per gas unit (EIP-1559).',
            examples: ['1751588354'],
          }),
        ),
        maxPriorityFeePerGas: Type.Optional(
          Type.String({
            description: 'The maximum priority fee per gas unit (EIP-1559).',
            examples: ['1000000000'],
          }),
        ),
      },
      {
        description: 'An EVM transaction object. Send via `eth_sendTransaction`.',
        examples: [
          {
            chainId: 1,
            to: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
            data: '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3000000000000000000000000ffffffffffffffffffffffffffffffffffffffff',
            value: '0',
            gas: '63804',
            maxFeePerGas: '1751588354',
            maxPriorityFeePerGas: '1000000000',
          },
        ],
      },
    ),
  },
  {
    ref: 'Erc20ApprovalPayload',
    description:
      'An ERC-20 approval transaction payload. The payer must send `data` as an EVM transaction via `eth_sendTransaction` and return the resulting transaction hash.',
    examples: [
      {
        payloadId: 'payload_bf3948c1-a957-5gh8-cgf0-ddd33e046225',
        type: 'erc20_approval',
        data: {
          chainId: 1,
          to: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
          data: '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3000000000000000000000000ffffffffffffffffffffffffffffffffffffffff',
          value: '0',
          gas: '63804',
          maxFeePerGas: '1751588354',
          maxPriorityFeePerGas: '1000000000',
        },
      },
    ],
  },
)

export type Erc20ApprovalPayload = Static<typeof Erc20ApprovalPayloadSchema>

export const SpendPermissionPayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_dh5170e3-c179-7jk0-eib2-fff55g268447'],
    }),
    type: Type.Literal('spend_permission', {
      description: 'The payload type.',
      examples: ['spend_permission'],
    }),
    data: EIP712MessageSchema,
  },
  {
    ref: 'SpendPermissionPayload',
    description:
      "A spend permission EIP-712 typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. This grants a spender the ability to transfer tokens from the payer's smart account under the specified constraints (allowance, period, expiry).",
    examples: [
      {
        payloadId: 'payload_dh5170e3-c179-7jk0-eib2-fff55g268447',
        type: 'spend_permission',
        data: {
          types: {
            EIP712Domain: [
              { name: 'name', type: 'string' },
              { name: 'version', type: 'string' },
              { name: 'chainId', type: 'uint256' },
              { name: 'verifyingContract', type: 'address' },
            ],
            SpendPermission: [
              { name: 'account', type: 'address' },
              { name: 'spender', type: 'address' },
              { name: 'token', type: 'address' },
              { name: 'allowance', type: 'uint160' },
              { name: 'period', type: 'uint48' },
              { name: 'start', type: 'uint48' },
              { name: 'end', type: 'uint48' },
              { name: 'salt', type: 'uint256' },
              { name: 'extraData', type: 'bytes' },
            ],
          },
          primaryType: 'SpendPermission',
          domain: {
            name: 'Spend Permission Manager',
            version: '1',
            chainId: 8453,
            verifyingContract: '0xf85210b21cc50302f477ba56686d2019dc9b67ad',
          },
          message: {
            account: '0xd53Ee96438383Bb1eff07958D110B81363E9Ab47',
            spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
            token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
            allowance: '1000000000000000000',
            period: '86400',
            start: '0',
            end: '281474976710655',
            salt: '0',
            extraData: '0x',
          },
        },
      },
    ],
  },
)

export type SpendPermissionPayload = Static<typeof SpendPermissionPayloadSchema>

export const OnchainSignaturePayloadSchema = Type.Union(
  [
    EIP3009PayloadSchema,
    Permit2PayloadSchema,
    Erc20ApprovalPayloadSchema,
    SpendPermissionPayloadSchema,
  ],
  {
    ref: 'OnchainSignaturePayload',
    description:
      'A single onchain payload the payer must process to complete an onchain payment option. Inspect `type` to determine how to handle the `data` field:\n- `eip3009` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `permit2` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `erc20_approval` — send `data` via `eth_sendTransaction`, return the transaction hash.\n- `spend_permission` — pass `data` to `eth_signTypedData_v4`, return the signature.',
  },
)

export type OnchainSignaturePayload = Static<typeof OnchainSignaturePayloadSchema>

export const WalletAuthorizationOptionSchema = Type.Object(
  {
    optionId: Type.String({
      description: 'The unique identifier of the authorization option.',
      examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    source: PaymentSourceWalletSchema,
    amount: Type.String({
      description:
        'A decimal representation of the amount the payer would pay if they choose this option, denominated in `asset`. May differ from the session amount when paying in a different asset.',
      examples: ['1.00'],
    }),
    asset: AssetSchema,
    network: PaymentSourceNetworkSchema,
    payloads: Type.Array(OnchainSignaturePayloadSchema, {
      description:
        'The payloads the payer must sign or submit to authorize the payment via this option.',
      examples: [
        [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            type: 'eip3009',
            data: {
              types: {
                EIP712Domain: [
                  { name: 'name', type: 'string' },
                  { name: 'version', type: 'string' },
                  { name: 'chainId', type: 'uint256' },
                  { name: 'verifyingContract', type: 'address' },
                ],
                TransferWithAuthorization: [
                  { name: 'from', type: 'address' },
                  { name: 'to', type: 'address' },
                  { name: 'value', type: 'uint256' },
                  { name: 'validAfter', type: 'uint256' },
                  { name: 'validBefore', type: 'uint256' },
                  { name: 'nonce', type: 'bytes32' },
                ],
              },
              primaryType: 'TransferWithAuthorization',
              domain: {
                name: 'USD Coin',
                version: '2',
                chainId: 8453,
                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              },
              message: {
                from: '0x1111111111111111111111111111111111111111',
                to: '0x2222222222222222222222222222222222222222',
                value: '1000000',
                validAfter: '0',
                validBefore: '1767225600',
                nonce: '0x8f5c2d6f4b9a1e3c7d2f8a6b5c4e3d2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d',
              },
            },
          },
        ],
      ],
    }),
  },
  {
    ref: 'WalletAuthorizationOption',
    description:
      'An authorization option for completing payment via a wallet. Specifies the currency, amount, and network the payer would pay on, and the payloads the payer must sign or submit.',
    examples: [
      {
        optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        source: {
          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
          network: 'base',
          asset: 'usdc',
        },
        amount: '1.00',
        asset: 'usdc',
        network: 'base',
        payloads: [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            type: 'eip3009',
            data: {
              types: {
                EIP712Domain: [
                  { name: 'name', type: 'string' },
                  { name: 'version', type: 'string' },
                  { name: 'chainId', type: 'uint256' },
                  { name: 'verifyingContract', type: 'address' },
                ],
                TransferWithAuthorization: [
                  { name: 'from', type: 'address' },
                  { name: 'to', type: 'address' },
                  { name: 'value', type: 'uint256' },
                  { name: 'validAfter', type: 'uint256' },
                  { name: 'validBefore', type: 'uint256' },
                  { name: 'nonce', type: 'bytes32' },
                ],
              },
              primaryType: 'TransferWithAuthorization',
              domain: {
                name: 'USD Coin',
                version: '2',
                chainId: 8453,
                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              },
              message: {
                from: '0x1111111111111111111111111111111111111111',
                to: '0x2222222222222222222222222222222222222222',
                value: '1000000',
                validAfter: '0',
                validBefore: '1767225600',
                nonce: '0x8f5c2d6f4b9a1e3c7d2f8a6b5c4e3d2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d',
              },
            },
          },
        ],
      },
    ],
  },
)

export type WalletAuthorizationOption = Static<typeof WalletAuthorizationOptionSchema>

export const WalletAuthorizationFundsRequirementSchema = Type.Object(
  {
    asset: AssetSchema,
    network: PaymentSourceNetworkSchema,
    currentBalance: Type.String({
      description:
        "A decimal representation of the address's current balance of `asset` on this `network`.",
      examples: ['0.40'],
    }),
    requiredBalance: Type.String({
      description:
        'A decimal representation of the balance of `asset` the payer must hold on this `network` to become eligible to authorize the payment.',
      examples: ['1.00'],
    }),
  },
  {
    ref: 'WalletAuthorizationFundsRequirement',
    description:
      'Describes, for one enabled (network, asset) combination, what the payer would need to fund a source address with so that it becomes eligible to authorize the payment. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings, formatted the same way as `WalletAuthorizationOption.amount`.',
    examples: [{ asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' }],
  },
)

export type WalletAuthorizationFundsRequirement = Static<
  typeof WalletAuthorizationFundsRequirementSchema
>

export const IneligibleWalletAuthorizationAddressSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    code: Type.Union(
      [
        Type.Literal('insufficient_funds'),
        Type.Literal('superseded_by_preferred_option'),
        Type.Literal('option_unavailable'),
      ],
      {
        description:
          'A machine-readable code indicating why this address has no eligible authorization option. The enum is closed — any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
        examples: ['insufficient_funds'],
      },
    ),
    message: Type.String({
      description:
        'A human-readable, English-language description of why this address has no eligible authorization option. Suitable for surfacing in product UIs — does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
      examples: ['The payer does not have sufficient funds.'],
    }),
    fundsRequired: Type.Optional(
      Type.Array(WalletAuthorizationFundsRequirementSchema, {
        description:
          "The funding options for this address, one entry per (network, asset) combination the payer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array. Absent for every other `code`. For `option_unavailable` the address already holds enough funds. For `superseded_by_preferred_option` another option was preferred.",
        examples: [
          [
            { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
            { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'IneligibleWalletAuthorizationAddress',
    description:
      'A requested payer wallet address that has no eligible authorization option for this payment session, along with a machine- and human-readable reason.',
    examples: [
      {
        address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
        code: 'insufficient_funds',
        message: 'The payer does not have sufficient funds.',
        fundsRequired: [
          { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
          { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
        ],
      },
    ],
  },
)

export type IneligibleWalletAuthorizationAddress = Static<
  typeof IneligibleWalletAuthorizationAddressSchema
>

export const WalletAuthorizationOptionsResponseSchema = Type.Object(
  {
    options: Type.Array(WalletAuthorizationOptionSchema, {
      description: 'The available wallet authorization options.',
      examples: [
        [
          {
            optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            amount: '1.00',
            asset: 'usdc',
            network: 'base',
            payloads: [
              {
                payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                type: 'eip3009',
                data: {
                  types: {
                    EIP712Domain: [
                      { name: 'name', type: 'string' },
                      { name: 'version', type: 'string' },
                      { name: 'chainId', type: 'uint256' },
                      { name: 'verifyingContract', type: 'address' },
                    ],
                    TransferWithAuthorization: [
                      { name: 'from', type: 'address' },
                      { name: 'to', type: 'address' },
                      { name: 'value', type: 'uint256' },
                      { name: 'validAfter', type: 'uint256' },
                      { name: 'validBefore', type: 'uint256' },
                      { name: 'nonce', type: 'bytes32' },
                    ],
                  },
                  primaryType: 'TransferWithAuthorization',
                  domain: {
                    name: 'USD Coin',
                    version: '2',
                    chainId: 8453,
                    verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                  },
                  message: {
                    from: '0x1111111111111111111111111111111111111111',
                    to: '0x2222222222222222222222222222222222222222',
                    value: '1000000',
                    validAfter: '0',
                    validBefore: '1767225600',
                    nonce: '0x8f5c2d6f4b9a1e3c7d2f8a6b5c4e3d2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d',
                  },
                },
              },
            ],
          },
        ],
      ],
    }),
    ineligibleAddresses: Type.Array(IneligibleWalletAuthorizationAddressSchema, {
      description:
        'Requested payer addresses that have no eligible authorization option, each with a `code` explaining why. Empty when every requested address can authorize the payment.',
      examples: [[]],
    }),
  },
  {
    ref: 'WalletAuthorizationOptionsResponse',
    description:
      'The available wallet authorization options for a payment session. Each option describes one way the payer can authorize the payment from their wallet. Present the options to the payer and let them choose one. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why.',
  },
)

export type WalletAuthorizationOptionsResponse = Static<
  typeof WalletAuthorizationOptionsResponseSchema
>

export const OnchainSignedPayloadSchema = Type.Object(
  {
    payloadId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the signed payload.',
        examples: ['payload_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          "The output from processing the payload. For `eip3009`, `permit2`, and `spend_permission` types, this is the cryptographic signature returned by `eth_signTypedData_v4`. For `erc20_approval` types, this is the transaction hash returned by `eth_sendTransaction`. For `solana_subscription`, this is the payer's 64-byte ed25519 signature extracted from the signed Solana transaction and base58-encoded, not the signed transaction bytes or `0x`-prefixed hex.",
        examples: [
          '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        ],
      }),
    ),
  },
  {
    ref: 'OnchainSignedPayload',
    description:
      "A processed onchain payload containing the payload ID and the payer's signature or transaction hash. The `signature` value depends on the original payload `type`:\n- `eip3009` / `permit2` / `spend_permission` — a hex-encoded signature from `eth_signTypedData_v4`.\n- `erc20_approval` — a hex-encoded transaction hash from `eth_sendTransaction`.\n- `solana_subscription` — the 64-byte ed25519 signature for the payer that\n  signed, extracted from the signed Solana transaction and base58-encoded.\n  Not the signed transaction bytes, and not `0x`-prefixed hex.",
    examples: [
      {
        payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        signature:
          '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
      },
    ],
  },
)

export type OnchainSignedPayload = Static<typeof OnchainSignedPayloadSchema>

export const WalletAuthorizationRequestSchema = Type.Object(
  {
    optionId: Type.String({
      description:
        'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
      examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    signedPayloads: Type.Array(OnchainSignedPayloadSchema, {
      description:
        'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
      examples: [
        [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            signature:
              '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
          },
        ],
      ],
    }),
    metadata: Type.Optional(MetadataSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
  },
  {
    ref: 'WalletAuthorizationRequest',
    description:
      'A request to authorize a payment session using a wallet. The payer selects one of the options returned by the wallet authorization options endpoint and submits the signed payloads.',
    examples: [
      {
        optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        signedPayloads: [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            signature:
              '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
          },
        ],
      },
    ],
  },
)

export type WalletAuthorizationRequest = Static<typeof WalletAuthorizationRequestSchema>

export const CoinbaseAuthorizationRequestSchema = Type.Object(
  {
    metadata: Type.Optional(MetadataSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
  },
  {
    ref: 'CoinbaseAuthorizationRequest',
    description:
      "A request to authorize a payment session using the payer's Coinbase account authenticated via OAuth.",
  },
)

export type CoinbaseAuthorizationRequest = Static<typeof CoinbaseAuthorizationRequestSchema>

export const MandateIdSchema = Type.String({
  ref: 'MandateId',
  pattern: '^mandate_[a-f0-9\\-]{36}$',
  description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
  examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type MandateId = Static<typeof MandateIdSchema>

export const MandateAuthorizationRequestSchema = Type.Object(
  {
    mandateId: MandateIdSchema,
    metadata: Type.Optional(MetadataSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
  },
  {
    ref: 'MandateAuthorizationRequest',
    description:
      "A request to authorize a payment session against a mandate in `approval_succeeded` status, using the mandate's existing approval. No fresh signature is required. The charge must fall within the mandate's `policy`.",
    examples: [{ mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad' }],
  },
)

export type MandateAuthorizationRequest = Static<typeof MandateAuthorizationRequestSchema>

export const CreateCaptureRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({
        description:
          "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
        examples: ['1.00'],
      }),
    ),
    finalCapture: Type.Boolean({
      description:
        'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
      examples: [true],
    }),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
  },
  {
    ref: 'CreateCaptureRequest',
    description: 'A request to create a capture for a payment session.',
    examples: [{ amount: '1.00', finalCapture: true }],
  },
)

export type CreateCaptureRequest = Static<typeof CreateCaptureRequestSchema>

export const CreateVoidRequestSchema = Type.Object(
  {
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
  },
  {
    ref: 'CreateVoidRequest',
    description:
      'A request to create a void for a payment session. A void releases all remaining capturable funds back to the payer, including after partial refunds as long as a capturableAmount remains.',
  },
)

export type CreateVoidRequest = Static<typeof CreateVoidRequestSchema>

export const CreateRefundRequestSchema = Type.Object(
  {
    source: RefundSourceSchema,
    amount: Type.Optional(
      Type.String({
        description:
          "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
        examples: ['0.50'],
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason for the refund.',
        examples: ['Customer returned the item.'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
    customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
  },
  {
    ref: 'CreateRefundRequest',
    description: 'A request to create a refund for a payment session.',
    examples: [
      {
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        amount: '0.50',
        reason: 'Customer returned the item.',
      },
    ],
  },
)

export type CreateRefundRequest = Static<typeof CreateRefundRequestSchema>

export const MandateStatusSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('approval_pending'),
    Type.Literal('approval_succeeded'),
    Type.Literal('approval_failed'),
    Type.Literal('revocation_pending'),
    Type.Literal('revocation_succeeded'),
    Type.Literal('revocation_failed'),
    Type.Literal('canceled'),
  ],
  {
    ref: 'MandateStatus',
    description:
      'The most recent action on the mandate. `status` is an informational indicator of the latest transition; it is not the source of truth for what has durably happened. Read the timestamps for that: `approvedAt`, `canceledAt`, and `revokedAt` each record a durable milestone independently of `status`.\n\n- `created`: the mandate exists but no approval has been attempted. No\n  source attached. Not usable.\n\n\n- `approval_pending`: an approval is in flight. Not usable. Emits\n  `acceptance.mandate.approval_initiated`.\n\n\n- `approval_succeeded`: the mandate has a source and is usable.\n\n- `approval_failed`: the last approval attempt failed. Not usable. Submit\n  a new approval to retry.\n\n\n- `revocation_pending`: a wallet revocation is being confirmed on the\n  network. Emits `acceptance.mandate.revocation_initiated`. Resolves to\n  `revocation_succeeded` on success or `revocation_failed` on failure.\n\n\n- `revocation_succeeded`: a wallet revocation removed the spending allowance\n  on-chain (`revokedAt` is set). Terminal.\n\n\n- `revocation_failed`: the last wallet revocation attempt did not complete.\n  The spending allowance was not removed, so the mandate remains usable if it\n  was usable before. Submit a new revocation to retry.\n\n\n- `canceled`: the merchant ended the mandate off-chain (`canceledAt` is set).\n  The on-chain spending allowance may still be live; a later wallet\n  revocation can still move `status` through the `revocation_*` values and\n  set `revokedAt`.\n\n\n**Usable when** `approvedAt` is set, `canceledAt` is null, `revokedAt` is null, and `expiresAt` is null or in the future. Usability is derived from these timestamps, not from `status`: a failed revocation, for example, leaves `status` at `revocation_failed` but the mandate stays usable because the allowance was never removed. Authorization checks the durable conditions in order, and the first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`). Approve a mandate and get wallet approval options use that same order for the in-flight, revoked, canceled, and expired checks. Any other status except `created` or `approval_failed` returns `422` (`mandate_invalid_status`). Those rejections do not change the timestamps. Debit limits are enforced at authorization time.',
    examples: ['approval_succeeded'],
  },
)

export type MandateStatus = Static<typeof MandateStatusSchema>

export const MandateSourceWalletSchema = Type.Intersect([PaymentSourceWalletSchema, Type.Any()], {
  ref: 'MandateSourceWallet',
  description:
    'A blockchain wallet the mandate draws funds from. Extends the shared payment source wallet, requiring `network` and `asset` alongside `address` (the `asset` is what debits against the mandate are drawn in).',
  examples: [
    { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
  ],
})

export type MandateSourceWallet = Static<typeof MandateSourceWalletSchema>

export const MandateSourceSchema = Type.Union([MandateSourceWalletSchema], {
  ref: 'MandateSource',
  description:
    'The funding source the mandate draws against. A wallet is the only supported source type today.',
  examples: [
    { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
  ],
})

export type MandateSource = Static<typeof MandateSourceSchema>

export const MandatePolicyPeriodSchema = Type.Union(
  [Type.Literal('day'), Type.Literal('week'), Type.Literal('month'), Type.Literal('year')],
  {
    ref: 'MandatePolicyPeriod',
    description:
      'The rolling window that `maxPerPeriod.amount` applies over. It is a fixed duration measured back from now, not a calendar window. For example, `month` means the trailing 30 days, not the current calendar month.',
    examples: ['month'],
  },
)

export type MandatePolicyPeriod = Static<typeof MandatePolicyPeriodSchema>

export const MandatePolicyPeriodCapSchema = Type.Object(
  {
    amount: Type.String({
      description:
        'Max total authorizable in the rolling `period`. Capped at the Coinbase ceiling for `period`.',
      examples: ['500.00'],
    }),
    period: MandatePolicyPeriodSchema,
  },
  {
    ref: 'MandatePolicyPeriodCap',
    description:
      'One rolling cap over `period` (a trailing window, not a calendar period). Send both `amount` and `period`, or omit the object. The stored amount is capped at the Coinbase ceiling for that period. Enforced atomically at authorization so concurrent charges cannot exceed the cap.',
    examples: [{ amount: '500.00', period: 'month' }],
  },
)

export type MandatePolicyPeriodCap = Static<typeof MandatePolicyPeriodCapSchema>

export const MandatePolicySchema = Type.Object(
  {
    maxPerAuthorization: Type.Optional(
      Type.String({
        description:
          'Max amount for one authorization. Omit to use the Coinbase default. Capped at the Coinbase ceiling.',
        examples: ['50.00'],
      }),
    ),
    maxPerPeriod: Type.Optional(MandatePolicyPeriodCapSchema),
    minSetupBalance: Type.Optional(
      Type.String({
        description:
          "Optional minimum available balance the payer must have to set up the mandate, denominated in the mandate's `asset`. When set, the mandate can only be approved if the payer's available balance is at least this amount; an approval attempted while the balance is below it is rejected with a `422` (`mandate_policy_violation`). This does not dictate the amount debited: the payment session amount remains the source of truth for what is debited. Omit to use the Coinbase-configured default.",
        examples: ['10.00'],
      }),
    ),
  },
  {
    ref: 'MandatePolicy',
    description:
      "Debit caps in the mandate's `asset`. Omit `policy` or send `{}` to default to a Coinbase-configured monthly max. Supplied amounts are capped at Coinbase ceilings. If you set `maxPerPeriod`, include both `amount` and `period`.",
    examples: [
      { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
    ],
  },
)

export type MandatePolicy = Static<typeof MandatePolicySchema>

export const MandateCustomerDisplaySchema = Type.Object(
  {
    merchantName: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          "The merchant name to display on the hosted mandate pages. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
        examples: ['Acme Store'],
      }),
    ),
  },
  {
    ref: 'MandateCustomerDisplay',
    description:
      'Merchant-provided display data shown to the customer on the hosted mandate pages. All fields are informational only. They are stored and returned as-is and do not affect mandate approval, authorization, or policy enforcement.',
    examples: [{ merchantName: 'Acme Store' }],
  },
)

export type MandateCustomerDisplay = Static<typeof MandateCustomerDisplaySchema>

export const MandateSchema = Type.Object(
  {
    mandateId: MandateIdSchema,
    asset: AssetSchema,
    source: Type.Optional(MandateSourceSchema),
    policy: MandatePolicySchema,
    status: MandateStatusSchema,
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp after which the mandate can no longer be authorized against. Authorization attempts after this time return `422`; `status` does not change. Omit for no expiry.',
        examples: ['2027-06-15T12:00:00.000Z'],
      }),
    ),
    url: Type.Optional(UrlSchema),
    revocationUrl: Type.Optional(UrlSchema),
    approvalRedirect: Type.Optional(PaymentRedirectSchema),
    revocationRedirect: Type.Optional(PaymentRedirectSchema),
    customerDisplay: Type.Optional(MandateCustomerDisplaySchema),
    approvedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp at which an approval succeeded and the mandate became usable. Present only once the mandate has been approved; set once, on the successful approval, and unchanged by later transitions. Its presence is the durable signal that the mandate was approved, independent of `status`.',
        examples: ['2026-08-21T13:55:00.000Z'],
      }),
    ),
    canceledAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp at which the merchant canceled the mandate off-chain. Present only once the mandate has been canceled. Canceling does not touch the on-chain spending allowance; check `revokedAt` for that.',
        examples: ['2026-08-21T14:02:00.000Z'],
      }),
    ),
    revokedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp at which the spending allowance was removed on-chain by a wallet revocation. Present only once that has happened. Its presence is the single signal that the allowance is gone, independent of `status` (for example, it can be set on a `canceled` mandate whose allowance was later cleaned up).',
        examples: ['2026-08-21T14:12:00.000Z'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the mandate was created.',
      examples: ['2025-06-15T12:00:00.000Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the mandate was last updated.',
      examples: ['2025-06-15T12:00:00.000Z'],
    }),
  },
  {
    ref: 'Mandate',
    description:
      'A durable, revocable standing authorization to debit a funding `source` without the customer present each time, within its `policy` caps. Payment sessions draw against it by referencing its `mandateId`.\n\n`source` is set once an approval succeeds. `status` reflects the most recent action; the `approvedAt`, `canceledAt`, and `revokedAt` timestamps are the durable record of what has happened. Ending one mandate does not affect other mandates on the same `source`.',
    examples: [
      {
        mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        asset: 'usdc',
        source: {
          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
          network: 'base',
          asset: 'usdc',
        },
        policy: {
          maxPerAuthorization: '50.00',
          maxPerPeriod: { amount: '500.00', period: 'month' },
        },
        status: 'approval_succeeded',
        expiresAt: '2027-06-15T12:00:00.000Z',
        revocationUrl:
          'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
        approvalRedirect: {
          failureUrl: 'https://merchant.example.com/mandate/approval/failed',
          successUrl: 'https://merchant.example.com/mandate/approval/success',
        },
        revocationRedirect: {
          failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
          successUrl: 'https://merchant.example.com/mandate/revocation/success',
        },
        customerDisplay: { merchantName: 'Acme Store' },
        metadata: { customer_id: 'cust_12345' },
        approvedAt: '2025-06-15T12:05:00.000Z',
        createdAt: '2025-06-15T12:00:00.000Z',
        updatedAt: '2025-06-15T12:05:00.000Z',
      },
    ],
  },
)

export type Mandate = Static<typeof MandateSchema>

export const CreateMandateRequestSchema = Type.Object(
  {
    asset: AssetSchema,
    policy: Type.Optional(MandatePolicySchema),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp after which this mandate can no longer be authorized against. Omit for a mandate with no expiry.',
        examples: ['2027-06-15T12:00:00.000Z'],
      }),
    ),
    approvalRedirect: Type.Optional(PaymentRedirectSchema),
    revocationRedirect: Type.Optional(PaymentRedirectSchema),
    customerDisplay: Type.Optional(MandateCustomerDisplaySchema),
    metadata: Type.Optional(MetadataSchema),
  },
  {
    ref: 'CreateMandateRequest',
    description:
      'A request to create a new mandate. The merchant is inferred from the API key. The mandate is returned in `created` status with no source. Attach a source next by approving the mandate, using **Get wallet approval options** then **Approve a mandate with a wallet**, which returns a `pending` approval; the mandate becomes `approval_succeeded` once that approval succeeds. The mandate is denominated in `asset`, fixed at creation. `policy` is optional. Omit it or send `{}` to default to a Coinbase-configured monthly max. The response includes the resolved `policy`. If you set `maxPerPeriod`, include both `amount` and `period`.',
    examples: [
      {
        asset: 'usdc',
        policy: {
          maxPerAuthorization: '50.00',
          maxPerPeriod: { amount: '500.00', period: 'month' },
        },
        expiresAt: '2027-06-15T12:00:00.000Z',
        approvalRedirect: {
          failureUrl: 'https://merchant.example.com/mandate/approval/failed',
          successUrl: 'https://merchant.example.com/mandate/approval/success',
        },
        revocationRedirect: {
          failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
          successUrl: 'https://merchant.example.com/mandate/revocation/success',
        },
        customerDisplay: { merchantName: 'Acme Store' },
        metadata: { customer_id: 'cust_12345' },
      },
    ],
  },
)

export type CreateMandateRequest = Static<typeof CreateMandateRequestSchema>

export const CancelMandateRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description: 'An optional human-readable reason for canceling the mandate.',
        examples: ['Customer canceled their subscription.'],
      }),
    ),
  },
  {
    ref: 'CancelMandateRequest',
    description: 'A request to cancel a mandate. The merchant is inferred from the API key.',
    examples: [{ reason: 'Customer canceled their subscription.' }],
  },
)

export type CancelMandateRequest = Static<typeof CancelMandateRequestSchema>

export const RevocationIdSchema = Type.String({
  ref: 'RevocationId',
  pattern: '^revocation_[a-f0-9\\-]{36}$',
  description: 'The ID of a revocation, a UUID prefixed by `revocation_`.',
  examples: ['revocation_9d2e7c14-3b8a-4f21-9c66-2a1e5d7b8f03'],
})

export type RevocationId = Static<typeof RevocationIdSchema>

export const RevocationStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
  {
    ref: 'RevocationStatus',
    description:
      'The status of a wallet revocation attempt:\n\n- `pending`: awaiting network confirmation.\n\n- `succeeded`: the spending allowance has been removed on-chain.\n\n- `failed`: the revocation did not complete (see `error`).',
    examples: ['succeeded'],
  },
)

export type RevocationStatus = Static<typeof RevocationStatusSchema>

export const RevocationSchema = Type.Object(
  {
    revocationId: RevocationIdSchema,
    mandateId: MandateIdSchema,
    status: RevocationStatusSchema,
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description:
          'Network transactions that remove the spending allowance on-chain. Empty until the revocation has been submitted to the network.',
        examples: [
          [
            {
              transactionHash: '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    error: Type.Optional(PaymentErrorSchema),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the revocation was created.',
      examples: ['2026-08-21T14:10:00.000Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the revocation was last updated.',
      examples: ['2026-08-21T14:12:00.000Z'],
    }),
  },
  {
    ref: 'Revocation',
    description:
      "A record of a wallet revocation: the customer removing the mandate's spending allowance on-chain (see `onchainTransactions`). While it is confirming, the mandate's `status` is `revocation_pending`; on success it becomes `revocation_succeeded` and the mandate's `revokedAt` is set, and on failure it becomes `revocation_failed`. This applies regardless of whether the mandate was previously canceled: a revocation on an already-canceled mandate still moves `status` through the `revocation_*` values and sets `revokedAt`.\n\nTo check whether the spending allowance is still active, read the mandate: `revokedAt` is set once the allowance has been removed.",
    examples: [
      {
        revocationId: 'revocation_9d2e7c14-3b8a-4f21-9c66-2a1e5d7b8f03',
        mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        status: 'succeeded',
        onchainTransactions: [
          {
            transactionHash: '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
            network: 'base',
          },
        ],
        createdAt: '2026-08-21T14:10:00.000Z',
        updatedAt: '2026-08-21T14:12:00.000Z',
      },
    ],
  },
)

export type Revocation = Static<typeof RevocationSchema>

export const WalletRevocationRequestSchema = Type.Object(
  {
    optionId: Type.String({
      description:
        'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
      examples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'],
    }),
    signedPayloads: Type.Array(OnchainSignedPayloadSchema, {
      description:
        'The processed payloads from the customer, corresponding to the payloads in the selected option.',
      examples: [
        [
          {
            payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
            signature:
              '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
          },
        ],
      ],
    }),
    reason: Type.Optional(
      Type.String({
        description: 'An optional human-readable reason for revoking the spending allowance.',
        examples: ['Customer requested that the allowance be removed.'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
  },
  {
    ref: 'WalletRevocationRequest',
    description:
      "A request to remove a mandate's spending allowance on-chain. Submit the `optionId` the customer chose from **Get wallet revocation options** along with their signed payloads. Returns a `pending` revocation that resolves once the network transaction confirms.",
    examples: [
      {
        optionId: 'opt_b2c3d4e5-f6a7-8901-bcde-f23456789012',
        signedPayloads: [
          {
            payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
            signature:
              '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
          },
        ],
        reason: 'Customer requested that the allowance be removed.',
      },
    ],
  },
)

export type WalletRevocationRequest = Static<typeof WalletRevocationRequestSchema>

export const EIP2612PayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
    type: Type.Literal('eip2612', { description: 'The payload type.', examples: ['eip2612'] }),
    data: EIP712MessageSchema,
  },
  {
    ref: 'EIP2612Payload',
    description:
      "An EIP-2612 Permit typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. Used to set up a mandate's reusable credential; the permit stands in for a live per-authorization signature on later authorizations.",
    examples: [
      {
        payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'eip2612',
        data: {
          types: {
            EIP712Domain: [
              { name: 'name', type: 'string' },
              { name: 'version', type: 'string' },
              { name: 'chainId', type: 'uint256' },
              { name: 'verifyingContract', type: 'address' },
            ],
            Permit: [
              { name: 'owner', type: 'address' },
              { name: 'spender', type: 'address' },
              { name: 'value', type: 'uint256' },
              { name: 'nonce', type: 'uint256' },
              { name: 'deadline', type: 'uint256' },
            ],
          },
          primaryType: 'Permit',
          domain: {
            name: 'USD Coin',
            version: '2',
            chainId: 8453,
            verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          },
          message: {
            owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
            spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
            value: '115792089237316195423570985008687907853269984665640564039457584007913129639935',
            nonce: '0',
            deadline: '1798761600',
          },
        },
      },
    ],
  },
)

export type EIP2612Payload = Static<typeof EIP2612PayloadSchema>

export const Permit2AllowancePayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_cg4059d2-b068-6ih9-dha1-eee44f157336'],
    }),
    type: Type.Literal('permit2', { description: 'The payload type.', examples: ['permit2'] }),
    data: EIP712MessageSchema,
  },
  {
    ref: 'Permit2AllowancePayload',
    description:
      'A Permit2 `PermitSingle` (AllowanceTransfer) typed-data payload. It grants the spender a reusable allowance through the canonical Permit2 contract, so it can back repeated charges rather than a single transfer. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. A one-time ERC-20 approval of the Permit2 contract (an `erc20_approval` payload) is required first if the wallet has not yet approved Permit2 for this asset.',
    examples: [
      {
        payloadId: 'payload_cg4059d2-b068-6ih9-dha1-eee44f157336',
        type: 'permit2',
        data: {
          types: {
            EIP712Domain: [
              { name: 'name', type: 'string' },
              { name: 'chainId', type: 'uint256' },
              { name: 'verifyingContract', type: 'address' },
            ],
            PermitDetails: [
              { name: 'token', type: 'address' },
              { name: 'amount', type: 'uint160' },
              { name: 'expiration', type: 'uint48' },
              { name: 'nonce', type: 'uint48' },
            ],
            PermitSingle: [
              { name: 'details', type: 'PermitDetails' },
              { name: 'spender', type: 'address' },
              { name: 'sigDeadline', type: 'uint256' },
            ],
          },
          primaryType: 'PermitSingle',
          domain: {
            name: 'Permit2',
            chainId: 8453,
            verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
          },
          message: {
            details: {
              token: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              amount: '1461501637330902918203684832716283019655932542975',
              expiration: '1798761600',
              nonce: '0',
            },
            spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
            sigDeadline: '1798761600',
          },
        },
      },
    ],
  },
)

export type Permit2AllowancePayload = Static<typeof Permit2AllowancePayloadSchema>

export const SolanaSubscriptionPayloadDataSchema = Type.Object(
  {
    transaction: Type.String({
      description:
        'The unsigned Solana transaction, serialized to bytes and encoded as base64. Pass the decoded bytes to the Solana Wallet Standard `signTransaction` method. Do not POST this field (or the signed transaction bytes) as `OnchainSignedPayload.signature`.',
      examples: [
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      ],
    }),
  },
  {
    ref: 'SolanaSubscriptionPayloadData',
    description:
      'The unsigned Solana transaction the payer signs to approve or revoke a mandate on a Solana wallet source. Decode `transaction` and pass it to the Solana Wallet Standard `signTransaction` method. Submit only the extracted per-signer signature, not the signed transaction.',
    examples: [
      {
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  },
)

export type SolanaSubscriptionPayloadData = Static<typeof SolanaSubscriptionPayloadDataSchema>

export const SolanaSubscriptionPayloadSchema = Type.Object(
  {
    payloadId: Type.String({
      description: 'The unique identifier of the payload.',
      examples: ['payload_7c18e4a2-9d53-4b61-8f20-1a6e9c0d4b87'],
    }),
    type: Type.Literal('solana_subscription', {
      description: 'The payload type.',
      examples: ['solana_subscription'],
    }),
    data: SolanaSubscriptionPayloadDataSchema,
  },
  {
    ref: 'SolanaSubscriptionPayload',
    description:
      'An unsigned Solana transaction the payer must sign to approve or revoke a mandate on a Solana wallet source. Decode `data.transaction` from base64 and pass the bytes to the Solana Wallet Standard `signTransaction` method (never `signAndSendTransaction`). Do not submit the signed transaction bytes. From the signed transaction, take the 64-byte ed25519 signature for the payer that signed, base58-encode those 64 bytes, and return that string as `OnchainSignedPayload.signature`.',
    examples: [
      {
        payloadId: 'payload_7c18e4a2-9d53-4b61-8f20-1a6e9c0d4b87',
        type: 'solana_subscription',
        data: {
          transaction:
            'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
        },
      },
    ],
  },
)

export type SolanaSubscriptionPayload = Static<typeof SolanaSubscriptionPayloadSchema>

export const RevocationPayloadSchema = Type.Union(
  [
    Type.Intersect([EIP2612PayloadSchema, Type.Object({ type: Type.Literal('eip2612') })]),
    Type.Intersect([Permit2AllowancePayloadSchema, Type.Object({ type: Type.Literal('permit2') })]),
    Type.Intersect([
      Erc20ApprovalPayloadSchema,
      Type.Object({ type: Type.Literal('erc20_approval') }),
    ]),
    Type.Intersect([
      SolanaSubscriptionPayloadSchema,
      Type.Object({ type: Type.Literal('solana_subscription') }),
    ]),
  ],
  {
    ref: 'RevocationPayload',
    description:
      "A single payload the customer signs to remove the mandate's spending allowance on-chain. Each payload sets the allowance to zero using the same credential type that granted it. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: an EIP-2612 `Permit` with `value` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `permit2`: a Permit2 `PermitSingle` with `amount` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `erc20_approval`: an ERC-20 `approve` of `0`; send `data` via\n  `eth_sendTransaction`, return the transaction hash.\n\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). The transaction is `revokeDelegation`.\n  From the signed transaction, extract the 64-byte ed25519 signature for\n  the payer that signed, base58-encode it, and return that string as\n  `OnchainSignedPayload.signature`.",
  },
)

export type RevocationPayload = Static<typeof RevocationPayloadSchema>

export const WalletMandateRevocationOptionSchema = Type.Object(
  {
    optionId: Type.String({
      description: 'The unique identifier of the wallet mandate revocation option.',
      examples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'],
    }),
    source: MandateSourceWalletSchema,
    payloads: Type.Array(RevocationPayloadSchema, {
      description: 'The payloads the customer must sign to remove the spending allowance.',
      examples: [
        [
          {
            payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
            type: 'eip2612',
            data: {
              types: {
                EIP712Domain: [
                  { name: 'name', type: 'string' },
                  { name: 'version', type: 'string' },
                  { name: 'chainId', type: 'uint256' },
                  { name: 'verifyingContract', type: 'address' },
                ],
                Permit: [
                  { name: 'owner', type: 'address' },
                  { name: 'spender', type: 'address' },
                  { name: 'value', type: 'uint256' },
                  { name: 'nonce', type: 'uint256' },
                  { name: 'deadline', type: 'uint256' },
                ],
              },
              primaryType: 'Permit',
              domain: {
                name: 'USD Coin',
                version: '2',
                chainId: 8453,
                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              },
              message: {
                owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
                value: '0',
                nonce: '1',
                deadline: '1798761600',
              },
            },
          },
        ],
      ],
    }),
  },
  {
    ref: 'WalletMandateRevocationOption',
    description:
      "One way the customer can remove the mandate's spending allowance on-chain: a source and the payloads to sign for it.",
  },
)

export type WalletMandateRevocationOption = Static<typeof WalletMandateRevocationOptionSchema>

export const WalletMandateRevocationOptionsResponseSchema = Type.Object(
  {
    options: Type.Array(WalletMandateRevocationOptionSchema, {
      description:
        'The available revocation options. At least one is present; when there is no active spending allowance to remove, the request fails with a `422` instead.',
      examples: [
        [
          {
            optionId: 'opt_b2c3d4e5-f6a7-8901-bcde-f23456789012',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            payloads: [
              {
                payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
                type: 'eip2612',
                data: {
                  types: {
                    EIP712Domain: [
                      { name: 'name', type: 'string' },
                      { name: 'version', type: 'string' },
                      { name: 'chainId', type: 'uint256' },
                      { name: 'verifyingContract', type: 'address' },
                    ],
                    Permit: [
                      { name: 'owner', type: 'address' },
                      { name: 'spender', type: 'address' },
                      { name: 'value', type: 'uint256' },
                      { name: 'nonce', type: 'uint256' },
                      { name: 'deadline', type: 'uint256' },
                    ],
                  },
                  primaryType: 'Permit',
                  domain: {
                    name: 'USD Coin',
                    version: '2',
                    chainId: 8453,
                    verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                  },
                  message: {
                    owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                    spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
                    value: '0',
                    nonce: '1',
                    deadline: '1798761600',
                  },
                },
              },
            ],
          },
        ],
      ],
    }),
  },
  {
    ref: 'WalletMandateRevocationOptionsResponse',
    description: "The ways the customer can remove this mandate's spending allowance on-chain.",
  },
)

export type WalletMandateRevocationOptionsResponse = Static<
  typeof WalletMandateRevocationOptionsResponseSchema
>

export const ApprovalIdSchema = Type.String({
  ref: 'ApprovalId',
  pattern: '^approval_[a-f0-9\\-]{36}$',
  description: 'The ID of an approval, a UUID prefixed by `approval_`.',
  examples: ['approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321'],
})

export type ApprovalId = Static<typeof ApprovalIdSchema>

export const ApprovalStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
  {
    ref: 'ApprovalStatus',
    description:
      "The status of an approval attempt:\n\n- `pending`: the submitted source is being bound and verified.\n\n- `succeeded`: the mandate's `source` is attached and its status becomes\n  `approval_succeeded`.\n\n\n- `failed`: the attempt could not be completed (see `error`). The mandate's\n  status becomes `approval_failed`; submit a new approval to retry (which\n  moves it back to `approval_pending`).",
    examples: ['succeeded'],
  },
)

export type ApprovalStatus = Static<typeof ApprovalStatusSchema>

export const ApprovalSchema = Type.Object(
  {
    approvalId: ApprovalIdSchema,
    status: ApprovalStatusSchema,
    source: Type.Optional(MandateSourceSchema),
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description:
          'Network transactions that grant the spending allowance on-chain. Empty until the approval has been submitted to the network.',
        examples: [
          [
            {
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    error: Type.Optional(PaymentErrorSchema),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the approval was created.',
      examples: ['2025-06-15T12:04:00.000Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the approval was last updated.',
      examples: ['2025-06-15T12:05:00.000Z'],
    }),
  },
  {
    ref: 'Approval',
    description:
      "An attempt to attach a funding source to a mandate and make it usable. A successful approval sets the mandate's `source` and moves the mandate to `approval_succeeded`; a failed one moves the mandate to `approval_failed` and can be retried by submitting a new approval. A mandate holds at most one active source, so at most one approval ever succeeds. The network transactions that grant the spending allowance are on `onchainTransactions`.",
    examples: [
      {
        approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
        status: 'succeeded',
        source: {
          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
          network: 'base',
          asset: 'usdc',
        },
        onchainTransactions: [
          {
            transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
            network: 'base',
          },
        ],
        createdAt: '2025-06-15T12:04:00.000Z',
        updatedAt: '2025-06-15T12:05:00.000Z',
      },
    ],
  },
)

export type Approval = Static<typeof ApprovalSchema>

export const WalletApprovalRequestSchema = Type.Object(
  {
    optionId: Type.String({
      description:
        'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
      examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    signedPayloads: Type.Array(OnchainSignedPayloadSchema, {
      description:
        'The processed payloads from the customer, corresponding to the payloads in the selected option.',
      examples: [
        [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            signature:
              '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
          },
        ],
      ],
    }),
    metadata: Type.Optional(MetadataSchema),
  },
  {
    ref: 'WalletApprovalRequest',
    description:
      'A request to approve a mandate on a wallet source. Submit the `optionId` the customer chose from **Get wallet approval options** along with the signed payloads. This creates a `pending` approval; the mandate becomes `approval_succeeded` once the approval succeeds.',
    examples: [
      {
        optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        signedPayloads: [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            signature:
              '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
          },
        ],
      },
    ],
  },
)

export type WalletApprovalRequest = Static<typeof WalletApprovalRequestSchema>

export const ApprovalPayloadSchema = Type.Union(
  [
    Type.Intersect([EIP2612PayloadSchema, Type.Object({ type: Type.Literal('eip2612') })]),
    Type.Intersect([Permit2AllowancePayloadSchema, Type.Object({ type: Type.Literal('permit2') })]),
    Type.Intersect([
      Erc20ApprovalPayloadSchema,
      Type.Object({ type: Type.Literal('erc20_approval') }),
    ]),
    Type.Intersect([
      SolanaSubscriptionPayloadSchema,
      Type.Object({ type: Type.Literal('solana_subscription') }),
    ]),
  ],
  {
    ref: 'ApprovalPayload',
    description:
      'A single payload the customer signs to approve a mandate on a wallet source. Mandates support allowance-style credentials only, since a mandate must be reusable for later debits when the customer is not present. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: pass `data` to `eth_signTypedData_v4`, return the signature.\n\n- `permit2`: a Permit2 `PermitSingle` (AllowanceTransfer) granting a\n  reusable allowance; pass `data` to `eth_signTypedData_v4`, return the\n  signature. Preceded by a one-time `erc20_approval` of the Permit2 contract\n  when the wallet has not yet approved Permit2 for this asset.\n\n\n- `erc20_approval`: send `data` via `eth_sendTransaction`, return the transaction hash.\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). From the signed transaction, extract the\n  64-byte ed25519 signature for the payer that signed, base58-encode it,\n  and return that string as `OnchainSignedPayload.signature`. Do not\n  submit the signed transaction bytes.',
  },
)

export type ApprovalPayload = Static<typeof ApprovalPayloadSchema>

export const WalletMandateApprovalOptionSchema = Type.Object(
  {
    optionId: Type.String({
      description: 'The unique identifier of the wallet mandate approval option.',
      examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    source: MandateSourceWalletSchema,
    payloads: Type.Array(ApprovalPayloadSchema, {
      description: 'The payloads the customer must sign to approve this source.',
      examples: [
        [
          {
            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            type: 'eip2612',
            data: {
              types: {
                EIP712Domain: [
                  { name: 'name', type: 'string' },
                  { name: 'version', type: 'string' },
                  { name: 'chainId', type: 'uint256' },
                  { name: 'verifyingContract', type: 'address' },
                ],
                Permit: [
                  { name: 'owner', type: 'address' },
                  { name: 'spender', type: 'address' },
                  { name: 'value', type: 'uint256' },
                  { name: 'nonce', type: 'uint256' },
                  { name: 'deadline', type: 'uint256' },
                ],
              },
              primaryType: 'Permit',
              domain: {
                name: 'USD Coin',
                version: '2',
                chainId: 8453,
                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              },
              message: {
                owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
                value:
                  '115792089237316195423570985008687907853269984665640564039457584007913129639935',
                nonce: '0',
                deadline: '1798761600',
              },
            },
          },
        ],
      ],
    }),
  },
  {
    ref: 'WalletMandateApprovalOption',
    description:
      'An option for approving a mandate on a wallet source. Specifies the source (address, network, asset) and the payloads the customer must sign to approve the mandate on that source.',
  },
)

export type WalletMandateApprovalOption = Static<typeof WalletMandateApprovalOptionSchema>

export const WalletMandateApprovalFundsRequirementSchema = Type.Object(
  {
    asset: AssetSchema,
    network: PaymentSourceNetworkSchema,
    currentBalance: Type.String({
      description:
        "A decimal representation of the address's current balance of `asset` on this `network`.",
      examples: ['0.40'],
    }),
    requiredBalance: Type.String({
      description:
        'A decimal representation of the balance of `asset` the customer must hold on this `network` to become eligible to approve the mandate.',
      examples: ['1.00'],
    }),
  },
  {
    ref: 'WalletMandateApprovalFundsRequirement',
    description:
      'Describes, for one enabled (network, asset) combination, what the customer would need to fund a source address with so that it becomes eligible to approve the mandate. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings.',
    examples: [{ asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' }],
  },
)

export type WalletMandateApprovalFundsRequirement = Static<
  typeof WalletMandateApprovalFundsRequirementSchema
>

export const IneligibleWalletMandateApprovalAddressesSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    code: Type.Union(
      [Type.Literal('insufficient_funds'), Type.Literal('superseded_by_preferred_option')],
      {
        description:
          'A machine-readable code indicating why this address has no eligible mandate approval option. The enum is closed; any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
        examples: ['insufficient_funds'],
      },
    ),
    message: Type.String({
      description:
        'A human-readable, English-language description of why this address has no eligible mandate approval option. Suitable for surfacing in product UIs; does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
      examples: ['The customer does not have sufficient funds.'],
    }),
    fundsRequired: Type.Optional(
      Type.Array(WalletMandateApprovalFundsRequirementSchema, {
        description:
          "The funding options for this address, one entry per (network, asset) combination the customer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array.",
        examples: [
          [
            { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
            { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'IneligibleWalletMandateApprovalAddresses',
    description:
      'A requested customer wallet address that has no eligible mandate approval option, along with a machine- and human-readable reason.',
    examples: [
      {
        address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
        code: 'insufficient_funds',
        message: 'The customer does not have sufficient funds.',
        fundsRequired: [
          { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
          { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
        ],
      },
    ],
  },
)

export type IneligibleWalletMandateApprovalAddresses = Static<
  typeof IneligibleWalletMandateApprovalAddressesSchema
>

export const WalletMandateApprovalOptionsResponseSchema = Type.Object(
  {
    options: Type.Array(WalletMandateApprovalOptionSchema, {
      description: 'The available wallet mandate approval options.',
      examples: [
        [
          {
            optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            payloads: [
              {
                payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                type: 'eip2612',
                data: {
                  types: {
                    EIP712Domain: [
                      { name: 'name', type: 'string' },
                      { name: 'version', type: 'string' },
                      { name: 'chainId', type: 'uint256' },
                      { name: 'verifyingContract', type: 'address' },
                    ],
                    Permit: [
                      { name: 'owner', type: 'address' },
                      { name: 'spender', type: 'address' },
                      { name: 'value', type: 'uint256' },
                      { name: 'nonce', type: 'uint256' },
                      { name: 'deadline', type: 'uint256' },
                    ],
                  },
                  primaryType: 'Permit',
                  domain: {
                    name: 'USD Coin',
                    version: '2',
                    chainId: 8453,
                    verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                  },
                  message: {
                    owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                    spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
                    value:
                      '115792089237316195423570985008687907853269984665640564039457584007913129639935',
                    nonce: '0',
                    deadline: '1798761600',
                  },
                },
              },
            ],
          },
        ],
      ],
    }),
    ineligibleAddresses: Type.Array(IneligibleWalletMandateApprovalAddressesSchema, {
      description:
        'Requested customer addresses that have no eligible mandate approval option, each with a `code` explaining why. Empty when every requested address can approve the mandate.',
      examples: [[]],
    }),
  },
  {
    ref: 'WalletMandateApprovalOptionsResponse',
    description:
      "The available options for approving this mandate on a wallet source, one per eligible asset the address can back. Present them to the customer, have them sign the chosen option's payloads, then call **Approve a mandate with a wallet**. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why. This is a stateless read operation and does not modify the mandate.",
  },
)

export type WalletMandateApprovalOptionsResponse = Static<
  typeof WalletMandateApprovalOptionsResponseSchema
>

export const TopUpLinkAmountSchema = Type.Intersect(
  [PositiveDecimalSchema, Type.String({ pattern: '^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$' })],
  {
    ref: 'TopUpLinkAmount',
    description:
      'A positive, nonzero decimal string with at most two fractional digits. The integer part must be `0` or start with a nonzero digit, and a decimal point must be followed by one or two digits. Leading plus signs, redundant leading zeros, scientific notation, whitespace, zero, and negative values are rejected.',
    examples: ['100.00'],
  },
)

export type TopUpLinkAmount = Static<typeof TopUpLinkAmountSchema>

export const TopUpLinkAssetSchema = Type.Intersect([AssetSchema, Type.Literal('usdc')], {
  ref: 'TopUpLinkAsset',
  description:
    'The asset credited by the Top-Up Link. Narrows the shared `Asset` type to the single currently supported value. Currently, only `usdc` is supported.',
  examples: ['usdc'],
})

export type TopUpLinkAsset = Static<typeof TopUpLinkAssetSchema>

export const HttpsUrlSchema = Type.String({
  ref: 'HttpsUrl',
  format: 'uri',
  pattern: '^https://.*$',
  minLength: 12,
  maxLength: 2048,
  description: 'A valid HTTPS URL.',
  examples: ['https://example.com'],
})

export type HttpsUrl = Static<typeof HttpsUrlSchema>

export const TopUpCustomerDisplayInputSchema = Type.Object(
  {
    merchantName: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          "The merchant name to display on the hosted Top-Up page. The limit counts Unicode code points in the supplied value, including surrounding whitespace. Surrounding whitespace is removed before storage. When omitted or empty after trimming, the entity's profile name is used.",
        examples: ['Example Merchant'],
      }),
    ),
  },
  {
    ref: 'TopUpCustomerDisplayInput',
    description:
      'Display details supplied for the hosted Top-Up page. Only the merchant name is supported. Unrecognized fields are allowed and ignored.',
    examples: [{ merchantName: 'Example Merchant' }],
  },
)

export type TopUpCustomerDisplayInput = Static<typeof TopUpCustomerDisplayInputSchema>

export const CreateTopUpLinkRequestSchema = Type.Object(
  {
    topUpAmount: TopUpLinkAmountSchema,
    orderTotalAmount: Type.Optional(TopUpLinkAmountSchema),
    asset: TopUpLinkAssetSchema,
    redirectUrl: Type.Optional(HttpsUrlSchema),
    customerDisplay: Type.Optional(TopUpCustomerDisplayInputSchema),
  },
  {
    ref: 'CreateTopUpLinkRequest',
    description:
      'A request to create a Top-Up Link. The entity is inferred from the API key. `topUpAmount` and `asset` are required; `orderTotalAmount`, `redirectUrl`, and `customerDisplay` are optional. Unrecognized top-level fields are allowed and ignored.',
    examples: [
      {
        topUpAmount: '100.00',
        orderTotalAmount: '130.45',
        asset: 'usdc',
        redirectUrl:
          'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
        customerDisplay: { merchantName: 'Example Merchant' },
      },
    ],
  },
)

export type CreateTopUpLinkRequest = Static<typeof CreateTopUpLinkRequestSchema>

export const TopUpLinkIdSchema = Type.String({
  ref: 'TopUpLinkId',
  pattern: '^topUpLink_[a-f0-9\\-]{36}$',
  description: 'The ID of the Top-Up Link, a UUID prefixed by `topUpLink_`.',
  examples: ['topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24'],
})

export type TopUpLinkId = Static<typeof TopUpLinkIdSchema>

export const TopUpCustomerDisplaySchema = Type.Object(
  {
    merchantName: Type.String({
      description:
        "The stored merchant name displayed on the hosted Top-Up page. This is the supplied name with surrounding whitespace removed, or the entity's profile name when no nonempty override was supplied. The stored name does not change when the entity's profile changes. The supplied-name length limit does not constrain the profile-name fallback.",
      examples: ['Example Merchant'],
    }),
  },
  {
    ref: 'TopUpCustomerDisplay',
    description:
      'Display details resolved at creation and stored on the immutable Top-Up Link. These details are returned in the create response and creation webhook.',
    examples: [{ merchantName: 'Example Merchant' }],
  },
)

export type TopUpCustomerDisplay = Static<typeof TopUpCustomerDisplaySchema>

export const TopUpLinkSchema = Type.Object(
  {
    topUpLinkId: TopUpLinkIdSchema,
    topUpAmount: TopUpLinkAmountSchema,
    asset: TopUpLinkAssetSchema,
    orderTotalAmount: Type.Optional(TopUpLinkAmountSchema),
    redirectUrl: Type.Optional(HttpsUrlSchema),
    customerDisplay: TopUpCustomerDisplaySchema,
    topUpUrl: HttpsUrlSchema,
    expiresAt: Type.String({
      format: 'date-time',
      description:
        'The UTC ISO 8601 timestamp after which the link can no longer be used, 24 hours after creation. A link that has already funded a purchase is spent before this time.',
      examples: ['2026-09-12T20:00:00Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the Top-Up Link was created.',
      examples: ['2026-09-11T20:00:00Z'],
    }),
  },
  {
    ref: 'TopUpLink',
    description:
      "A shareable link that lets a payer add funds to their balance through a hosted Top-Up flow. The resource is immutable once created. The link expires 24 hours after creation and funds a single purchase: once a purchase succeeds, the link is spent and cannot be used again. A purchase that fails does not consume the link, so the payer can retry until it expires. A link is not bound to a specific payer. `orderTotalAmount` and `redirectUrl` are omitted from the response when they were not supplied at creation; they are never returned as null. `customerDisplay` contains the resolved merchant name stored at creation, including the entity's profile name when no nonempty override was supplied. The response and creation webhook always include `customerDisplay` and its `merchantName`.",
    examples: [
      {
        topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
        topUpAmount: '100.00',
        asset: 'usdc',
        orderTotalAmount: '130.45',
        redirectUrl:
          'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
        customerDisplay: { merchantName: 'Example Merchant' },
        topUpUrl: 'https://pay.coinbase.com/top-up/topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
        expiresAt: '2026-09-12T20:00:00Z',
        createdAt: '2026-09-11T20:00:00Z',
      },
    ],
  },
)

export type TopUpLink = Static<typeof TopUpLinkSchema>

export const DisbursementIdSchema = Type.String({
  ref: 'DisbursementId',
  pattern: '^disbursement_[a-f0-9\\-]{36}$',
  description: 'The ID of the disbursement, a UUID prefixed by `disbursement_`.',
  examples: ['disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
})

export type DisbursementId = Static<typeof DisbursementIdSchema>

export const DisbursementSourceSchema = Type.Union([TransfersAccountSchema], {
  ref: 'DisbursementSource',
  description:
    'The CDP account used to fund the disbursement. The account must be owned by your entity.',
  examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
})

export type DisbursementSource = Static<typeof DisbursementSourceSchema>

export const DisbursementCoinbaseTargetSchema = Type.Object(
  {
    coinbaseUserId: Type.String({
      description: 'The unique identifier of the recipient within Coinbase.',
      examples: ['coinbase_user_abc123'],
    }),
  },
  {
    ref: 'DisbursementCoinbaseTarget',
    description: 'A Coinbase user account that receives the disbursement.',
    examples: [{ coinbaseUserId: 'coinbase_user_abc123' }],
  },
)

export type DisbursementCoinbaseTarget = Static<typeof DisbursementCoinbaseTargetSchema>

export const NetworkSchema = Type.Union(
  [
    Type.Literal('base'),
    Type.Literal('ethereum'),
    Type.Literal('solana'),
    Type.Literal('aptos'),
    Type.Literal('arbitrum'),
    Type.Literal('arbitrum-sepolia'),
    Type.Literal('optimism'),
    Type.Literal('polygon'),
    Type.Literal('world'),
    Type.Literal('world-sepolia'),
  ],
  {
    ref: 'Network',
    description:
      'The blockchain network for the payment. Supported networks depend on the account type.',
    examples: ['base'],
  },
)

export type Network = Static<typeof NetworkSchema>

export const DisbursementWalletTargetSchema = Type.Object(
  { address: BlockchainAddressSchema, network: NetworkSchema },
  {
    ref: 'DisbursementWalletTarget',
    description: 'An onchain address that receives the disbursement.',
    examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
  },
)

export type DisbursementWalletTarget = Static<typeof DisbursementWalletTargetSchema>

export const DisbursementTargetSchema = Type.Union(
  [DisbursementCoinbaseTargetSchema, DisbursementWalletTargetSchema],
  {
    ref: 'DisbursementTarget',
    description:
      'The recipient of the disbursement: a Coinbase user account or an onchain address.',
    examples: [{ coinbaseUserId: 'coinbase_user_abc123' }],
  },
)

export type DisbursementTarget = Static<typeof DisbursementTargetSchema>

export const DisbursementSchema = Type.Object(
  {
    disbursementId: DisbursementIdSchema,
    source: DisbursementSourceSchema,
    target: DisbursementTargetSchema,
    amount: Type.String({
      description: 'A decimal representation of the disbursed amount, denominated in `asset`.',
      examples: ['25.00'],
    }),
    asset: AssetSchema,
    status: PaymentActionStatusSchema,
    reason: Type.Optional(
      Type.String({
        description: 'Human-readable reason for the disbursement.',
        examples: ['Goodwill disbursement for delayed shipment.'],
      }),
    ),
    externalReferenceId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
        examples: ['disbursement-2026-04-1234'],
      }),
    ),
    customerDisplay: Type.Optional(
      Type.Intersect(
        [
          OperationCustomerDisplaySchema,
          Type.Object({
            merchantName: Type.Optional(
              Type.String({
                maxLength: 128,
                description:
                  'The merchant name displayed to the recipient. Reflects the supplied `merchantName` or the default merchant name configured for your entity.',
                examples: ['Acme Store'],
              }),
            ),
          }),
        ],
        {
          description:
            'Display information shown to the recipient for this disbursement. If `referenceCode` was omitted when creating the disbursement, a generated code is returned.',
        },
      ),
    ),
    metadata: Type.Optional(MetadataSchema),
    error: Type.Optional(PaymentErrorSchema),
    onchainTransactions: Type.Optional(
      Type.Array(OnchainTransactionSchema, {
        description: 'The onchain transactions associated with this disbursement.',
        examples: [
          [
            {
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
        ],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the disbursement was created.',
      examples: ['2026-04-17T17:00:00.000Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the disbursement was last updated.',
      examples: ['2026-04-17T17:00:00.000Z'],
    }),
  },
  {
    ref: 'Disbursement',
    description:
      'A payment from a CDP account you own to a Coinbase user account or an onchain address, independent of a payment session.',
    examples: [
      {
        disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        target: { coinbaseUserId: 'coinbase_user_abc123' },
        amount: '25.00',
        asset: 'usdc',
        status: 'pending',
        reason: 'Goodwill disbursement for delayed shipment.',
        externalReferenceId: 'disbursement-2026-04-1234',
        customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
        metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
        createdAt: '2026-04-17T17:00:00.000Z',
        updatedAt: '2026-04-17T17:00:00.000Z',
      },
    ],
  },
)

export type Disbursement = Static<typeof DisbursementSchema>

export const DisbursementComplianceSchema = Type.Intersect(
  [ComplianceSchema, Type.Object({ recipient: Type.Optional(PersonSchema) })],
  {
    ref: 'DisbursementCompliance',
    description:
      'Compliance context for a disbursement request. Extends the base Compliance schema with recipient information required for travel rule obligations.\nThis object is request-only — it is never echoed back in responses.',
    examples: [
      {
        recipient: {
          name: 'Jane Smith',
          address: {
            line1: '456 Oak Ave',
            city: 'Austin',
            state: 'TX',
            postCode: '78701',
            countryCode: 'US',
          },
        },
      },
    ],
  },
)

export type DisbursementCompliance = Static<typeof DisbursementComplianceSchema>

export const CreateDisbursementRequestSchema = Type.Object(
  {
    source: DisbursementSourceSchema,
    target: DisbursementTargetSchema,
    amount: Type.String({
      description: 'A decimal representation of the amount to disburse, denominated in `asset`.',
      examples: ['25.00'],
    }),
    asset: AssetSchema,
    reason: Type.Optional(
      Type.String({
        description: 'Human-readable reason for the disbursement.',
        examples: ['Goodwill disbursement for delayed shipment.'],
      }),
    ),
    externalReferenceId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
        examples: ['disbursement-2026-04-1234'],
      }),
    ),
    customerDisplay: Type.Optional(
      Type.Intersect(
        [
          OperationCustomerDisplaySchema,
          Type.Object({
            merchantName: Type.Optional(
              Type.String({
                maxLength: 128,
                description:
                  'The merchant name to display to the recipient. When provided, this overrides the default merchant name configured for your entity. If omitted or empty, the default name is used. Useful when a merchant operates multiple storefronts or brands under a single entity.',
                examples: ['Acme Store'],
              }),
            ),
          }),
        ],
        {
          description:
            'Display information shown to the recipient for this disbursement. If `referenceCode` is omitted, one is generated.',
        },
      ),
    ),
    metadata: Type.Optional(MetadataSchema),
    compliance: Type.Optional(DisbursementComplianceSchema),
  },
  {
    ref: 'CreateDisbursementRequest',
    description: 'A request to create a disbursement.',
    examples: [
      {
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        target: { coinbaseUserId: 'coinbase_user_abc123' },
        amount: '25.00',
        asset: 'usdc',
        reason: 'Goodwill disbursement for delayed shipment.',
        externalReferenceId: 'disbursement-2026-04-1234',
        customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
        compliance: {
          recipient: {
            name: 'Jane Smith',
            address: {
              line1: '456 Oak Ave',
              city: 'Austin',
              state: 'TX',
              postCode: '78701',
              countryCode: 'US',
            },
          },
        },
        metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
      },
    ],
  },
)

export type CreateDisbursementRequest = Static<typeof CreateDisbursementRequestSchema>

export const EmailAuthenticationSchema = Type.Object(
  {
    type: Type.Literal('email', {
      description: 'The type of authentication information.',
      examples: ['email'],
    }),
    email: EmailSchema,
  },
  {
    ref: 'EmailAuthentication',
    description:
      'Information about an end user who authenticates using a one-time password sent to their email address.',
  },
)

export type EmailAuthentication = Static<typeof EmailAuthenticationSchema>

export const SmsAuthenticationSchema = Type.Object(
  {
    type: Type.Literal('sms', {
      description: 'The type of authentication information.',
      examples: ['sms'],
    }),
    phoneNumber: PhoneNumberSchema,
  },
  {
    ref: 'SmsAuthentication',
    description:
      'Information about an end user who authenticates using a one-time password sent to their phone number via SMS.',
  },
)

export type SmsAuthentication = Static<typeof SmsAuthenticationSchema>

export const DeveloperJWTAuthenticationSchema = Type.Object(
  {
    type: Type.Literal('jwt', {
      description: 'The type of authentication information.',
      examples: ['jwt'],
    }),
    kid: Type.String({
      description: 'The key ID of the JWK used to sign the JWT.',
      examples: ['NjVBRjY5MDlCMUIwNzU4RTA2QzZFMDQ4QzQ2MDAyQjVDNjk1RTM2Qg'],
    }),
    sub: Type.String({
      description:
        'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
      examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
    }),
  },
  {
    ref: 'DeveloperJWTAuthentication',
    description:
      'Information about an end user who authenticates using a JWT issued by the developer.',
  },
)

export type DeveloperJWTAuthentication = Static<typeof DeveloperJWTAuthenticationSchema>

export const OAuth2ProviderTypeSchema = Type.Union(
  [
    Type.Literal('google'),
    Type.Literal('apple'),
    Type.Literal('x'),
    Type.Literal('telegram'),
    Type.Literal('github'),
  ],
  { ref: 'OAuth2ProviderType', description: 'The type of OAuth2 provider.', examples: ['google'] },
)

export type OAuth2ProviderType = Static<typeof OAuth2ProviderTypeSchema>

export const OAuth2AuthenticationSchema = Type.Object(
  {
    type: OAuth2ProviderTypeSchema,
    sub: Type.String({
      description:
        'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
      examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
    }),
    email: Type.Optional(
      Type.String({
        description:
          "The email address of the end user contained within the user's ID token, if available from third-party OAuth2 provider's token exchange.",
        examples: ['test.user@gmail.com'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The full name of the end user if available from third-party OAuth2 provider's token exchange.",
        examples: ['Test User'],
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          "The username of the end user if available from third-party OAuth2 provider's token exchange.",
        examples: ['test.user'],
      }),
    ),
  },
  {
    ref: 'OAuth2Authentication',
    description: 'Information about an end user who authenticates using a third-party provider.',
  },
)

export type OAuth2Authentication = Static<typeof OAuth2AuthenticationSchema>

export const TelegramAuthenticationSchema = Type.Object(
  {
    type: OAuth2ProviderTypeSchema,
    id: Type.Integer({ description: 'The Telegram ID for the end user.', examples: [123456] }),
    firstName: Type.Optional(
      Type.String({ description: "The Telegram user's first name.", examples: ['Satoshi'] }),
    ),
    lastName: Type.Optional(
      Type.String({ description: "The Telegram user's last name.", examples: ['Nakamoto'] }),
    ),
    photoUrl: Type.Optional(
      Type.String({
        description: "The Telegram user's profile picture.",
        examples: ['https://image.url/profile.png'],
      }),
    ),
    authDate: Type.Integer({
      description: "The Telegram user's last login as a Unix timestamp.",
      examples: [1770681412],
    }),
    username: Type.Optional(
      Type.String({ description: "The Telegram user's username.", examples: ['satoshinakamoto'] }),
    ),
  },
  {
    ref: 'TelegramAuthentication',
    description: 'Information about an end user who authenticates using Telegram.',
  },
)

export type TelegramAuthentication = Static<typeof TelegramAuthenticationSchema>

export const SiweAuthenticationSchema = Type.Object(
  {
    type: Type.Literal('siwe', {
      description: 'The type of authentication information.',
      examples: ['siwe'],
    }),
    address: BlockchainAddressSchema,
  },
  {
    ref: 'SiweAuthentication',
    description:
      'Information about an end user who authenticates using Sign In With Ethereum (EIP-4361).',
  },
)

export type SiweAuthentication = Static<typeof SiweAuthenticationSchema>

export const AuthenticationMethodSchema = Type.Union(
  [
    EmailAuthenticationSchema,
    SmsAuthenticationSchema,
    DeveloperJWTAuthenticationSchema,
    OAuth2AuthenticationSchema,
    TelegramAuthenticationSchema,
    SiweAuthenticationSchema,
  ],
  {
    ref: 'AuthenticationMethod',
    description: 'Information about how the end user is authenticated.',
  },
)

export type AuthenticationMethod = Static<typeof AuthenticationMethodSchema>

export const AuthenticationMethodsSchema = Type.Array(AuthenticationMethodSchema, {
  ref: 'AuthenticationMethods',
  description: 'The list of valid authentication methods linked to the end user.',
  examples: [
    [
      { type: 'email', email: 'user@example.com' },
      { type: 'sms', phoneNumber: '+12055555555' },
      {
        type: 'jwt',
        sub: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        kid: 'NjVBRjY5MDlCMUIwNzU4RTA2QzZFMDQ4QzQ2MDAyQjVDNjk1RTM2Qg',
      },
      { type: 'google', sub: '115346410074741490243', email: 'test.user@gmail.com' },
      {
        type: 'telegram',
        id: 1223456,
        firstName: 'Satoshi',
        lastName: 'Nakamoto',
        photoUrl: 'https://image.url/profile.jpg',
        authDate: 1770681412,
        username: 'satoshinakamoto',
      },
      { type: 'siwe', address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' },
    ],
  ],
})

export type AuthenticationMethods = Static<typeof AuthenticationMethodsSchema>

export const MFAMethodsSchema = Type.Object(
  {
    enrollmentPromptedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the end user was prompted for MFA enrollment, in ISO 8601 format. If the this field exists, and the user has no other enrolled MFA methods, then the user skipped MFA enrollment.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    ),
    totp: Type.Optional(
      Type.Object(
        {
          enrolledAt: Type.String({
            format: 'date-time',
            description: 'The date and time when the method was enrolled, in ISO 8601 format.',
            examples: ['2025-01-15T10:30:00Z'],
          }),
        },
        { description: "An object containing information about the end user's TOTP enrollment." },
      ),
    ),
    sms: Type.Optional(
      Type.Object(
        {
          enrolledAt: Type.String({
            format: 'date-time',
            description: 'The date and time when the method was enrolled, in ISO 8601 format.',
            examples: ['2025-01-15T10:30:00Z'],
          }),
        },
        {
          description: "An object containing information about the end user's SMS MFA enrollment.",
        },
      ),
    ),
  },
  {
    ref: 'MFAMethods',
    description: "Information about the end user's MFA enrollments.\n",
    examples: [
      {
        enrollmentPromptedAt: '2025-01-15T10:30:00Z',
        totp: { enrolledAt: '2025-01-15T10:30:00Z' },
        sms: { enrolledAt: '2025-01-15T10:30:00Z' },
      },
    ],
  },
)

export type MFAMethods = Static<typeof MFAMethodsSchema>

export const EndUserEvmAccountSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The address of the EVM account.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the account was created, in ISO 8601 format.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    exportedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    ejectedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EndUserEvmAccount',
    description: 'Information about an EVM account associated with an end user.',
  },
)

export type EndUserEvmAccount = Static<typeof EndUserEvmAccountSchema>

export const EndUserEvmSmartAccountSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The address of the EVM smart account.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    ownerAddresses: Type.Array(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description: 'The address of an EVM EOA account that owns this smart account.',
        examples: ['0x1234567890abcdef1234567890abcdef12345678'],
      }),
      {
        description:
          'The addresses of the EVM EOA accounts that own this smart account. Smart accounts can have multiple owners, such as when spend permissions are enabled.',
        examples: [
          [
            '0x1234567890abcdef1234567890abcdef12345678',
            '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
          ],
        ],
      },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the account was created, in ISO 8601 format.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  {
    ref: 'EndUserEvmSmartAccount',
    description: 'Information about an EVM smart account associated with an end user.',
  },
)

export type EndUserEvmSmartAccount = Static<typeof EndUserEvmSmartAccountSchema>

export const EndUserSolanaAccountSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account.',
      examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the account was created, in ISO 8601 format.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    exportedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    ejectedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EndUserSolanaAccount',
    description: 'Information about a Solana account associated with an end user.',
  },
)

export type EndUserSolanaAccount = Static<typeof EndUserSolanaAccountSchema>

export const EndUserSchema = Type.Object(
  {
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description:
        "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
      examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
    }),
    authenticationMethods: AuthenticationMethodsSchema,
    mfaMethods: Type.Optional(MFAMethodsSchema),
    evmAccounts: Type.Array(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description: 'The address of the EVM account associated with the end user.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
      {
        description:
          '**DEPRECATED**: Use `evmAccountObjects` instead for richer account information. The list of EVM account addresses associated with the end user. End users can have up to 10 EVM accounts.',
        examples: [['0x742d35Cc6634C0532925a3b844Bc454e4438f44e']],
        deprecated: true,
      },
    ),
    evmAccountObjects: Type.Array(EndUserEvmAccountSchema, {
      description:
        'The list of EVM accounts associated with the end user. End users can have up to 10 EVM accounts.',
      examples: [
        [
          {
            address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            createdAt: '2025-01-15T10:30:00Z',
          },
          {
            address: '0x1234567890abcdef1234567890abcdef12345678',
            createdAt: '2025-01-15T11:00:00Z',
          },
        ],
      ],
    }),
    evmSmartAccounts: Type.Array(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description: 'The address of the EVM smart account associated with the end user.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
      {
        description:
          '**DEPRECATED**: Use `evmSmartAccountObjects` instead for richer account information including owner relationships. The list of EVM smart account addresses associated with the end user. Each EVM EOA can own one smart account.',
        examples: [['0x742d35Cc6634C0532925a3b844Bc454e4438f44e']],
        deprecated: true,
      },
    ),
    evmSmartAccountObjects: Type.Array(EndUserEvmSmartAccountSchema, {
      description:
        'The list of EVM smart accounts associated with the end user. Each EVM EOA can own one smart account.',
      examples: [
        [
          {
            address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            ownerAddresses: [
              '0x1234567890abcdef1234567890abcdef12345678',
              '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
            ],
            createdAt: '2025-01-15T12:00:00Z',
          },
        ],
      ],
    }),
    solanaAccounts: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          'The base58 encoded address of the Solana account associated with the end user.',
        examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
      }),
      {
        description:
          '**DEPRECATED**: Use `solanaAccountObjects` instead for richer account information. The list of Solana account addresses associated with the end user. End users can have up to 10 Solana accounts.',
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
        deprecated: true,
      },
    ),
    solanaAccountObjects: Type.Array(EndUserSolanaAccountSchema, {
      description:
        'The list of Solana accounts associated with the end user. End users can have up to 10 Solana accounts.',
      examples: [
        [
          {
            address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
            createdAt: '2025-01-15T10:30:00Z',
          },
          {
            address: '9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',
            createdAt: '2025-01-15T11:30:00Z',
          },
        ],
      ],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the end user was created, in ISO 8601 format.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'EndUser', description: 'Information about the end user.' },
)

export type EndUser = Static<typeof EndUserSchema>

export const BorrowProductNetworkSchema = Type.Literal('base', {
  ref: 'BorrowProductNetwork',
  description: 'The name of the EVM network that a borrow product is deployed on.',
  examples: ['base'],
})

export type BorrowProductNetwork = Static<typeof BorrowProductNetworkSchema>

export const BorrowProductProtocolSchema = Type.Literal('morpho_blue', {
  ref: 'BorrowProductProtocol',
  description: 'The lending protocol that operates the borrow product.',
  examples: ['morpho_blue'],
})

export type BorrowProductProtocol = Static<typeof BorrowProductProtocolSchema>

export const BorrowProductIdSchema = Type.String({
  ref: 'BorrowProductId',
  pattern: '^bp_[a-f0-9-]{36}$',
  description:
    'The globally unique ID of the borrow product, which is a UUID prefixed with the string `bp_`.',
  examples: ['bp_07fb56c0-9afe-5440-8ff2-5b0e115458df'],
})

export type BorrowProductId = Static<typeof BorrowProductIdSchema>

export const BorrowProductVenueSchema = Type.Object(
  {
    venueId: Type.String({
      pattern: '^bp_venue_[a-f0-9-]{36}$',
      description:
        'A stable identifier for the venue, which is a UUID prefixed with the string `bp_venue_`.',
      examples: ['bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e'],
    }),
    entrypointAddress: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: "The contract address of the venue's entrypoint.",
      examples: ['0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb'],
    }),
    name: Type.String({
      description: 'A human-readable name for the venue.',
      examples: ['Morpho Blue base-mainnet'],
    }),
  },
  {
    ref: 'BorrowProductVenue',
    description:
      'The onchain venue that hosts a borrow product. The venue comprises the protocol and  network the product is deployed on. An example of a venue would be Morpho Blue on  Base Mainnet.',
    examples: [
      {
        venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
        entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
        name: 'Morpho Blue base-mainnet',
      },
    ],
  },
)

export type BorrowProductVenue = Static<typeof BorrowProductVenueSchema>

export const BorrowProductTokenSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The contract address of the token.',
      examples: ['0x833589fcd6edb6e08f4c7c32d4f71b54bda02913'],
    }),
    symbol: Type.String({
      description: 'The symbol of the token (e.g. USDC, WETH).',
      examples: ['USDC'],
    }),
    decimals: Type.Integer({
      description: 'The number of decimal places used by the token.',
      examples: [6],
    }),
  },
  {
    ref: 'BorrowProductToken',
    description: 'A token on an EVM borrow product network.',
    examples: [
      { address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', symbol: 'USDC', decimals: 6 },
    ],
  },
)

export type BorrowProductToken = Static<typeof BorrowProductTokenSchema>

export const BorrowProductAssetCapabilitySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('collateral'), Type.Literal('debt')], {
      description:
        'The role the asset plays within the product. `collateral` indicates the asset can be posted as collateral, and `debt` indicates the asset can be borrowed.',
      examples: ['collateral'],
    }),
    enabled: Type.Boolean({
      description:
        "Whether this capability is currently active. For example, an asset with a `collateral` capability and `enabled: false` cannot currently be borrowed against.\nSome venues may temporarily disable an asset's capability, which will be  reflected in the `enabled` field. This would not affect any user's existing  borrow positions.",
      examples: [true],
    }),
  },
  {
    ref: 'BorrowProductAssetCapability',
    description:
      'A capability an asset provides within a borrow product, describing the role the asset plays, either as collateral or debt, and whether that capability is currently active.',
    examples: [{ type: 'collateral', enabled: true }],
  },
)

export type BorrowProductAssetCapability = Static<typeof BorrowProductAssetCapabilitySchema>

export const BorrowProductAssetSchema = Type.Object(
  {
    assetId: Type.String({
      pattern: '^bp_asset_[a-f0-9-]{36}$',
      description:
        'A stable identifier for the asset within the product, which is a UUID prefixed with the string `bp_asset_`.',
      examples: ['bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79'],
    }),
    token: BorrowProductTokenSchema,
    capabilities: Type.Array(BorrowProductAssetCapabilitySchema, {
      minItems: 1,
      description:
        'The capabilities this asset provides within the borrow product. An asset may be used as collateral and/or debt.',
    }),
  },
  {
    ref: 'BorrowProductAsset',
    description:
      'The assets available to be borrowed or borrowed against in this market, together with the capabilities (collateral and/or debt) they provide.',
    examples: [
      {
        assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
        token: {
          address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
          symbol: 'mGLO',
          decimals: 18,
        },
        capabilities: [{ type: 'collateral', enabled: true }],
      },
    ],
  },
)

export type BorrowProductAsset = Static<typeof BorrowProductAssetSchema>

export const BorrowProductSnapshotSchema = Type.Object(
  {
    blockNumber: Type.Integer({
      description: 'The block number at which the state was observed.',
      examples: [49573788],
    }),
    blockHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description: 'The hash of the block at which the state was observed.',
      examples: ['0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c'],
    }),
    blockTimestamp: Type.Integer({
      description: 'The onchain block timestamp at which the state was observed in Unix seconds.',
      examples: [1785936923],
    }),
    observedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp at which the state was observed.',
      examples: ['2026-08-10T20:37:34Z'],
    }),
  },
  {
    ref: 'BorrowProductSnapshot',
    description:
      'The point-in-time at which onchain state, such as a borrow product or borrow position, was captured. This is when the data was last read from the chain.',
    examples: [
      {
        blockNumber: 49573788,
        blockHash: '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
        blockTimestamp: 1785936923,
        observedAt: '2026-08-10T20:37:34Z',
      },
    ],
  },
)

export type BorrowProductSnapshot = Static<typeof BorrowProductSnapshotSchema>

export const MorphoBlueMarketParamsSchema = Type.Object(
  {
    onchainMarketId: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        'The Morpho Blue native bytes32 market ID that uniquely identifies  the underlying market onchain.',
      examples: ['0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b'],
    }),
    loanToken: BorrowProductTokenSchema,
    collateralToken: BorrowProductTokenSchema,
    oracleAddress: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        'The contract address of the oracle used to price the collateral token against the loan token.',
      examples: ['0x182e072f2c9c58c6f19f144c97986f7496c6a109'],
    }),
    interestRateModelAddress: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        "The contract address of the interest rate model that governs the product's borrow rate.",
      examples: ['0x46415998764c29ab2a25cbea6254146d50d22687'],
    }),
    lltvBps: Type.Integer({
      minimum: 0,
      maximum: 10000,
      description:
        'The liquidation loan-to-value of the product, expressed in basis points. For example, `9150` represents an LLTV of 91.5%.',
      examples: [9150],
    }),
  },
  {
    ref: 'MorphoBlueMarketParams',
    description:
      "Morpho Blue's immutable onchain market parameters that uniquely define a borrow product.",
    examples: [
      {
        onchainMarketId: '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
        loanToken: {
          address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
          symbol: 'USDC',
          decimals: 6,
        },
        collateralToken: {
          address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
          symbol: 'mGLO',
          decimals: 18,
        },
        oracleAddress: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
        interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
        lltvBps: 9150,
      },
    ],
  },
)

export type MorphoBlueMarketParams = Static<typeof MorphoBlueMarketParamsSchema>

export const MorphoBlueProtocolDetailsSchema = Type.Object(
  {
    type: Type.Literal('morpho_blue', {
      description: 'The protocol type, used to discriminate the protocol details schema.',
      examples: ['morpho_blue'],
    }),
    marketParams: MorphoBlueMarketParamsSchema,
  },
  {
    ref: 'MorphoBlueProtocolDetails',
    description:
      'Morpho Blue-specific immutable onchain protocol details that uniquely define a borrow product.',
    examples: [
      {
        type: 'morpho_blue',
        marketParams: {
          onchainMarketId: '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
          loanToken: {
            address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
            symbol: 'USDC',
            decimals: 6,
          },
          collateralToken: {
            address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
            symbol: 'mGLO',
            decimals: 18,
          },
          oracleAddress: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
          interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
          lltvBps: 9150,
        },
      },
    ],
  },
)

export type MorphoBlueProtocolDetails = Static<typeof MorphoBlueProtocolDetailsSchema>

export const BorrowProductProtocolDetailsSchema = Type.Union(
  [
    Type.Intersect([
      MorphoBlueProtocolDetailsSchema,
      Type.Object({ type: Type.Literal('morpho_blue') }),
    ]),
  ],
  {
    ref: 'BorrowProductProtocolDetails',
    description:
      "Protocol-specific immutable onchain details that uniquely define a borrow product. The `type` field indicates which protocol-specific schema describes the product's details.",
    examples: [
      {
        type: 'morpho_blue',
        marketParams: {
          onchainMarketId: '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
          loanToken: {
            address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
            symbol: 'USDC',
            decimals: 6,
          },
          collateralToken: {
            address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
            symbol: 'mGLO',
            decimals: 18,
          },
          oracleAddress: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
          interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
          lltvBps: 9150,
        },
      },
    ],
  },
)

export type BorrowProductProtocolDetails = Static<typeof BorrowProductProtocolDetailsSchema>

export const BorrowProductSchema = Type.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    network: BorrowProductNetworkSchema,
    name: Type.String({
      description:
        'A human-readable name for the product, typically derived from its loan and collateral tokens.',
      examples: ['mGLO / USDC'],
    }),
    venue: BorrowProductVenueSchema,
    assets: Type.Array(BorrowProductAssetSchema, {
      description: 'The assets available to be borrowed or borrowed against in this market.',
    }),
    snapshot: BorrowProductSnapshotSchema,
    protocolDetails: BorrowProductProtocolDetailsSchema,
  },
  {
    ref: 'BorrowProduct',
    description:
      'A borrow product on an EVM network, operated by a lending protocol such as Morpho Blue. \nA borrow product is a protocol-native representation of a borrowable market,  describing the venue that hosts it, the assets that are borrowed or borrowed against  in it, a point-in-time snapshot of its onchain state, and the protocol-specific  immutable parameters that uniquely define it.',
    examples: [
      {
        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
        network: 'base',
        name: 'mGLO / USDC',
        venue: {
          venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
          entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
          name: 'Morpho Blue base-mainnet',
        },
        assets: [
          {
            assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
            token: {
              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
              symbol: 'USDC',
              decimals: 6,
            },
            capabilities: [{ type: 'debt', enabled: true }],
          },
          {
            assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
            token: {
              address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
              symbol: 'mGLO',
              decimals: 18,
            },
            capabilities: [{ type: 'collateral', enabled: true }],
          },
        ],
        snapshot: {
          blockNumber: 49573788,
          blockHash: '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
          blockTimestamp: 1785936923,
          observedAt: '2026-08-10T20:37:34Z',
        },
        protocolDetails: {
          type: 'morpho_blue',
          marketParams: {
            onchainMarketId: '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
            loanToken: {
              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
              symbol: 'USDC',
              decimals: 6,
            },
            collateralToken: {
              address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
              symbol: 'mGLO',
              decimals: 18,
            },
            oracleAddress: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
            interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
            lltvBps: 9150,
          },
        },
      },
    ],
  },
)

export type BorrowProduct = Static<typeof BorrowProductSchema>

export const PaymasterContextSchema = Type.Any({
  ref: 'PaymasterContext',
  description:
    'The ERC-7677 `context` object forwarded to the paymaster service as part of the `paymasterService` capability. The fields in this object are defined by the paymaster service provider; CDP forwards them to the paymaster unchanged. This field is only valid when a paymaster is configured for the request. Providing `paymasterContext` without a paymaster configured results in an `invalid_request` error.',
  examples: [{ policyId: '962b252c-a726-4a37-8d86-333ce0a07299' }],
})

export type PaymasterContext = Static<typeof PaymasterContextSchema>

export const VaultIdSchema = Type.String({
  ref: 'VaultId',
  pattern: '^vault_[a-f0-9-]{36}$',
  description:
    'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
  examples: ['vault_019f5f10-096a-7a23-86df-f479650d813f'],
})

export type VaultId = Static<typeof VaultIdSchema>

export const LendNetworkSchema = Type.Literal('base', {
  ref: 'LendNetwork',
  description: 'The network on which the lend resource (catalog vault or vault) is deployed.',
  examples: ['base'],
})

export type LendNetwork = Static<typeof LendNetworkSchema>

export const NonNegativeDecimalSchema = Type.String({
  ref: 'NonNegativeDecimal',
  pattern: '^(0|[1-9][0-9]*)([.][0-9]+)?$',
  description:
    'A non-negative decimal string without scientific notation, whitespace, leading zeros, or a trailing dot. Zero is allowed.',
  examples: ['100.00'],
})

export type NonNegativeDecimal = Static<typeof NonNegativeDecimalSchema>

export const LendPositionSchema = Type.Object(
  {
    vaultId: VaultIdSchema,
    network: LendNetworkSchema,
    underlyingAsset: AssetSchema,
    vaultShares: NonNegativeDecimalSchema,
    assetBalance: NonNegativeDecimalSchema,
  },
  {
    ref: 'LendPosition',
    description: "An account's current share balance and underlying asset value in a lend vault.",
  },
)

export type LendPosition = Static<typeof LendPositionSchema>

export const VaultDepositAmountSchema = PositiveDecimalSchema

export type VaultDepositAmount = Static<typeof VaultDepositAmountSchema>

export const VaultDepositReceiverSchema = BlockchainAddressSchema

export type VaultDepositReceiver = Static<typeof VaultDepositReceiverSchema>

export const VaultDepositRequestSchema = Type.Object(
  {
    vaultId: Type.Optional(VaultIdSchema),
    amount: Type.Optional(VaultDepositAmountSchema),
    receiver: Type.Optional(VaultDepositReceiverSchema),
    walletSecretId: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    ),
  },
  {
    ref: 'VaultDepositRequest',
    description:
      'Fields shared by vault deposit requests. Composed into `EoaVaultDepositRequest` and `SmartAccountVaultDepositRequest`,  which add their account-specific fields on top.',
  },
)

export type VaultDepositRequest = Static<typeof VaultDepositRequestSchema>

export const VaultDepositMaxSlippageBpsSchema = Type.Integer({
  ref: 'VaultDepositMaxSlippageBps',
  minimum: 0,
  maximum: 9999,
  description:
    "The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. The deposit reverts if the vault's share price moves beyond this bound. A guard of 100 bps (i.e. 1%) is applied when omitted.",
  examples: [100],
})

export type VaultDepositMaxSlippageBps = Static<typeof VaultDepositMaxSlippageBpsSchema>

export const EoaVaultDepositRequestSchema = Type.Intersect(
  [
    VaultDepositRequestSchema,
    Type.Object(
      { maxSlippageBps: Type.Optional(VaultDepositMaxSlippageBpsSchema) },
      {
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM account (EOA). The end user signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            amount: '25.50',
            walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
          },
        ],
      },
    ),
  ],
  { ref: 'EoaVaultDepositRequest' },
)

export type EoaVaultDepositRequest = Static<typeof EoaVaultDepositRequestSchema>

export const EoaVaultDepositResponseSchema = Type.Object(
  {
    transactionHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description: 'The hash of the broadcast deposit transaction, as a 0x-prefixed hex string.',
      examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
    }),
  },
  {
    ref: 'EoaVaultDepositResponse',
    description: 'The result of a vault deposit from an EOA after broadcast.',
  },
)

export type EoaVaultDepositResponse = Static<typeof EoaVaultDepositResponseSchema>

export const VaultWithdrawAmountSchema = PositiveDecimalSchema

export type VaultWithdrawAmount = Static<typeof VaultWithdrawAmountSchema>

export const VaultWithdrawAllSchema = Type.Boolean({
  ref: 'VaultWithdrawAll',
  description:
    "Whether to withdraw the account's entire position in the vault. When true, every vault share held by the account is redeemed for the underlying asset (e.g. USDC). Cannot be `true` when `amount` is set.",
  examples: [true],
})

export type VaultWithdrawAll = Static<typeof VaultWithdrawAllSchema>

export const VaultWithdrawReceiverSchema = BlockchainAddressSchema

export type VaultWithdrawReceiver = Static<typeof VaultWithdrawReceiverSchema>

export const VaultWithdrawMaxSlippageBpsSchema = Type.Integer({
  ref: 'VaultWithdrawMaxSlippageBps',
  minimum: 0,
  maximum: 9999,
  description:
    'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
  examples: [100],
})

export type VaultWithdrawMaxSlippageBps = Static<typeof VaultWithdrawMaxSlippageBpsSchema>

export const VaultWithdrawRequestSchema = Type.Object(
  {
    vaultId: VaultIdSchema,
    amount: Type.Optional(VaultWithdrawAmountSchema),
    withdrawAll: Type.Optional(VaultWithdrawAllSchema),
    receiver: Type.Optional(VaultWithdrawReceiverSchema),
    maxSlippageBps: Type.Optional(VaultWithdrawMaxSlippageBpsSchema),
    walletSecretId: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    ),
  },
  {
    ref: 'VaultWithdrawRequest',
    description:
      'Fields shared by vault withdrawal requests. Composed into `EoaVaultWithdrawRequest` and `SmartAccountVaultWithdrawRequest`, which add their account-specific fields on top.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
  },
)

export type VaultWithdrawRequest = Static<typeof VaultWithdrawRequestSchema>

export const EoaVaultWithdrawRequestSchema = Type.Intersect(
  [
    VaultWithdrawRequestSchema,
    Type.Any({
      description:
        "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an end user's EVM account. The end user signs an EIP-2612 permit over their vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.",
      examples: [
        {
          vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
          amount: '25.50',
          maxSlippageBps: 100,
          walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        },
      ],
    }),
  ],
  { ref: 'EoaVaultWithdrawRequest' },
)

export type EoaVaultWithdrawRequest = Static<typeof EoaVaultWithdrawRequestSchema>

export const EoaVaultWithdrawResponseSchema = Type.Object(
  {
    transactionHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description: 'The hash of the broadcast withdrawal transaction, as a 0x-prefixed hex string.',
      examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
    }),
  },
  {
    ref: 'EoaVaultWithdrawResponse',
    description: 'The result of a vault withdrawal from an EOA after broadcast.',
  },
)

export type EoaVaultWithdrawResponse = Static<typeof EoaVaultWithdrawResponseSchema>

export const RevokeDelegationRequestSchema = Type.Object(
  {
    walletSecretId: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        description:
          'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    ),
  },
  {
    ref: 'RevokeDelegationRequest',
    description: 'The request body for revoking a user-scoped or account-scoped delegation.',
    examples: [{ walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2' }],
  },
)

export type RevokeDelegationRequest = Static<typeof RevokeDelegationRequestSchema>

export const EvmEip7702DelegationNetworkSchema = Type.Union(
  [
    Type.Literal('base-sepolia'),
    Type.Literal('base'),
    Type.Literal('arbitrum'),
    Type.Literal('optimism'),
    Type.Literal('polygon'),
    Type.Literal('ethereum'),
    Type.Literal('ethereum-sepolia'),
  ],
  {
    ref: 'EvmEip7702DelegationNetwork',
    description: 'The network for the EIP-7702 delegation.',
    examples: ['base'],
  },
)

export type EvmEip7702DelegationNetwork = Static<typeof EvmEip7702DelegationNetworkSchema>

export const EvmUserOperationNetworkSchema = Type.Union(
  [
    Type.Literal('base-sepolia'),
    Type.Literal('base'),
    Type.Literal('arbitrum'),
    Type.Literal('optimism'),
    Type.Literal('zora'),
    Type.Literal('polygon'),
    Type.Literal('bnb'),
    Type.Literal('avalanche'),
    Type.Literal('ethereum'),
    Type.Literal('ethereum-sepolia'),
  ],
  {
    ref: 'EvmUserOperationNetwork',
    description: 'The network the user operation is for.',
    examples: ['base'],
  },
)

export type EvmUserOperationNetwork = Static<typeof EvmUserOperationNetworkSchema>

export const EvmCallSchema = Type.Object(
  {
    to: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The address the call is directed to.',
      examples: ['0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'],
    }),
    value: Type.String({
      description: 'The amount of ETH to send with the call, in wei.',
      examples: ['0'],
    }),
    data: Type.String({
      pattern: '^0x[0-9a-fA-F]*$',
      description:
        'The call data to send. This is the hex-encoded data of the function call consisting of the method selector and the function arguments.',
      examples: [
        '0xa9059cbb000000000000000000000000fc807d1be4997e5c7b33e4d8d57e60c5b0f02b1a0000000000000000000000000000000000000000000000000000000000000064',
      ],
    }),
    overrideGasLimit: Type.Optional(
      Type.String({
        description:
          "The override gas limit to use for the call instead of the bundler's estimated gas limit.",
        examples: ['100000'],
      }),
    ),
  },
  { ref: 'EvmCall' },
)

export type EvmCall = Static<typeof EvmCallSchema>

export const UserOperationReceiptRevertSchema = Type.Object(
  {
    data: Type.String({
      pattern: '^0x[0-9a-fA-F]*$',
      description: 'The 0x-prefixed raw hex string.',
      examples: ['0x123'],
    }),
    message: Type.String({
      description: 'Human-readable revert reason if able to decode.',
      examples: ['reason for failure'],
    }),
  },
  {
    ref: 'UserOperationReceiptRevert',
    description: 'The revert data if the user operation has reverted.',
    examples: [{ data: '0x123', message: 'reason for failure' }],
  },
)

export type UserOperationReceiptRevert = Static<typeof UserOperationReceiptRevertSchema>

export const UserOperationReceiptSchema = Type.Object(
  {
    revert: Type.Optional(UserOperationReceiptRevertSchema),
    transactionHash: Type.Optional(
      Type.String({
        pattern: '^0x[a-fA-F0-9]{64}$',
        description: 'The hash of this transaction as 0x-prefixed string.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    ),
    blockHash: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{64}$|^$',
        description: 'The block hash of the block including the transaction as 0x-prefixed string.',
        examples: ['0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65'],
      }),
    ),
    blockNumber: Type.Optional(
      Type.Integer({
        description: 'The block height (number) of the block including the transaction.',
        examples: [29338819],
      }),
    ),
    gasUsed: Type.Optional(
      Type.String({
        description: 'The gas used for landing this user operation.',
        examples: ['100000'],
      }),
    ),
  },
  {
    ref: 'UserOperationReceipt',
    description: 'The receipt that contains information about the execution of user operation.',
    examples: [
      {
        revert: { data: '0x123', message: 'reason for failure' },
        blockHash: '0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65',
        blockNumber: 29338819,
        gasUsed: '100000',
      },
    ],
  },
)

export type UserOperationReceipt = Static<typeof UserOperationReceiptSchema>

export const EvmUserOperationSchema = Type.Object(
  {
    network: EvmUserOperationNetworkSchema,
    userOpHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        'The hash of the user operation. This is not the transaction hash, as a transaction consists of multiple user operations. The user operation hash is the hash of this particular user operation which gets signed by the owner of the Smart Account.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    calls: Type.Array(EvmCallSchema, {
      description: 'The list of calls in the user operation.',
      examples: [
        [
          {
            to: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
            value: '0',
            data: '0xa9059cbb000000000000000000000000fc807d1be4997e5c7b33e4d8d57e60c5b0f02b1a0000000000000000000000000000000000000000000000000000000000000064',
          },
          {
            to: '0xdac17f958d2ee523a2206206994597c13d831ec7',
            value: '1000000000000000',
            data: '0x',
          },
        ],
      ],
    }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('signed'),
        Type.Literal('broadcast'),
        Type.Literal('complete'),
        Type.Literal('dropped'),
        Type.Literal('failed'),
      ],
      { description: 'The status of the user operation.', examples: ['pending'] },
    ),
    transactionHash: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{64}$|^$',
        description:
          'The hash of the transaction that included this particular user operation. This gets set after the user operation is broadcasted and the transaction is included in a block.',
        examples: ['0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'],
      }),
    ),
    receipts: Type.Optional(
      Type.Array(UserOperationReceiptSchema, {
        description: 'The list of receipts associated with the user operation.',
        examples: [
          [
            {
              revert: { data: '0x123', message: 'reason for failure' },
              blockHash: '0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65',
              blockNumber: 29338819,
              gasUsed: '100000',
            },
          ],
        ],
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp at which the prepared user operation expires.',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    ),
  },
  { ref: 'EvmUserOperation', description: 'A smart account operation response.' },
)

export type EvmUserOperation = Static<typeof EvmUserOperationSchema>

export const BorrowPositionAssetAmountSchema = Type.Object(
  {
    assetId: Type.String({
      pattern: '^bp_asset_[a-f0-9-]{36}$',
      description:
        'The stable identifier for the asset within the borrow product, which is a UUID prefixed with the string `bp_asset_`. This matches the `assetId` of the corresponding asset on the borrow product.',
      examples: ['bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79'],
    }),
    token: BorrowProductTokenSchema,
    amount: PositiveDecimalSchema,
  },
  {
    ref: 'BorrowPositionAssetAmount',
    description:
      "The balance of either the collateral or debt token for a borrow position, as a decimal string in the token's standard unit denomination.",
    examples: [
      {
        assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
        token: {
          address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
          symbol: 'mGLO',
          decimals: 18,
        },
        amount: '5000',
      },
    ],
  },
)

export type BorrowPositionAssetAmount = Static<typeof BorrowPositionAssetAmountSchema>

export const BorrowPositionDebtSchema = Type.Intersect(
  [
    BorrowPositionAssetAmountSchema,
    Type.Object({
      borrowApyBps: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            'The current annualized borrow rate for the debt, expressed in basis points. For example, `525` represents a borrow APY of 5.25%. Omitted when the rate is unavailable.',
          examples: [525],
        }),
      ),
    }),
  ],
  {
    ref: 'BorrowPositionDebt',
    description:
      'The debt balance for a borrow position, including accrued interest, plus its current borrow rate.',
    examples: [
      {
        assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
        token: {
          address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
          symbol: 'USDC',
          decimals: 6,
        },
        amount: '1003.5',
        borrowApyBps: 525,
      },
    ],
  },
)

export type BorrowPositionDebt = Static<typeof BorrowPositionDebtSchema>

export const BorrowPositionHealthStatusSchema = Type.Union(
  [Type.Literal('no_debt'), Type.Literal('healthy'), Type.Literal('undercollateralized')],
  {
    ref: 'BorrowPositionHealthStatus',
    description:
      'The aggregate health of a borrow position.\n\n- `no_debt`: the position has no outstanding debt.\n- `healthy`: the position has debt and is above its liquidation threshold.\n- `undercollateralized`: the position is at or below its liquidation threshold and may be eligible for liquidation.',
    examples: ['healthy'],
  },
)

export type BorrowPositionHealthStatus = Static<typeof BorrowPositionHealthStatusSchema>

export const MorphoBlueOnchainStateSchema = Type.Object(
  {
    type: BorrowProductProtocolSchema,
    collateral: Type.Array(BorrowPositionAssetAmountSchema, {
      description: 'The non-zero collateral balances securing the position.',
    }),
    debt: Type.Array(BorrowPositionDebtSchema, {
      description: 'The non-zero debt balances owed by the position.',
    }),
    healthFactor: Type.Optional(
      Type.String({
        description:
          "The position's liquidation headroom as a decimal string, where `1.0` is the liquidation boundary and higher is safer. For example, `1.79` means the position's weighted collateral is 1.79x its debt. Omitted when the position has no debt.",
        examples: ['1.79'],
      }),
    ),
    currentLtvBps: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "The position's current loan-to-value, expressed in basis points. For example, `5000` represents a current LTV of 50%. Omitted when the position has no debt.",
        examples: [5000],
      }),
    ),
    liquidationThresholdBps: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description:
          'The loan-to-value at which the position becomes eligible for liquidation, expressed in basis points. For example, `8250` represents 82.5%. Omitted when the position has no debt.',
        examples: [8250],
      }),
    ),
    healthStatus: BorrowPositionHealthStatusSchema,
  },
  {
    ref: 'MorphoBlueOnchainState',
    description:
      "The live onchain state of a Morpho Blue borrow position, read at the block described by the position's snapshot.",
    examples: [
      {
        type: 'morpho_blue',
        collateral: [
          {
            assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
            token: {
              address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
              symbol: 'mGLO',
              decimals: 18,
            },
            amount: '5000',
          },
        ],
        debt: [
          {
            assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
            token: {
              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
              symbol: 'USDC',
              decimals: 6,
            },
            amount: '1003.5',
            borrowApyBps: 525,
          },
        ],
        healthFactor: '1.79',
        currentLtvBps: 5000,
        liquidationThresholdBps: 8250,
        healthStatus: 'healthy',
      },
    ],
  },
)

export type MorphoBlueOnchainState = Static<typeof MorphoBlueOnchainStateSchema>

export const BorrowPositionOnchainStateSchema = Type.Union(
  [
    Type.Intersect([
      MorphoBlueOnchainStateSchema,
      Type.Object({ type: Type.Literal('morpho_blue') }),
    ]),
  ],
  {
    ref: 'BorrowPositionOnchainState',
    description:
      'The live onchain state of a borrow position. The `type` field indicates which protocol-specific schema describes the state.',
    examples: [
      {
        type: 'morpho_blue',
        collateral: [
          {
            assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
            token: {
              address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
              symbol: 'mGLO',
              decimals: 18,
            },
            amount: '5000',
          },
        ],
        debt: [
          {
            assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
            token: {
              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
              symbol: 'USDC',
              decimals: 6,
            },
            amount: '1003.5',
            borrowApyBps: 525,
          },
        ],
        healthFactor: '1.79',
        currentLtvBps: 5000,
        liquidationThresholdBps: 8250,
        healthStatus: 'healthy',
      },
    ],
  },
)

export type BorrowPositionOnchainState = Static<typeof BorrowPositionOnchainStateSchema>

export const BorrowPositionSchema = Type.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The smart account address that owns the borrow position.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: BorrowProductNetworkSchema,
    snapshot: BorrowProductSnapshotSchema,
    onchainState: BorrowPositionOnchainStateSchema,
  },
  {
    ref: 'BorrowPosition',
    description:
      'A borrow position held by a smart account in a borrow product, together with its live onchain state read at a point-in-time snapshot.',
    examples: [
      {
        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        snapshot: {
          blockNumber: 49573788,
          blockHash: '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
          blockTimestamp: 1785936923,
          observedAt: '2026-08-10T20:37:34Z',
        },
        onchainState: {
          type: 'morpho_blue',
          collateral: [
            {
              assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
              token: {
                address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
                symbol: 'mGLO',
                decimals: 18,
              },
              amount: '5000',
            },
          ],
          debt: [
            {
              assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
              token: {
                address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                symbol: 'USDC',
                decimals: 6,
              },
              amount: '1003.5',
              borrowApyBps: 525,
            },
          ],
          healthFactor: '1.79',
          currentLtvBps: 5000,
          liquidationThresholdBps: 8250,
          healthStatus: 'healthy',
        },
      },
    ],
  },
)

export type BorrowPosition = Static<typeof BorrowPositionSchema>

export const CreateBorrowPositionRequestSchema = Type.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    collateralAmount: PositiveDecimalSchema,
    loanAmount: PositiveDecimalSchema,
    walletSecretId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
      examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
    }),
    useCdpPaymaster: Type.Boolean({
      description:
        'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
      examples: [false],
    }),
    paymasterUrl: Type.Optional(UrlSchema),
    paymasterContext: Type.Optional(PaymasterContextSchema),
  },
  {
    ref: 'CreateBorrowPositionRequest',
    description:
      "A request to create a borrow position for an end user's smart account for the specified borrow product. \nThe smart account posts collateral and borrows against it, broadcasting a user operation  to open the position onchain.",
    examples: [
      {
        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
        collateralAmount: '1',
        loanAmount: '100',
        walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        useCdpPaymaster: false,
        paymasterUrl: 'https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456',
        paymasterContext: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
      },
    ],
  },
)

export type CreateBorrowPositionRequest = Static<typeof CreateBorrowPositionRequestSchema>

export const AdjustBorrowPositionRequestSchema = Type.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    addCollateralAmount: Type.Optional(PositiveDecimalSchema),
    removeCollateralAmount: Type.Optional(PositiveDecimalSchema),
    repayLoanAmount: Type.Optional(PositiveDecimalSchema),
    borrowLoanAmount: Type.Optional(PositiveDecimalSchema),
    walletSecretId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
      examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
    }),
    useCdpPaymaster: Type.Boolean({
      description:
        'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
      examples: [false],
    }),
    paymasterUrl: Type.Optional(UrlSchema),
    paymasterContext: Type.Optional(PaymasterContextSchema),
  },
  {
    ref: 'AdjustBorrowPositionRequest',
    description:
      "A request to adjust an existing borrow position for an end user's smart account on the specified borrow product.\nThe request can supply collateral, withdraw collateral, repay debt, and/or borrow more of the loan asset, broadcasting a user operation to apply the changes onchain.\nA single request must not combine `addCollateralAmount` with `removeCollateralAmount` or `repayLoanAmount`, and must not combine `borrowLoanAmount` with `repayLoanAmount` or `removeCollateralAmount`. Otherwise any subset of the four amount fields may be supplied; at least one is required.",
    examples: [
      {
        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
        addCollateralAmount: '1',
        borrowLoanAmount: '100',
        walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        useCdpPaymaster: false,
        paymasterUrl: 'https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456',
        paymasterContext: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
      },
    ],
  },
)

export type AdjustBorrowPositionRequest = Static<typeof AdjustBorrowPositionRequestSchema>

export const CloseBorrowPositionRequestSchema = Type.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    walletSecretId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
      examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
    }),
    useCdpPaymaster: Type.Boolean({
      description:
        'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
      examples: [false],
    }),
    paymasterUrl: Type.Optional(UrlSchema),
    paymasterContext: Type.Optional(PaymasterContextSchema),
  },
  {
    ref: 'CloseBorrowPositionRequest',
    description:
      "A request to close an end user smart account's borrow position for the specified borrow product.\nClosing fully repays the position's outstanding loan and withdraws all remaining collateral back to the smart account, broadcasting a single user operation to settle the position onchain. There is no partial close; use `adjustBorrowPositionWithEndUserAccount` to adjust a position without closing it.",
    examples: [
      {
        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
        walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        useCdpPaymaster: false,
        paymasterUrl: 'https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456',
        paymasterContext: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
      },
    ],
  },
)

export type CloseBorrowPositionRequest = Static<typeof CloseBorrowPositionRequestSchema>

export const VaultDepositUseCdpPaymasterSchema = Type.Boolean({
  ref: 'VaultDepositUseCdpPaymaster',
  description:
    'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to deposit without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
  examples: [true],
})

export type VaultDepositUseCdpPaymaster = Static<typeof VaultDepositUseCdpPaymasterSchema>

export const VaultDepositPaymasterUrlSchema = UrlSchema

export type VaultDepositPaymasterUrl = Static<typeof VaultDepositPaymasterUrlSchema>

export const SmartAccountVaultDepositRequestSchema = Type.Intersect(
  [
    VaultDepositRequestSchema,
    Type.Object(
      {
        useCdpPaymaster: Type.Optional(VaultDepositUseCdpPaymasterSchema),
        paymasterUrl: Type.Optional(VaultDepositPaymasterUrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
      },
      {
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM Smart Account. The token approval and deposit are batched into a single user operation.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            amount: '25.50',
            useCdpPaymaster: true,
            walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
          },
        ],
      },
    ),
  ],
  { ref: 'SmartAccountVaultDepositRequest' },
)

export type SmartAccountVaultDepositRequest = Static<typeof SmartAccountVaultDepositRequestSchema>

export const SmartAccountVaultDepositResponseSchema = Type.Object(
  {
    userOpHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        'The hash of the user operation executing the deposit, as a 0x-prefixed hex string.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
  },
  {
    ref: 'SmartAccountVaultDepositResponse',
    description: 'The result of a vault deposit from an EVM Smart Account after broadcast.',
  },
)

export type SmartAccountVaultDepositResponse = Static<typeof SmartAccountVaultDepositResponseSchema>

export const VaultWithdrawUseCdpPaymasterSchema = Type.Boolean({
  ref: 'VaultWithdrawUseCdpPaymaster',
  description:
    'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to withdraw without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
  examples: [true],
})

export type VaultWithdrawUseCdpPaymaster = Static<typeof VaultWithdrawUseCdpPaymasterSchema>

export const VaultWithdrawPaymasterUrlSchema = UrlSchema

export type VaultWithdrawPaymasterUrl = Static<typeof VaultWithdrawPaymasterUrlSchema>

export const SmartAccountVaultWithdrawRequestSchema = Type.Intersect(
  [
    VaultWithdrawRequestSchema,
    Type.Object(
      {
        useCdpPaymaster: Type.Optional(VaultWithdrawUseCdpPaymasterSchema),
        paymasterUrl: Type.Optional(VaultWithdrawPaymasterUrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
      },
      {
        description:
          "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an end user's EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            withdrawAll: true,
            useCdpPaymaster: true,
            walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
          },
        ],
      },
    ),
  ],
  { ref: 'SmartAccountVaultWithdrawRequest' },
)

export type SmartAccountVaultWithdrawRequest = Static<typeof SmartAccountVaultWithdrawRequestSchema>

export const SmartAccountVaultWithdrawResponseSchema = Type.Object(
  {
    userOpHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        'The hash of the user operation executing the withdrawal, as a 0x-prefixed hex string.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
  },
  {
    ref: 'SmartAccountVaultWithdrawResponse',
    description: 'The result of a vault withdrawal from an EVM Smart Account after broadcast.',
  },
)

export type SmartAccountVaultWithdrawResponse = Static<
  typeof SmartAccountVaultWithdrawResponseSchema
>

export const X402VersionSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'X402Version',
  description: 'The version of the x402 protocol.',
  examples: [2],
})

export type X402Version = Static<typeof X402VersionSchema>

export const X402V2NetworkSchema = Type.Union(
  [
    Type.Literal('eip155:8453'),
    Type.Literal('eip155:84532'),
    Type.Literal('eip155:137'),
    Type.Literal('eip155:42161'),
    Type.Literal('eip155:143'),
    Type.Literal('eip155:480'),
    Type.Literal('eip155:4801'),
    Type.Literal('solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp'),
    Type.Literal('solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'),
  ],
  {
    ref: 'X402V2Network',
    description:
      'The x402 v2 network identifier in CAIP-2 format. x402 v2 identifies networks by their CAIP-2 chain ID (e.g. `eip155:<chainId>` for EVM networks, `solana:<genesisHash>` for Solana). Supported networks: Base, Polygon, Arbitrum One, World Chain (EVM), Monad (EVM), and Solana.',
    examples: ['eip155:8453'],
  },
)

export type X402V2Network = Static<typeof X402V2NetworkSchema>

export const X402V2PaymentRequirementsSchema = Type.Object(
  {
    scheme: Type.Union(
      [Type.Literal('exact'), Type.Literal('upto'), Type.Literal('batch-settlement')],
      {
        description:
          'The scheme of the payment protocol to use.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
        examples: ['exact'],
      },
    ),
    network: X402V2NetworkSchema,
    asset: BlockchainAddressSchema,
    amount: Type.String({
      description: 'The amount to pay for the resource in atomic units of the payment asset.',
      examples: ['1000000'],
    }),
    payTo: BlockchainAddressSchema,
    maxTimeoutSeconds: Type.Integer({
      description: 'The maximum time in seconds for the resource server to respond.',
      examples: [10],
    }),
    extra: Type.Optional(
      Type.Any({
        description: 'The optional additional scheme-specific payment info.',
        examples: [{ name: 'USDC', version: '2' }],
      }),
    ),
  },
  {
    ref: 'x402V2PaymentRequirements',
    description:
      'The x402 v2 payment requirements. Uses CAIP-2 network identifiers and supports `exact`, `upto`, and `batch-settlement` schemes. Carries only the payment fields (no resource metadata — that is in the enclosing `x402V2PaymentPayload.resource`).',
  },
)

export type X402V2PaymentRequirements = Static<typeof X402V2PaymentRequirementsSchema>

export const X402V1NetworkSchema = Type.Union(
  [
    Type.Literal('base'),
    Type.Literal('base-sepolia'),
    Type.Literal('solana'),
    Type.Literal('solana-devnet'),
  ],
  {
    ref: 'X402V1Network',
    description:
      'The x402 v1 network identifier. x402 v1 uses human-readable network names. Supported networks: Base mainnet and testnet, Solana mainnet and devnet.',
    examples: ['base'],
  },
)

export type X402V1Network = Static<typeof X402V1NetworkSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  minLength: 0,
  maxLength: 500,
  description: 'A human-readable description.',
  examples: ['A description of the resource.'],
})

export type Description = Static<typeof DescriptionSchema>

export const X402V1PaymentRequirementsSchema = Type.Object(
  {
    scheme: Type.Literal('exact', {
      description:
        'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
      examples: ['exact'],
    }),
    network: X402V1NetworkSchema,
    maxAmountRequired: Type.String({
      description:
        'The maximum amount required to pay for the resource in atomic units of the payment asset.',
      examples: ['1000000'],
    }),
    resource: Type.String({
      description: 'The URL of the resource to pay for.',
      examples: ['https://api.example.com/premium/resource/123'],
    }),
    description: DescriptionSchema,
    mimeType: Type.String({
      description: 'The MIME type of the resource response.',
      examples: ['application/json'],
    }),
    outputSchema: Type.Optional(
      Type.Any({
        description: 'The optional JSON schema describing the resource output.',
        examples: [{ data: 'string' }],
      }),
    ),
    payTo: BlockchainAddressSchema,
    maxTimeoutSeconds: Type.Integer({
      description: 'The maximum time in seconds for the resource server to respond.',
      examples: [10],
    }),
    asset: BlockchainAddressSchema,
    extra: Type.Optional(
      Type.Any({
        description: 'The optional additional scheme-specific payment info.',
        examples: [{ gasLimit: '1000000' }],
      }),
    ),
  },
  {
    ref: 'x402V1PaymentRequirements',
    description:
      'The x402 v1 payment requirements. Uses human-readable network names, and carries resource metadata (`resource`, `description`, `mimeType`) alongside the payment fields. The only supported scheme is `exact`.',
  },
)

export type X402V1PaymentRequirements = Static<typeof X402V1PaymentRequirementsSchema>

export const X402PaymentRequirementsSchema = Type.Union(
  [X402V2PaymentRequirementsSchema, X402V1PaymentRequirementsSchema],
  {
    ref: 'x402PaymentRequirements',
    description:
      "The x402 protocol payment requirements that the resource server expects the client's payment payload to meet.",
  },
)

export type X402PaymentRequirements = Static<typeof X402PaymentRequirementsSchema>

export const X402ResourceInfoSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description: 'The URL of the resource.',
        examples: ['https://api.example.com/premium/resource/123'],
      }),
    ),
    description: Type.Optional(DescriptionSchema),
    mimeType: Type.Optional(
      Type.String({
        description: 'The MIME type of the resource response.',
        examples: ['application/json'],
      }),
    ),
  },
  {
    ref: 'x402ResourceInfo',
    description: 'Describes the resource being accessed in x402 protocol.',
  },
)

export type X402ResourceInfo = Static<typeof X402ResourceInfoSchema>

export const X402PaymentRequiredSchema = Type.Object(
  {
    x402Version: X402VersionSchema,
    accepts: Type.Array(X402PaymentRequirementsSchema, {
      minItems: 1,
      maxItems: 16,
      description:
        'The list of payment options the resource server accepts. At least one option must be present.',
      examples: [
        [
          {
            scheme: 'exact',
            network: 'eip155:8453',
            amount: '1000000',
            asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
            payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            maxTimeoutSeconds: 60,
          },
          {
            scheme: 'exact',
            network: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
            amount: '1000000',
            asset: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
            payTo: '2wKupLR9q6wXYppw8Gr2NvWxKBUqm4PPJKkQfoxHDBg4',
            maxTimeoutSeconds: 60,
          },
        ],
      ],
    }),
    resource: Type.Optional(X402ResourceInfoSchema),
    error: Type.Optional(
      Type.String({
        description:
          'An optional error message from the resource server describing why payment is required.',
        examples: ['PAYMENT-SIGNATURE header is required'],
      }),
    ),
    extensions: Type.Optional(
      Type.Any({
        description:
          'Optional protocol extensions. Unknown keys are forwarded as-is into the signed payment payload.',
        examples: [{}],
      }),
    ),
  },
  {
    ref: 'x402PaymentRequired',
    description:
      'The x402 protocol payment required response body, returned by a resource server when a request lacks valid payment. Contains the accepted payment options, optional resource metadata, and an optional error message from the resource server.',
  },
)

export type X402PaymentRequired = Static<typeof X402PaymentRequiredSchema>

export const X402ExactEvmPayloadSchema = Type.Object(
  {
    signature: Type.String({
      pattern: '^0x[0-9a-fA-F]{130,}$',
      description:
        'The EIP-712 hex-encoded signature of the ERC-3009 authorization message. Smart account signatures may be longer than 65 bytes.',
      examples: [
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      ],
    }),
    authorization: Type.Object(
      {
        from: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        to: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed, checksum EVM address of the recipient of the payment.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        value: Type.String({
          description: 'The value of the payment, in atomic units of the payment asset.',
          examples: ['1000000000000000000'],
        }),
        validAfter: Type.String({
          description: 'The unix timestamp after which the payment is valid.',
          examples: ['1716150000'],
        }),
        validBefore: Type.String({
          description: 'The unix timestamp before which the payment is valid.',
          examples: ['1716150000'],
        }),
        nonce: Type.String({
          pattern: '^0x[0-9a-fA-F]{64}$',
          description: 'The hex-encoded nonce of the payment (bytes32).',
          examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
        }),
      },
      {
        description: 'The authorization data for the ERC-3009 authorization message.',
        examples: [
          {
            from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            value: '1000000000000000000',
            validAfter: '1716150000',
            validBefore: '1716150000',
            nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
          },
        ],
      },
    ),
  },
  {
    ref: 'x402ExactEvmPayload',
    description:
      'The x402 protocol exact scheme payload for EVM networks. The scheme is implemented using ERC-3009. For more details, please see [EVM Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_evm.md).',
    examples: [
      {
        signature:
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        authorization: {
          from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          value: '1000000000000000000',
          validAfter: '1716150000',
          validBefore: '1716150000',
          nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
        },
      },
    ],
  },
)

export type X402ExactEvmPayload = Static<typeof X402ExactEvmPayloadSchema>

export const X402ExactEvmPermit2PayloadSchema = Type.Object(
  {
    signature: Type.String({
      pattern: '^0x[0-9a-fA-F]{130,}$',
      description:
        'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
      examples: [
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      ],
    }),
    permit2Authorization: Type.Object(
      {
        from: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        permitted: Type.Object(
          {
            token: Type.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              description: 'The 0x-prefixed, checksum EVM address of the token to transfer.',
              examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
            }),
            amount: Type.String({
              description: 'The amount to transfer in atomic units.',
              examples: ['1000000'],
            }),
          },
          { description: 'The token permissions for the transfer.' },
        ),
        spender: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description:
            'The 0x-prefixed, checksum EVM address of the spender (x402 Permit2 proxy contract).',
          examples: ['0x4020615294c913F045dc10f0a5cdEbd86c280001'],
        }),
        nonce: Type.String({
          pattern: '^[0-9]+$',
          description: 'The Permit2 nonce as a decimal string (uint256).',
          examples: ['12345678901234567890'],
        }),
        deadline: Type.String({
          description: 'The unix timestamp before which the permit is valid.',
          examples: ['1716150000'],
        }),
        witness: Type.Object(
          {
            to: Type.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              description: 'The 0x-prefixed, checksum EVM address of the recipient.',
              examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
            }),
            validAfter: Type.String({
              description: 'The unix timestamp after which the payment is valid.',
              examples: ['1716150000'],
            }),
            extra: Type.Optional(
              Type.String({
                pattern: '^0x[0-9a-fA-F]*$',
                description: 'Optional hex-encoded extra data.',
                examples: ['0x'],
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The witness data containing payment details.',
          },
        ),
      },
      {
        description: 'The authorization data for the Permit2 PermitWitnessTransferFrom message.',
        examples: [
          {
            from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            permitted: { token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e', amount: '1000000' },
            spender: '0x4020615294c913F045dc10f0a5cdEbd86c280001',
            nonce: '12345678901234567890',
            deadline: '1716150000',
            witness: {
              to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              validAfter: '1716150000',
              extra: '0x',
            },
          },
        ],
      },
    ),
  },
  {
    ref: 'x402ExactEvmPermit2Payload',
    description:
      'The x402 protocol exact scheme payload for EVM networks using Permit2. Permit2 is a universal token approval mechanism that works with any ERC-20 token, unlike ERC-3009 which requires token-level support.',
    examples: [
      {
        signature:
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        permit2Authorization: {
          from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          permitted: { token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e', amount: '1000000' },
          spender: '0x4020615294c913F045dc10f0a5cdEbd86c280001',
          nonce: '12345678901234567890',
          deadline: '1716150000',
          witness: {
            to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            validAfter: '1716150000',
            extra: '0x',
          },
        },
      },
    ],
  },
)

export type X402ExactEvmPermit2Payload = Static<typeof X402ExactEvmPermit2PayloadSchema>

export const X402ExactSolanaPayloadSchema = Type.Object(
  {
    transaction: Type.String({
      description: 'The base64-encoded Solana transaction.',
      examples: [
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      ],
    }),
  },
  {
    ref: 'x402ExactSolanaPayload',
    description:
      'The x402 protocol exact scheme payload for Solana networks. For more details, please see [Solana Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_svm.md).',
    examples: [
      {
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  },
)

export type X402ExactSolanaPayload = Static<typeof X402ExactSolanaPayloadSchema>

export const X402UptoEvmPermit2PayloadSchema = Type.Object(
  {
    signature: Type.String({
      pattern: '^0x[0-9a-fA-F]{130,}$',
      description:
        'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
      examples: [
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      ],
    }),
    permit2Authorization: Type.Object(
      {
        from: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
          examples: ['0x857b06519E91e3A54538791bDbb0E22373e36b66'],
        }),
        permitted: Type.Object(
          {
            token: Type.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              description: 'The 0x-prefixed, checksum EVM address of the token to transfer.',
              examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
            }),
            amount: Type.String({
              description: 'The maximum amount the client authorizes to transfer in atomic units.',
              examples: ['5000000'],
            }),
          },
          { description: 'The token permissions for the transfer.' },
        ),
        spender: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description:
            'The 0x-prefixed, checksum EVM address of the spender (the x402 Upto Permit2 proxy contract).',
          examples: ['0x4020A4f3b7b90ccA423B9fabCc0CE57C6C240002'],
        }),
        nonce: Type.String({
          pattern: '^[0-9]+$',
          description: 'The Permit2 nonce as a decimal string (uint256).',
          examples: ['12345678901234567890'],
        }),
        deadline: Type.String({
          description: 'The unix timestamp before which the permit is valid.',
          examples: ['1740672154'],
        }),
        witness: Type.Object(
          {
            to: Type.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              description: 'The 0x-prefixed, checksum EVM address of the recipient.',
              examples: ['0x209693Bc6afc0C5328bA36FaF03C514EF312287C'],
            }),
            facilitator: Type.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              description:
                'The 0x-prefixed, checksum EVM address of the facilitator authorized to settle this payment. MUST match the `facilitatorAddress` advertised in the payment requirements `extra` field.',
              examples: ['0x1111111111111111111111111111111111111111'],
            }),
            validAfter: Type.String({
              description: 'The unix timestamp after which the payment is valid.',
              examples: ['1740672089'],
            }),
          },
          {
            description:
              'The witness data containing payment details. Includes a `facilitator` field to bind the authorization to a specific facilitator address.',
          },
        ),
      },
      {
        description:
          'The authorization data for the Permit2 PermitWitnessTransferFrom message. The `permitted.amount` is the maximum the client authorizes; the actual settled amount is decided by the resource server at settle time and MUST be less than or equal to it.',
      },
    ),
  },
  {
    ref: 'x402UptoEvmPermit2Payload',
    description:
      'The x402 protocol upto scheme payload for EVM networks using Permit2. The `upto` scheme authorizes a maximum amount and lets the facilitator settle for the actual amount used. Structurally identical to `x402ExactEvmPermit2Payload` except `permit2Authorization.witness` carries an additional `facilitator` address that binds the authorization to a specific facilitator (the one announced via `extra.facilitatorAddress` in the payment requirements). For more details, see [EVM Upto Scheme Details](https://github.com/x402-foundation/x402/blob/main/specs/schemes/upto/scheme_upto_evm.md).',
    examples: [
      {
        signature:
          '0x2d6a7588d6acca505cbf0d9a4a227e0c52c6c34008c8e8986a1283259764173608a2ce6496642e377d6da8dbbf5836e9bd15092f9ecab05ded3d6293af148b571c',
        permit2Authorization: {
          from: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          permitted: { token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e', amount: '5000000' },
          spender: '0x4020A4f3b7b90ccA423B9fabCc0CE57C6C240002',
          nonce: '12345678901234567890',
          deadline: '1740672154',
          witness: {
            to: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
            facilitator: '0x1111111111111111111111111111111111111111',
            validAfter: '1740672089',
          },
        },
      },
    ],
  },
)

export type X402UptoEvmPermit2Payload = Static<typeof X402UptoEvmPermit2PayloadSchema>

export const X402BatchSettlementChannelConfigSchema = Type.Object(
  {
    payer: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed, checksum EVM address of the payer (channel funder).',
      examples: ['0x857b06519E91e3A54538791bDbb0E22373e36b66'],
    }),
    payerAuthorizer: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        'The 0x-prefixed, checksum EVM address authorized to sign vouchers on behalf of the payer.',
      examples: ['0x857b06519E91e3A54538791bDbb0E22373e36b66'],
    }),
    receiver: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        'The 0x-prefixed, checksum EVM address of the receiver (resource server / merchant).',
      examples: ['0x209693Bc6afc0C5328bA36FaF03C514EF312287C'],
    }),
    receiverAuthorizer: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        'The 0x-prefixed, checksum EVM address authorized to sign claim batches on behalf of the receiver (typically the facilitator).',
      examples: ['0x1111111111111111111111111111111111111111'],
    }),
    token: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed, checksum EVM address of the ERC-20 payment token.',
      examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
    }),
    withdrawDelay: Type.Integer({
      minimum: 900,
      maximum: 2592000,
      description:
        'The non-cooperative withdraw delay in seconds. Must be between 900 (15 minutes) and 2,592,000 (30 days).',
      examples: [86400],
    }),
    salt: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        'A 32-byte salt used to differentiate channels between the same payer/receiver pair.',
      examples: ['0x0000000000000000000000000000000000000000000000000000000000000001'],
    }),
  },
  {
    ref: 'x402BatchSettlementChannelConfig',
    description:
      'Immutable configuration for an x402 batch-settlement payment channel. The EIP-712 hash of this struct produces the `channelId` used by all batch-settlement payloads.',
    examples: [
      {
        payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
        payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
        receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
        receiverAuthorizer: '0x1111111111111111111111111111111111111111',
        token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
        withdrawDelay: 86400,
        salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
      },
    ],
  },
)

export type X402BatchSettlementChannelConfig = Static<typeof X402BatchSettlementChannelConfigSchema>

export const X402BatchSettlementVoucherSchema = Type.Object(
  {
    channelId: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description: "The 32-byte EIP-712 hash of the `channelConfig` for this voucher's channel.",
      examples: ['0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'],
    }),
    maxClaimableAmount: Type.String({
      pattern: '^[0-9]+$',
      description:
        'The cumulative maximum amount (uint128 as decimal string) the receiver is authorized to claim from this channel as of this voucher.',
      examples: ['5000000'],
    }),
    signature: Type.String({
      pattern: '^0x[0-9a-fA-F]+$',
      description: 'The EIP-712 hex-encoded signature of the voucher by `payerAuthorizer`.',
      examples: [
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      ],
    }),
  },
  {
    ref: 'x402BatchSettlementVoucher',
    description:
      'A signed cumulative-ceiling voucher for an x402 batch-settlement channel. `maxClaimableAmount` is monotonically increasing across requests in the same channel; the receiver may claim any amount up to this ceiling.',
    examples: [
      {
        channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
        maxClaimableAmount: '5000000',
        signature:
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      },
    ],
  },
)

export type X402BatchSettlementVoucher = Static<typeof X402BatchSettlementVoucherSchema>

export const X402BatchSettlementDepositPayloadSchema = Type.Object(
  {
    type: Type.Literal('deposit', {
      description:
        'The payload-type discriminator. Must be `"deposit"` for a channel-funding deposit payload.',
    }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
    deposit: Type.Object(
      {
        amount: Type.String({
          pattern: '^[0-9]+$',
          description: 'The deposit amount in atomic units of `channelConfig.token`.',
          examples: ['10000000'],
        }),
        authorization: Type.Object(
          {
            erc3009Authorization: Type.Optional(
              Type.Object(
                {
                  validAfter: Type.String({
                    description: 'The unix timestamp after which the authorization is valid.',
                    examples: ['1716150000'],
                  }),
                  validBefore: Type.String({
                    description: 'The unix timestamp before which the authorization is valid.',
                    examples: ['1716160000'],
                  }),
                  salt: Type.String({
                    pattern: '^0x[0-9a-fA-F]{64}$',
                    description: 'The 32-byte ERC-3009 nonce/salt for replay protection.',
                    examples: [
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                    ],
                  }),
                  signature: Type.String({
                    pattern: '^0x[0-9a-fA-F]+$',
                    description: 'The EIP-712 hex-encoded signature of the ERC-3009 authorization.',
                    examples: [
                      '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
                    ],
                  }),
                },
                {
                  description:
                    'An ERC-3009 receiveWithAuthorization message authorizing the channel-funding transfer.',
                },
              ),
            ),
          },
          {
            description:
              'The asset-transfer authorization for the deposit. Currently only ERC-3009 is supported.',
          },
        ),
      },
      {
        description: 'The deposit amount and asset-transfer authorization that funds the channel.',
      },
    ),
  },
  {
    ref: 'x402BatchSettlementDepositPayload',
    description:
      'Sent on the first request to fund a channel via an ERC-3009 receiveWithAuthorization deposit.',
    examples: [
      {
        type: 'deposit',
        channelConfig: {
          payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
          receiverAuthorizer: '0x1111111111111111111111111111111111111111',
          token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
          withdrawDelay: 86400,
          salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
        },
        voucher: {
          channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
          maxClaimableAmount: '5000000',
          signature:
            '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        },
        deposit: {
          amount: '10000000',
          authorization: {
            erc3009Authorization: {
              validAfter: '1716150000',
              validBefore: '1716160000',
              salt: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
              signature:
                '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
            },
          },
        },
      },
    ],
  },
)

export type X402BatchSettlementDepositPayload = Static<
  typeof X402BatchSettlementDepositPayloadSchema
>

export const X402BatchSettlementVoucherPayloadSchema = Type.Object(
  {
    type: Type.Literal('voucher', {
      description:
        'The payload-type discriminator. Must be `"voucher"` for a voucher-only payment against an already-funded channel.',
    }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
  },
  {
    ref: 'x402BatchSettlementVoucherPayload',
    description:
      'Sent on subsequent requests against an already-funded channel; carries only the latest cumulative voucher.',
    examples: [
      {
        type: 'voucher',
        channelConfig: {
          payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
          receiverAuthorizer: '0x1111111111111111111111111111111111111111',
          token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
          withdrawDelay: 86400,
          salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
        },
        voucher: {
          channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
          maxClaimableAmount: '5000000',
          signature:
            '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        },
      },
    ],
  },
)

export type X402BatchSettlementVoucherPayload = Static<
  typeof X402BatchSettlementVoucherPayloadSchema
>

export const X402BatchSettlementClaimSchema = Type.Object(
  {
    voucher: Type.Object(
      {
        channel: X402BatchSettlementChannelConfigSchema,
        maxClaimableAmount: Type.String({
          pattern: '^[0-9]+$',
          description:
            'The cumulative maximum claimable amount (uint128 as decimal string) signed by the payer authorizer.',
          examples: ['5000000'],
        }),
      },
      {
        description:
          'The voucher to claim, identified by the channel config it was signed against and its cumulative ceiling. Field shape mirrors the on-chain claim struct.',
      },
    ),
    signature: Type.String({
      pattern: '^0x[0-9a-fA-F]+$',
      description: 'The voucher signature from `payerAuthorizer`.',
    }),
    totalClaimed: Type.String({
      pattern: '^[0-9]+$',
      description: 'The cumulative amount already claimed from this channel as of this claim.',
      examples: ['3000000'],
    }),
  },
  {
    ref: 'x402BatchSettlementClaim',
    description:
      'A single voucher claim within a batched on-chain claim transaction. Used by `x402BatchSettlementClaimPayload.claims` and by the server-enriched shape of `x402BatchSettlementRefundPayload.claims`.\nNOTE: the nested `voucher` here has a **different shape** from the top-level `x402BatchSettlementVoucher` schema. The top-level voucher is the signed cumulative-ceiling message sent by a client (`{channelId, maxClaimableAmount, signature}`). This nested `voucher` mirrors the on-chain claim struct (`{channel: ChannelConfig, maxClaimableAmount}`) that participates in the EIP-712 hash, with `signature` and `totalClaimed` as siblings rather than nested fields. The field names match the upstream x402 protocol and the on-chain Solidity struct; they cannot be renamed without breaking wire and EIP-712 compatibility.',
    examples: [
      {
        voucher: {
          channel: {
            payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
            payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
            receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
            receiverAuthorizer: '0x1111111111111111111111111111111111111111',
            token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
            withdrawDelay: 86400,
            salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
          },
          maxClaimableAmount: '5000000',
        },
        signature:
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        totalClaimed: '3000000',
      },
    ],
  },
)

export type X402BatchSettlementClaim = Static<typeof X402BatchSettlementClaimSchema>

export const X402BatchSettlementRefundPayloadSchema = Type.Object(
  {
    type: Type.Literal('refund', {
      description:
        'The payload-type discriminator. Must be `"refund"` for both the client-emitted and server-enriched shape.',
    }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
    amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description:
          'The refund amount in atomic units of `channelConfig.token`. Optional in the client-emitted shape (defaults to the full remaining channel balance). Required when the payload is enriched by a mediating server.',
        examples: ['1000000'],
      }),
    ),
    refundNonce: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description:
          'The on-chain refund nonce for replay protection (uint256 as decimal string). Only present on the server-enriched shape.',
        examples: ['1'],
      }),
    ),
    claims: Type.Optional(
      Type.Array(X402BatchSettlementClaimSchema, {
        description:
          'Voucher claims to include atomically with the refund. Only present on the server-enriched shape.',
      }),
    ),
    refundAuthorizerSignature: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'Optional EIP-712 signature from the receiver authorizer over the refund. When omitted, the facilitator auto-signs.',
      }),
    ),
    claimAuthorizerSignature: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'Optional EIP-712 signature from the receiver authorizer over the included claims. When omitted, the facilitator auto-signs.',
      }),
    ),
  },
  {
    ref: 'x402BatchSettlementRefundPayload',
    description:
      'A cooperative refund request. The client emits the minimal shape (just `channelConfig` and `voucher`, with an optional `amount`). A mediating server enriches the payload with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent. Field presence determines which shape was sent; the facilitator dispatches accordingly.',
    examples: [
      {
        type: 'refund',
        channelConfig: {
          payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
          receiverAuthorizer: '0x1111111111111111111111111111111111111111',
          token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
          withdrawDelay: 86400,
          salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
        },
        voucher: {
          channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
          maxClaimableAmount: '5000000',
          signature:
            '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        },
        amount: '1000000',
      },
    ],
  },
)

export type X402BatchSettlementRefundPayload = Static<typeof X402BatchSettlementRefundPayloadSchema>

export const X402BatchSettlementClaimPayloadSchema = Type.Object(
  {
    type: Type.Literal('claim', {
      description:
        'The payload-type discriminator. Must be `"claim"` for a server-to-facilitator on-chain claim batch request.',
    }),
    claims: Type.Array(X402BatchSettlementClaimSchema, {
      description: 'The list of voucher claims to batch in a single on-chain `claim` call.',
    }),
    claimAuthorizerSignature: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'Optional EIP-712 signature from the receiver authorizer over the claim batch. When omitted, the facilitator auto-signs.',
      }),
    ),
  },
  {
    ref: 'x402BatchSettlementClaimPayload',
    description:
      'Server-to-facilitator request to batch on-chain claims of accumulated vouchers. `claimAuthorizerSignature` is optional; when absent the facilitator auto-signs with its receiver-authorizer key.',
    examples: [
      {
        type: 'claim',
        claims: [
          {
            voucher: {
              channel: {
                payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
                payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
                receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
                receiverAuthorizer: '0x1111111111111111111111111111111111111111',
                token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
                withdrawDelay: 86400,
                salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
              },
              maxClaimableAmount: '5000000',
            },
            signature:
              '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
            totalClaimed: '3000000',
          },
        ],
      },
    ],
  },
)

export type X402BatchSettlementClaimPayload = Static<typeof X402BatchSettlementClaimPayloadSchema>

export const X402BatchSettlementSettlePayloadSchema = Type.Object(
  {
    type: Type.Literal('settle', {
      description:
        'The payload-type discriminator. Must be `"settle"` for a server-to-facilitator request to move claimed funds to the receiver.',
    }),
    receiver: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed, checksum EVM address of the receiver to settle to.',
      examples: ['0x209693Bc6afc0C5328bA36FaF03C514EF312287C'],
    }),
    token: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed, checksum EVM address of the token to settle.',
      examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
    }),
  },
  {
    ref: 'x402BatchSettlementSettlePayload',
    description:
      'Server-to-facilitator request to transfer claimed funds for a `(receiver, token)` pair to the receiver wallet.',
    examples: [
      {
        type: 'settle',
        receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
        token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
      },
    ],
  },
)

export type X402BatchSettlementSettlePayload = Static<typeof X402BatchSettlementSettlePayloadSchema>

export const X402BatchSettlementEvmPayloadSchema = Type.Union(
  [
    Type.Intersect([
      X402BatchSettlementDepositPayloadSchema,
      Type.Object({ type: Type.Literal('deposit') }),
    ]),
    Type.Intersect([
      X402BatchSettlementVoucherPayloadSchema,
      Type.Object({ type: Type.Literal('voucher') }),
    ]),
    Type.Intersect([
      X402BatchSettlementRefundPayloadSchema,
      Type.Object({ type: Type.Literal('refund') }),
    ]),
    Type.Intersect([
      X402BatchSettlementClaimPayloadSchema,
      Type.Object({ type: Type.Literal('claim') }),
    ]),
    Type.Intersect([
      X402BatchSettlementSettlePayloadSchema,
      Type.Object({ type: Type.Literal('settle') }),
    ]),
  ],
  {
    ref: 'x402BatchSettlementEvmPayload',
    description:
      'The x402 protocol batch-settlement scheme payload for EVM networks. The `batch-settlement` scheme uses pre-funded payment channels with off-chain cumulative-ceiling vouchers, allowing servers to batch-claim accumulated value in a single on-chain transaction. The payload is a discriminated union on the `type` field with five variants:\n\n  - `deposit`: client-initiated channel funding via ERC-3009.\n  - `voucher`: client-side cumulative voucher against an already-funded channel.\n  - `refund`: cooperative refund request. The client emits a minimal shape (just channelConfig + voucher, with an optional `amount`); a mediating server enriches it with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent.\n  - `claim`: server-to-facilitator request to batch on-chain voucher claims.\n  - `settle`: server-to-facilitator request to transfer claimed funds to the receiver.\n\nFor more details, see [batch-settlement specs](https://github.com/x402-foundation/x402/tree/main/specs/schemes/batch-settlement).',
  },
)

export type X402BatchSettlementEvmPayload = Static<typeof X402BatchSettlementEvmPayloadSchema>

export const X402V2PaymentPayloadSchema = Type.Object(
  {
    x402Version: X402VersionSchema,
    payload: Type.Union(
      [
        X402ExactEvmPayloadSchema,
        X402ExactEvmPermit2PayloadSchema,
        X402ExactSolanaPayloadSchema,
        X402UptoEvmPermit2PayloadSchema,
        X402BatchSettlementEvmPayloadSchema,
      ],
      {
        description:
          'The payload of the payment depending on the x402Version, scheme, and network. Discriminated by scheme-specific fields: exact-EVM/upto-EVM payloads carry a `signature`; exact-Solana carries a `transaction`; batch-settlement carries a `type` discriminator. See `x402BatchSettlementEvmPayload` for the documented batch-settlement variants.',
        examples: [
          {
            signature:
              '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
            authorization: {
              from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              value: '1000000000000000000',
              validAfter: '1716150000',
              validBefore: '1716150000',
              nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
            },
          },
        ],
      },
    ),
    accepted: X402V2PaymentRequirementsSchema,
    resource: Type.Optional(X402ResourceInfoSchema),
    extensions: Type.Optional(
      Type.Any({
        description: 'Optional protocol extensions.',
        examples: [{ bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } }],
      }),
    ),
  },
  {
    ref: 'x402V2PaymentPayload',
    description:
      'The x402 v2 protocol payment payload. Uses CAIP-2 network identifiers. The `accepted` field carries the full payment requirements; `scheme` and `network` are not top-level fields (they are on the nested `accepted` object).',
    examples: [
      {
        x402Version: 2,
        accepted: {
          scheme: 'exact',
          network: 'eip155:84532',
          asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
          amount: '1000',
          payTo: '0x122F8Fcaf2152420445Aa424E1D8C0306935B5c9',
          maxTimeoutSeconds: 60,
          extra: { name: 'USDC', version: '2' },
        },
        payload: {
          signature:
            '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
          authorization: {
            from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            value: '1000000000000000000',
            validAfter: '1716150000',
            validBefore: '1716150000',
            nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
          },
        },
        resource: {
          url: 'https://api.example.com/premium/resource/123',
          description: 'Premium API access for data analysis.',
          mimeType: 'application/json',
        },
      },
    ],
  },
)

export type X402V2PaymentPayload = Static<typeof X402V2PaymentPayloadSchema>

export const X402V1PaymentPayloadSchema = Type.Object(
  {
    x402Version: X402VersionSchema,
    scheme: Type.Literal('exact', {
      description:
        'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
      examples: ['exact'],
    }),
    network: X402V1NetworkSchema,
    payload: Type.Union(
      [X402ExactEvmPayloadSchema, X402ExactEvmPermit2PayloadSchema, X402ExactSolanaPayloadSchema],
      {
        description:
          'The payload of the payment depending on the x402Version, scheme, and network.',
        examples: [
          {
            signature:
              '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
            authorization: {
              from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              value: '1000000000000000000',
              validAfter: '1716150000',
              validBefore: '1716150000',
              nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
            },
          },
        ],
      },
    ),
  },
  {
    ref: 'x402V1PaymentPayload',
    description:
      'The x402 v1 protocol payment payload. Uses human-readable network names and requires `scheme` and `network` alongside the inner `payload` object.',
    examples: [
      {
        x402Version: 1,
        scheme: 'exact',
        network: 'base',
        payload: {
          signature:
            '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
          authorization: {
            from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            value: '1000000000000000000',
            validAfter: '1716150000',
            validBefore: '1716150000',
            nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
          },
        },
      },
    ],
  },
)

export type X402V1PaymentPayload = Static<typeof X402V1PaymentPayloadSchema>

export const X402PaymentPayloadSchema = Type.Union(
  [X402V2PaymentPayloadSchema, X402V1PaymentPayloadSchema],
  {
    ref: 'x402PaymentPayload',
    description:
      'The x402 protocol payment payload that the client attaches to x402-paid API requests to the resource server in the PAYMENT-SIGNATURE header.\nFor EVM networks, smart account signatures can be longer than 65 bytes.',
  },
)

export type X402PaymentPayload = Static<typeof X402PaymentPayloadSchema>

export const EvmAccountSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed, checksum EVM address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    name: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all EVM accounts in the developer's CDP Project.",
        examples: ['my-account'],
      }),
    ),
    policies: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
        {
          description:
            'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
          examples: [['123e4567-e89b-12d3-a456-426614174000']],
        },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the account was created.',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the account was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      }),
    ),
  },
  { ref: 'EvmAccount' },
)

export type EvmAccount = Static<typeof EvmAccountSchema>

export const EvmEip7702DelegationOperationSchema = Type.Object(
  {
    delegationOperationId: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the delegation operation.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    status: Type.Union(
      [
        Type.Literal('UNSPECIFIED'),
        Type.Literal('PENDING'),
        Type.Literal('SUBMITTED'),
        Type.Literal('COMPLETED'),
        Type.Literal('FAILED'),
      ],
      {
        description:
          'The current status of the delegation operation.\nUNSPECIFIED means the status has not been set. PENDING means the operation has been created but not yet submitted. SUBMITTED means the operation has been submitted to the network. COMPLETED means the operation has completed successfully. FAILED means the operation has failed.',
        examples: ['COMPLETED'],
      },
    ),
    transactionHash: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{64}$',
        description:
          'The hash of the delegation transaction, if available. Present once the transaction has been submitted to the network.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    ),
    network: EvmEip7702DelegationNetworkSchema,
    delegateAddress: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          'The address the account has delegated to, if any. Only present when the account has an active delegation.',
        examples: ['0x7702cb554e6bFb442cb743A7dF23154544a7176C'],
      }),
    ),
  },
  {
    ref: 'EvmEip7702DelegationOperation',
    description: 'The status of an EIP-7702 delegation operation.',
  },
)

export type EvmEip7702DelegationOperation = Static<typeof EvmEip7702DelegationOperationSchema>

export const EvmSmartAccountSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed, checksum address of the Smart Account.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    owners: Type.Array(Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }), {
      description:
        'Today, only a single owner can be set for a Smart Account, but this is an array to allow having multiple owners in the future. The address is a 0x-prefixed, checksum address.',
      examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
    }),
    name: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Smart Accounts in the developer's CDP Project.",
        examples: ['my-smart-account'],
      }),
    ),
    policies: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
        {
          description:
            'The list of policy IDs that apply to the smart account. This will include both the project-level policy and the account-level policy, if one exists.',
          examples: [['123e4567-e89b-12d3-a456-426614174000']],
        },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the account was created.',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp at which the account was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      }),
    ),
  },
  { ref: 'EvmSmartAccount' },
)

export type EvmSmartAccount = Static<typeof EvmSmartAccountSchema>

export const SpendPermissionNetworkSchema = Type.Union(
  [
    Type.Literal('base'),
    Type.Literal('base-sepolia'),
    Type.Literal('ethereum'),
    Type.Literal('ethereum-sepolia'),
    Type.Literal('optimism'),
    Type.Literal('arbitrum'),
    Type.Literal('avalanche'),
    Type.Literal('polygon'),
  ],
  {
    ref: 'SpendPermissionNetwork',
    description: 'The network the spend permission is on.',
    examples: ['base'],
  },
)

export type SpendPermissionNetwork = Static<typeof SpendPermissionNetworkSchema>

export const CreateSpendPermissionRequestSchema = Type.Object(
  {
    network: SpendPermissionNetworkSchema,
    spender: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description:
        "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
      examples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'],
    }),
    token: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description:
        'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
      examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
    }),
    allowance: Type.String({
      description:
        'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
      examples: ['1000000000000000000'],
    }),
    period: Type.String({
      description: 'Time duration for resetting used allowance on a recurring basis (seconds).',
      examples: ['86400'],
    }),
    start: Type.String({
      description: 'The start time for this spend permission, in Unix seconds.',
      examples: ['0'],
    }),
    end: Type.String({
      description: 'The expiration time for this spend permission, in Unix seconds.',
      examples: ['281474976710655'],
    }),
    salt: Type.Optional(
      Type.String({
        description:
          'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
        examples: ['95959551014433038874972658238091428449162862973207257628575040053304171156143'],
      }),
    ),
    extraData: Type.Optional(
      Type.String({
        description: 'Arbitrary data to include in the permission.',
        examples: ['0x'],
      }),
    ),
    paymasterUrl: Type.Optional(UrlSchema),
  },
  {
    ref: 'CreateSpendPermissionRequest',
    description: 'Request parameters for creating a Spend Permission.',
  },
)

export type CreateSpendPermissionRequest = Static<typeof CreateSpendPermissionRequestSchema>

export const SpendPermissionSchema = Type.Object(
  {
    account: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'Smart account this spend permission is valid for.',
      examples: ['0xd53Ee96438383Bb1eff07958D110B81363E9Ab47'],
    }),
    spender: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: "Entity that can spend account's tokens.",
      examples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'],
    }),
    token: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'Token address (ERC-7528 native token address or ERC-20 contract).',
      examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
    }),
    allowance: Type.String({
      description:
        'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
      examples: ['1000000000000000000'],
    }),
    period: Type.String({
      description: 'Time duration for resetting used allowance on a recurring basis (seconds).',
      examples: ['86400'],
    }),
    start: Type.String({
      description: 'The start time for this spend permission, in Unix seconds.',
      examples: ['0'],
    }),
    end: Type.String({
      description: 'The expiration time for this spend permission, in Unix seconds.',
      examples: ['281474976710655'],
    }),
    salt: Type.String({
      description:
        'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
      examples: ['0'],
    }),
    extraData: Type.String({
      description: 'Arbitrary data to include in the permission.',
      examples: ['0x'],
    }),
  },
  {
    ref: 'SpendPermission',
    description: 'The core spend permission.',
    examples: [
      {
        account: '0xd53Ee96438383Bb1eff07958D110B81363E9Ab47',
        spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
        token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
        allowance: '1000000000000000000',
        period: '86400',
        start: '0',
        end: '281474976710655',
        salt: '0',
        extraData: '0x',
      },
    ],
  },
)

export type SpendPermission = Static<typeof SpendPermissionSchema>

export const SpendPermissionResponseObjectSchema = Type.Object(
  {
    permission: SpendPermissionSchema,
    permissionHash: Type.String({
      description: 'Unique hash identifier for this permission.',
      examples: ['0x62bc94756bb6221a7913beab6024171fc60d3380fdc06759bfac76e8ccb3f63d'],
    }),
    revoked: Type.Boolean({
      description: 'Whether this permission has been revoked.',
      examples: [false],
    }),
    revokedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 timestamp when the permission was revoked (if applicable).',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp when the permission was created.',
      examples: ['2025-03-25T12:00:00Z'],
    }),
    network: SpendPermissionNetworkSchema,
  },
  { ref: 'SpendPermissionResponseObject' },
)

export type SpendPermissionResponseObject = Static<typeof SpendPermissionResponseObjectSchema>

export const RevokeSpendPermissionRequestSchema = Type.Object(
  {
    network: SpendPermissionNetworkSchema,
    permissionHash: Type.String({
      description: 'The hash of the spend permission to revoke.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    paymasterUrl: Type.Optional(UrlSchema),
  },
  {
    ref: 'RevokeSpendPermissionRequest',
    description: 'Request parameters for revoking a Spend Permission.',
  },
)

export type RevokeSpendPermissionRequest = Static<typeof RevokeSpendPermissionRequestSchema>

export const CatalogVaultIdSchema = Type.String({
  ref: 'CatalogVaultId',
  pattern: '^cv_[a-f0-9-]{36}$',
  description:
    'The globally unique ID of the catalog vault, which is a UUID prefixed with the string `cv_`.',
  examples: ['cv_019ee022-3586-7473-8354-b2c32c18221a'],
})

export type CatalogVaultId = Static<typeof CatalogVaultIdSchema>

export const VaultStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('active'), Type.Literal('failed')],
  {
    ref: 'VaultStatus',
    description:
      'The lifecycle status of the vault. A vault is `pending` from creation until its deployment user operation succeeds onchain, then `active`. If the deployment user operation fails onchain, then the status is `failed`.',
    examples: ['pending'],
  },
)

export type VaultStatus = Static<typeof VaultStatusSchema>

export const ApyMetricsSchema = Type.Object(
  {
    apyBps: Type.Optional(
      Type.Integer({
        description:
          'The trailing 30-day net APY, in basis points, after fees. It includes incentive rewards as well as base yield. For example, `590` equates to 5.9%. Only present once sufficient history has been observed.',
        examples: [590],
      }),
    ),
    apyUpdatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time the APY metrics were last updated, in RFC 3339 format. Only present when `apyBps` is present.',
        examples: ['2026-09-22T00:00:00Z'],
      }),
    ),
  },
  {
    ref: 'ApyMetrics',
    description:
      'The trailing 30-day net APY of a lend resource, along with the timestamp of observation.',
  },
)

export type ApyMetrics = Static<typeof ApyMetricsSchema>

export const VaultMetricsSchema = Type.Intersect(
  [
    ApyMetricsSchema,
    Type.Object({
      tvl: Type.Optional(NonNegativeDecimalSchema),
      tvlUpdatedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time the TVL metrics were last updated, in RFC 3339 format. Only present when `tvl` is present.',
          examples: ['2026-09-22T00:00:00Z'],
        }),
      ),
    }),
  ],
  { ref: 'VaultMetrics', description: 'The current performance metrics of a vault.' },
)

export type VaultMetrics = Static<typeof VaultMetricsSchema>

export const VaultSchema = Type.Object(
  {
    vaultId: VaultIdSchema,
    address: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description:
        'The 0x-prefixed onchain address of the vault. The address is deterministic and known at creation; the vault deploys at this address once the deployment user operation is included onchain.',
      examples: ['0x15966F1582CAEFB56CDB4Fba1dC622E41F2Ad33D'],
    }),
    catalogVaultId: CatalogVaultIdSchema,
    performanceFeeBps: Type.Integer({
      minimum: 0,
      maximum: 5000,
      description:
        'Your performance fee, in basis points. CDP charges an additional fee equal to currently 10% (1000 bps) of your fee. The fee applies to base yield only and does not apply to incentive rewards. `metrics.apyBps` includes those rewards.',
      examples: [2000],
    }),
    feeRecipientAddress: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: "The 0x-prefixed address that receives the vault's performance fees.",
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: LendNetworkSchema,
    status: VaultStatusSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'The time the vault was created, in RFC 3339 format.',
      examples: ['2026-09-15T15:39:37Z'],
    }),
    underlyingAsset: AssetSchema,
    metrics: Type.Optional(VaultMetricsSchema),
  },
  { ref: 'Vault', description: 'A vault created on top of a catalog vault.' },
)

export type Vault = Static<typeof VaultSchema>

export const VaultRedeemFeesRequestSchema = Type.Object(
  {
    vaultId: VaultIdSchema,
    maxSlippageBps: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9999,
        description:
          'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
        examples: [100],
      }),
    ),
  },
  {
    ref: 'VaultRedeemFeesRequest',
    description:
      'Fields shared by vault fee redemption requests. Composed into `EoaVaultRedeemFeesRequest` and `SmartAccountVaultRedeemFeesRequest`, which add their account-specific fields on top.',
  },
)

export type VaultRedeemFeesRequest = Static<typeof VaultRedeemFeesRequestSchema>

export const EoaVaultRedeemFeesRequestSchema = Type.Intersect(
  [
    VaultRedeemFeesRequestSchema,
    Type.Object(
      {},
      {
        description:
          "A request to redeem the fee shares held by the vault's fee recipient EVM account for the vault's underlying asset (e.g. USDC). The account signs an EIP-2612 permit over its vault shares, and the share approval and redemption are executed in a single transaction.",
        examples: [{ vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', maxSlippageBps: 100 }],
      },
    ),
  ],
  { ref: 'EoaVaultRedeemFeesRequest' },
)

export type EoaVaultRedeemFeesRequest = Static<typeof EoaVaultRedeemFeesRequestSchema>

export const EoaVaultRedeemFeesResponseSchema = Type.Object(
  {
    transactionHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        'The hash of the broadcast fee redemption transaction, as a 0x-prefixed hex string.',
      examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
    }),
  },
  {
    ref: 'EoaVaultRedeemFeesResponse',
    description: 'The result of a vault fee redemption from an EVM account after broadcast.',
  },
)

export type EoaVaultRedeemFeesResponse = Static<typeof EoaVaultRedeemFeesResponseSchema>

export const SmartAccountVaultRedeemFeesRequestSchema = Type.Intersect(
  [
    VaultRedeemFeesRequestSchema,
    Type.Object(
      {
        useCdpPaymaster: Type.Optional(
          Type.Boolean({
            description:
              'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to redeem fees without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
            examples: [true],
          }),
        ),
        paymasterUrl: Type.Optional(UrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
      },
      {
        description:
          "A request to redeem the fee shares held by the vault's fee recipient EVM Smart Account for the vault's underlying asset (e.g. USDC). The share approval and redemption are batched into a single user operation.",
        examples: [
          { vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', useCdpPaymaster: true },
        ],
      },
    ),
  ],
  { ref: 'SmartAccountVaultRedeemFeesRequest' },
)

export type SmartAccountVaultRedeemFeesRequest = Static<
  typeof SmartAccountVaultRedeemFeesRequestSchema
>

export const SmartAccountVaultRedeemFeesResponseSchema = Type.Object(
  {
    userOpHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description:
        "The hash of the user operation executing the fee redemption, as a 0x-prefixed hex string. Poll `getUserOperation` for the operation's status.",
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
  },
  {
    ref: 'SmartAccountVaultRedeemFeesResponse',
    description: 'The result of a vault fee redemption from an EVM Smart Account after broadcast.',
  },
)

export type SmartAccountVaultRedeemFeesResponse = Static<
  typeof SmartAccountVaultRedeemFeesResponseSchema
>

export const DepositToVaultBaseRequestSchema = Type.Object(
  {
    vaultId: Type.Optional(VaultIdSchema),
    amount: Type.Optional(VaultDepositAmountSchema),
    receiver: Type.Optional(VaultDepositReceiverSchema),
  },
  {
    ref: 'DepositToVaultBaseRequest',
    description:
      'Fields shared by the API-key requests that deposit into a vault from an EVM account or an EVM Smart Account. Composed into `DepositToVaultWithEvmAccountRequest` and `DepositToVaultWithEvmSmartAccountRequest`.',
  },
)

export type DepositToVaultBaseRequest = Static<typeof DepositToVaultBaseRequestSchema>

export const DepositToVaultWithEvmAccountRequestSchema = Type.Intersect(
  [
    DepositToVaultBaseRequestSchema,
    Type.Object(
      { maxSlippageBps: Type.Optional(VaultDepositMaxSlippageBpsSchema) },
      {
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM account. The account signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
        examples: [{ vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', amount: '25.50' }],
      },
    ),
  ],
  { ref: 'DepositToVaultWithEvmAccountRequest' },
)

export type DepositToVaultWithEvmAccountRequest = Static<
  typeof DepositToVaultWithEvmAccountRequestSchema
>

export const DepositToVaultWithEvmSmartAccountRequestSchema = Type.Intersect(
  [
    DepositToVaultBaseRequestSchema,
    Type.Object(
      {
        useCdpPaymaster: Type.Optional(VaultDepositUseCdpPaymasterSchema),
        paymasterUrl: Type.Optional(VaultDepositPaymasterUrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
      },
      {
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM Smart Account. The token approval and deposit are batched into a single user operation.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            amount: '25.50',
            useCdpPaymaster: true,
          },
        ],
      },
    ),
  ],
  { ref: 'DepositToVaultWithEvmSmartAccountRequest' },
)

export type DepositToVaultWithEvmSmartAccountRequest = Static<
  typeof DepositToVaultWithEvmSmartAccountRequestSchema
>

export const WithdrawFromVaultBaseRequestSchema = Type.Object(
  {
    vaultId: VaultIdSchema,
    amount: Type.Optional(VaultWithdrawAmountSchema),
    withdrawAll: Type.Optional(VaultWithdrawAllSchema),
    receiver: Type.Optional(VaultWithdrawReceiverSchema),
    maxSlippageBps: Type.Optional(VaultWithdrawMaxSlippageBpsSchema),
  },
  {
    ref: 'WithdrawFromVaultBaseRequest',
    description:
      'Fields shared by the API-key requests that withdraw from a vault with an EVM account or an EVM Smart Account. Composed into `WithdrawFromVaultWithEvmAccountRequest` and `WithdrawFromVaultWithEvmSmartAccountRequest`.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
  },
)

export type WithdrawFromVaultBaseRequest = Static<typeof WithdrawFromVaultBaseRequestSchema>

export const WithdrawFromVaultWithEvmAccountRequestSchema = Type.Intersect(
  [
    WithdrawFromVaultBaseRequestSchema,
    Type.Object(
      {},
      {
        description:
          "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM account. The account signs an EIP-2612 permit over its vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.",
        examples: [{ vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', amount: '25.50' }],
      },
    ),
  ],
  { ref: 'WithdrawFromVaultWithEvmAccountRequest' },
)

export type WithdrawFromVaultWithEvmAccountRequest = Static<
  typeof WithdrawFromVaultWithEvmAccountRequestSchema
>

export const WithdrawFromVaultWithEvmSmartAccountRequestSchema = Type.Intersect(
  [
    WithdrawFromVaultBaseRequestSchema,
    Type.Object(
      {
        useCdpPaymaster: Type.Optional(VaultWithdrawUseCdpPaymasterSchema),
        paymasterUrl: Type.Optional(VaultWithdrawPaymasterUrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
      },
      {
        description:
          "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            withdrawAll: true,
            useCdpPaymaster: true,
          },
        ],
      },
    ),
  ],
  { ref: 'WithdrawFromVaultWithEvmSmartAccountRequest' },
)

export type WithdrawFromVaultWithEvmSmartAccountRequest = Static<
  typeof WithdrawFromVaultWithEvmSmartAccountRequestSchema
>

export const EvmSwapsNetworkSchema = Type.Union(
  [
    Type.Literal('base'),
    Type.Literal('ethereum'),
    Type.Literal('arbitrum'),
    Type.Literal('optimism'),
    Type.Literal('polygon'),
  ],
  {
    ref: 'EvmSwapsNetwork',
    description: 'The network on which to perform the swap.',
    examples: ['base'],
  },
)

export type EvmSwapsNetwork = Static<typeof EvmSwapsNetworkSchema>

export const ToTokenSchema = Type.String({
  ref: 'toToken',
  pattern: '^0x[a-fA-F0-9]{40}$',
  description: 'The 0x-prefixed contract address of the token to receive.',
  examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
})

export type ToToken = Static<typeof ToTokenSchema>

export const FromTokenSchema = Type.String({
  ref: 'fromToken',
  pattern: '^0x[a-fA-F0-9]{40}$',
  description: 'The 0x-prefixed contract address of the token to send.',
  examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
})

export type FromToken = Static<typeof FromTokenSchema>

export const FromAmountSchema = Type.String({
  ref: 'fromAmount',
  pattern: '^\\d+$',
  description:
    'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
  examples: ['1000000000000000000'],
})

export type FromAmount = Static<typeof FromAmountSchema>

export const TakerSchema = Type.String({
  ref: 'taker',
  pattern: '^0x[a-fA-F0-9]{40}$',
  description:
    'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
  examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
})

export type Taker = Static<typeof TakerSchema>

export const SignerAddressSchema = Type.String({
  ref: 'signerAddress',
  pattern: '^0x[a-fA-F0-9]{40}$',
  description:
    'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
  examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
})

export type SignerAddress = Static<typeof SignerAddressSchema>

export const GasPriceSchema = Type.String({
  ref: 'gasPrice',
  pattern: '^\\d+$',
  description:
    'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
  examples: ['1000000000'],
})

export type GasPrice = Static<typeof GasPriceSchema>

export const SlippageBpsSchema = Type.Optional(
  Type.Integer({
    ref: 'slippageBps',
    minimum: 0,
    maximum: 10000,
    description:
      'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
    examples: [100],
    default: 100,
  }),
)

export type SlippageBps = Static<typeof SlippageBpsSchema>

export const TokenFeeSchema = Type.Object(
  {
    amount: Type.String({
      pattern: '^\\d+$',
      description:
        'The estimated amount of the fee in atomic units of the `token`. For example, `1000000000000000` if the fee is in ETH equates to 0.001 ETH, `10000` if the fee is in USDC equates to 0.01 USDC, etc.',
      examples: ['1000000000000000000'],
    }),
    token: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description:
        'The contract address of the token that the fee is paid in. The address `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` is used for the native token of the network (e.g. ETH).',
      examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
    }),
  },
  { ref: 'TokenFee' },
)

export type TokenFee = Static<typeof TokenFeeSchema>

export const CommonSwapResponseIssuesAllowanceSchema = Type.Object(
  {
    currentAllowance: Type.String({
      pattern: '^\\d+$',
      description: 'The current allowance of the `fromToken` by the `taker`.',
      examples: ['1000000000'],
    }),
    spender: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'The 0x-prefixed address of to set the allowance on.',
      examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
    }),
  },
  {
    ref: 'CommonSwapResponseIssuesAllowance',
    examples: [
      { currentAllowance: '1000000000', spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3' },
    ],
  },
)

export type CommonSwapResponseIssuesAllowance = Static<
  typeof CommonSwapResponseIssuesAllowanceSchema
>

export const CommonSwapResponseIssuesBalanceSchema = Type.Object(
  {
    token: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'The 0x-prefixed contract address of the token.',
    }),
    currentBalance: Type.String({
      pattern: '^\\d+$',
      description: 'The current balance of the `fromToken` by the `taker`.',
      examples: ['10000000'],
    }),
    requiredBalance: Type.String({
      pattern: '^\\d+$',
      description: 'The amount of the token that the `taker` must hold.',
      examples: ['1000000000000000000'],
    }),
  },
  {
    ref: 'CommonSwapResponseIssuesBalance',
    examples: [
      {
        token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        currentBalance: '1000000000000000000',
        requiredBalance: '1000000000000000000',
      },
    ],
  },
)

export type CommonSwapResponseIssuesBalance = Static<typeof CommonSwapResponseIssuesBalanceSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CommonSwapResponseSchema = Type.Object(
  {
    blockNumber: Type.String({
      pattern: '^[1-9]\\d*$',
      description: 'The block number at which the liquidity conditions were examined.',
      examples: ['17038723'],
    }),
    toAmount: Type.String({
      pattern: '^(0|[1-9]\\d*)$',
      description:
        'The amount of the `toToken` that will be received in atomic units of the `toToken`. For example, `1000000000000000000` when receiving ETH equates to 1 ETH, `1000000` when receiving USDC equates to 1 USDC, etc.',
      examples: ['1000000000000000000'],
    }),
    toToken: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'The 0x-prefixed contract address of the token that will be received.',
      examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
    }),
    fees: Type.Object(
      {
        gasFee: Type.Union([TokenFeeSchema, Type.Null()], {
          description: 'The estimated gas fee for the swap.',
        }),
        protocolFee: Type.Union([TokenFeeSchema, Type.Null()], {
          description: 'The estimated protocol fee for the swap.',
        }),
      },
      {
        description: 'The estimated fees for the swap.',
        examples: [
          {
            gasFee: {
              amount: '1000000000000000000',
              token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
            },
            protocolFee: {
              amount: '1000000000000000000',
              token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
            },
          },
        ],
      },
    ),
    issues: Type.Object(
      {
        allowance: Type.Union([CommonSwapResponseIssuesAllowanceSchema, Type.Null()], {
          description:
            'Details of the allowances that the taker must set in order to execute the swap successfully. Null if no allowance is required.',
        }),
        balance: Type.Union([CommonSwapResponseIssuesBalanceSchema, Type.Null()], {
          description:
            'Details of the balance of the `fromToken` that the `taker` must hold. Null if the `taker` has a sufficient balance.',
        }),
        simulationIncomplete: Type.Boolean({
          description:
            'This is set to true when the transaction cannot be validated. This can happen when the taker has an insufficient balance of the `fromToken`. Note that this does not necessarily mean that the trade will revert.',
          examples: [false],
        }),
      },
      {
        description:
          'An object containing potential issues discovered during validation that could prevent the swap from being executed successfully.',
        examples: [
          {
            allowance: {
              currentAllowance: '1000000000',
              spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
            },
            balance: {
              token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
              currentBalance: '900000000000000000',
              requiredBalance: '1000000000000000000',
            },
            simulationIncomplete: false,
          },
        ],
      },
    ),
    liquidityAvailable: Type.Boolean({
      description:
        'Whether sufficient liquidity is available to settle the swap. All other fields in the response will be empty if this is false.',
      examples: [true],
    }),
    minToAmount: Type.String({
      pattern: '^(0|[1-9]\\d*)$',
      description:
        'The minimum amount of the `toToken` that must be received for the swap to succeed, in atomic units of the `toToken`.  For example, `1000000000000000000` when receiving ETH equates to 1 ETH, `1000000` when receiving USDC equates to 1 USDC, etc. This value is influenced by the `slippageBps` parameter.',
      examples: ['900000000000000000'],
    }),
    fromAmount: Type.String({
      pattern: '^(0|[1-9]\\d*)$',
      description:
        'The amount of the `fromToken` that will be sent in this swap, in atomic units of the `fromToken`. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
      examples: ['1000000000000000000'],
    }),
    fromToken: Type.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'The 0x-prefixed contract address of the token that will be sent.',
      examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
    }),
  },
  {
    ref: 'CommonSwapResponse',
    examples: [
      {
        blockNumber: '17038723',
        toAmount: '1000000000000000000',
        toToken: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
        fees: {
          gasFee: {
            amount: '1000000000000000000',
            token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
          },
          protocolFee: {
            amount: '1000000000000000000',
            token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
          },
        },
        issues: {
          allowance: {
            currentAllowance: '1000000000',
            spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
          },
          balance: {
            token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
            currentBalance: '1000000000000000000',
            requiredBalance: '1000000000000000000',
          },
          simulationIncomplete: false,
        },
        liquidityAvailable: true,
        minToAmount: '900000000000000000',
        fromAmount: '1000000000000000000',
        fromToken: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
      },
    ],
  },
)

export type CommonSwapResponse = Static<typeof CommonSwapResponseSchema>

export const GetSwapPriceResponseSchema = Type.Intersect(
  [
    CommonSwapResponseSchema,
    Type.Object({
      gas: Type.Union([Type.String({ pattern: '^\\d+$' }), Type.Null()], {
        description:
          'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
        examples: ['100000'],
      }),
      gasPrice: Type.String({
        pattern: '^\\d+$',
        description:
          'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
        examples: ['1000000000'],
      }),
    }),
  ],
  { ref: 'GetSwapPriceResponse' },
)

export type GetSwapPriceResponse = Static<typeof GetSwapPriceResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SwapUnavailableResponseSchema = Type.Object(
  {
    liquidityAvailable: Type.Boolean({
      description:
        'Whether sufficient liquidity is available to settle the swap. All other fields in the response will be empty if this is false.',
      examples: [false],
    }),
  },
  {
    ref: 'SwapUnavailableResponse',
    additionalProperties: false,
    examples: [{ liquidityAvailable: false }],
  },
)

export type SwapUnavailableResponse = Static<typeof SwapUnavailableResponseSchema>

export const GetSwapPriceResponseWrapperSchema = Type.Union(
  [GetSwapPriceResponseSchema, SwapUnavailableResponseSchema],
  {
    ref: 'GetSwapPriceResponseWrapper',
    description: 'A wrapper for the response of a swap price operation.',
  },
)

export type GetSwapPriceResponseWrapper = Static<typeof GetSwapPriceResponseWrapperSchema>

export const SwapPermit2ApprovalSchema = Type.Object(
  {
    hash: Type.String({
      pattern: '^0x[a-fA-F0-9]{64}$',
      description:
        'The hash for the approval according to [EIP-712](https://eips.ethereum.org/EIPS/eip-712). Computing the hash of the `eip712` field should match the value of this field.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    eip712: EIP712MessageSchema,
  },
  { ref: 'SwapPermit2Approval' },
)

export type SwapPermit2Approval = Static<typeof SwapPermit2ApprovalSchema>

export const CreateSwapQuoteResponseSchema = Type.Intersect(
  [
    Type.Object({
      permit2: Type.Union([SwapPermit2ApprovalSchema, Type.Null()], {
        description:
          'The approval object which contains the necessary fields to submit an approval for this transaction. Null if the `fromToken` is the native token or the transaction is a native token wrap / unwrap.',
      }),
      transaction: Type.Object(
        {
          to: Type.String({
            pattern: '^0x[a-fA-F0-9]{40}$',
            description: 'The 0x-prefixed address of the contract to call.',
            examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
          }),
          data: Type.String({
            description: 'The hex-encoded call data to send to the contract.',
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
          gas: Type.String({
            pattern: '^\\d+$',
            description:
              'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
            examples: ['100000'],
          }),
          gasPrice: Type.String({
            pattern: '^\\d+$',
            description:
              'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
            examples: ['1000000000'],
          }),
          value: Type.String({
            pattern: '^\\d+$',
            description: 'The value of the transaction in Wei.',
            examples: ['1000000000000000000'],
          }),
        },
        {
          description:
            'The details of the transaction to be signed and submitted to execute the swap.',
        },
      ),
    }),
    CommonSwapResponseSchema,
  ],
  { ref: 'CreateSwapQuoteResponse' },
)

export type CreateSwapQuoteResponse = Static<typeof CreateSwapQuoteResponseSchema>

export const CreateSwapQuoteResponseWrapperSchema = Type.Union(
  [CreateSwapQuoteResponseSchema, SwapUnavailableResponseSchema],
  {
    ref: 'CreateSwapQuoteResponseWrapper',
    description: 'A wrapper for the response of a swap quote operation.',
  },
)

export type CreateSwapQuoteResponseWrapper = Static<typeof CreateSwapQuoteResponseWrapperSchema>

export const ListEvmTokenBalancesNetworkSchema = Type.Union(
  [
    Type.Literal('base'),
    Type.Literal('base-sepolia'),
    Type.Literal('ethereum'),
    Type.Literal('arbitrum'),
    Type.Literal('polygon'),
    Type.Literal('optimism'),
  ],
  {
    ref: 'ListEvmTokenBalancesNetwork',
    description: 'The name of the supported EVM networks in human-readable format.',
    examples: ['base'],
  },
)

export type ListEvmTokenBalancesNetwork = Static<typeof ListEvmTokenBalancesNetworkSchema>

export const TokenAmountSchema = Type.Object(
  {
    amount: Type.String({
      pattern: '^[0-9]+$',
      description:
        'The amount is denominated in the smallest indivisible unit of the token. For ETH, the smallest indivisible unit is Wei (10^-18 ETH). For ERC-20s, the smallest unit is the unit returned from `function totalSupply() public view returns (uint256)`.',
      examples: ['1250000000000000000'],
    }),
    decimals: Type.Integer({
      description:
        "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- In the case of the native gas token, `decimals` is defined via convention. As an example, for ETH of Ethereum mainnet, the standard denomination is 10^-18 the smallest denomination (Wei). As such, for ETH on Ethereum mainnet, `decimals` is 18. - In the case of ERC-20 tokens, `decimals` is defined via configuration. `decimals` will be the number returned by `function decimals() public view returns (uint8)` on the underlying token contract.\nNot all tokens have a `decimals` field, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#decimals). This field will be left empty if the underlying token contract doesn't implement `decimals`.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.",
      examples: [18],
    }),
  },
  {
    ref: 'TokenAmount',
    description: 'Amount of a given token.',
    examples: [{ amount: '125000000000000000000', decimals: 18 }],
  },
)

export type TokenAmount = Static<typeof TokenAmountSchema>

export const TokenSchema = Type.Object(
  {
    network: ListEvmTokenBalancesNetworkSchema,
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of this token (ex: SOL, ETH, USDC).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor native gas tokens, this symbol is defined via convention. As an example, for ETH on Ethereum mainnet, the symbol is "ETH". For ERC-20 tokens, this symbol is defined via configuration. `symbol` will be the string returned by `function symbol() public view returns (string)` on the underlying token contract.\nNot all tokens have a symbol, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#symbol). This field will only be populated when the token\'s underlying ERC-20 contract has a `symbol()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
        examples: ['ETH'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this token (ex: "Solana", "Ether", "USD Coin").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor native gas tokens, this name is defined via convention. As an example, for ETH on Ethereum mainnet, the name is "Ether". For ERC-20 tokens, this name is defined via configuration. `name` will be the string returned by `function name() public view returns (string)` on the underlying token contract.\nNot all tokens have a name, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#name). This field will only be populated when the token\'s underlying ERC-20 contract has a `name()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
        examples: ['Ether'],
      }),
    ),
    contractAddress: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        'The contract address of the token.\nFor Ether, the contract address is `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` per [EIP-7528](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-7528.md). For ERC-20 tokens, this is the contract address where the token is deployed.',
      examples: ['0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
    }),
  },
  {
    ref: 'Token',
    description:
      'General information about a token. Includes the type, the network, and other identifying information.',
    examples: [
      {
        network: 'base',
        symbol: 'ETH',
        name: 'Ether',
        contractAddress: '0x1234567890123456789012345678901234567890',
      },
    ],
  },
)

export type Token = Static<typeof TokenSchema>

export const TokenBalanceSchema = Type.Object(
  { amount: TokenAmountSchema, token: TokenSchema },
  { ref: 'TokenBalance' },
)

export type TokenBalance = Static<typeof TokenBalanceSchema>

export const PolicyGroupTypeSchema = Type.Optional(
  Type.Union([Type.Literal('project'), Type.Literal('entity')], {
    ref: 'PolicyGroupType',
    description:
      "Whether policy operations use the entity ID or the project ID from the caller's credential.",
    default: 'project',
  }),
)

export type PolicyGroupType = Static<typeof PolicyGroupTypeSchema>

export const EthValueCriterionSchema = Type.Object(
  {
    type: Type.Literal('ethValue', {
      description: 'The type of criterion to use. This should be `ethValue`.',
      examples: ['ethValue'],
    }),
    ethValue: Type.String({
      pattern: '^[0-9]+$',
      maxLength: 78,
      description:
        "The amount of ETH, in wei, that the transaction's `value` field should be compared to.",
      examples: ['1000000000000000000'],
    }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          "The operator to use for the comparison. The transaction's `value` field will be on the left-hand side of the operator, and the `ethValue` field will be on the right-hand side.",
        examples: ['<='],
      },
    ),
  },
  {
    ref: 'EthValueCriterion',
    description: 'A schema for specifying a criterion for the `value` field of an EVM transaction.',
  },
)

export type EthValueCriterion = Static<typeof EthValueCriterionSchema>

export const EvmAddressCriterionSchema = Type.Object(
  {
    type: Type.Literal('evmAddress', {
      description: 'The type of criterion to use. This should be `evmAddress`.',
      examples: ['evmAddress'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          "The 0x-prefixed EVM address that the transaction's `to` field should be compared to.",
      }),
      {
        description:
          "A list of 0x-prefixed EVM addresses that the transaction's `to` field should be compared to. There is a limit of 300 addresses per criterion.",
        examples: [
          [
            '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            '0x1234567890123456789012345678901234567890',
          ],
        ],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. The transaction's `to` field will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'EvmAddressCriterion',
    description: 'A schema for specifying a criterion for the `to` field of an EVM transaction.',
  },
)

export type EvmAddressCriterion = Static<typeof EvmAddressCriterionSchema>

export const KnownAbiTypeSchema = Type.Union(
  [Type.Literal('erc20'), Type.Literal('erc721'), Type.Literal('erc1155')],
  {
    ref: 'KnownAbiType',
    description:
      'A reference to an established EIP standard. When referencing a `KnownAbiType` within a policy rule configuring an `EvmDataCriterion`, criteria will only decode function data officially documented in the standard. For more information on supported token standards, see the links below.\n  - [erc20 - Token Standard](https://eips.ethereum.org/EIPS/eip-20).\n  - [erc721 - Non-Fungible Token Standard](https://eips.ethereum.org/EIPS/eip-721).\n  - [erc1155 - Multi Token Standard](https://eips.ethereum.org/EIPS/eip-1155).',
  },
)

export type KnownAbiType = Static<typeof KnownAbiTypeSchema>

export const AbiParameterSchema = Type.Cyclic(
  {
    AbiParameterSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the parameter.', examples: ['tokenId'] }),
        ),
        type: Type.String({
          description: 'The canonical type of the parameter.',
          examples: ['uint256'],
        }),
        internalType: Type.Optional(
          Type.String({
            description: 'The internal Solidity type used by the compiler.',
            examples: ['uint256'],
          }),
        ),
        components: Type.Optional(
          Type.Array(Type.Ref('AbiParameterSchema'), {
            description: 'Used for tuple types.',
            examples: [[{ name: 'x', type: 'uint256' }]],
          }),
        ),
      },
      {
        description: 'Parameter definition for ABI functions, errors, and constructors.',
        examples: [{ name: 'tokenId', type: 'uint256', internalType: 'uint256' }],
      },
    ),
  },
  'AbiParameterSchema',
  { ref: 'AbiParameter' },
)

export type AbiParameter = Static<typeof AbiParameterSchema>

export const AbiStateMutabilitySchema = Type.Union(
  [Type.Literal('pure'), Type.Literal('view'), Type.Literal('nonpayable'), Type.Literal('payable')],
  {
    ref: 'AbiStateMutability',
    description: 'State mutability of a function in Solidity.',
    examples: ['view'],
  },
)

export type AbiStateMutability = Static<typeof AbiStateMutabilitySchema>

export const AbiFunctionSchema = Type.Object(
  {
    type: Type.Literal('function', {
      description: 'The type of the ABI item, must be `function`.',
      examples: ['function'],
    }),
    name: Type.String({ description: 'The name of the ABI function.', examples: ['approve'] }),
    inputs: Type.Array(AbiParameterSchema, {
      description: 'The list of ABI parameters used for this function.',
      examples: [[{ name: 'spender', type: 'address', internalType: 'address' }]],
    }),
    outputs: Type.Array(AbiParameterSchema, {
      description: 'The values returned by this function.',
      examples: [{ name: '', type: 'bool', internalType: 'bool' }],
    }),
    constant: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use pure or view from stateMutability instead.',
        examples: [false],
      }),
    ),
    payable: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use payable or nonpayable from `stateMutability` instead.',
        examples: [false],
      }),
    ),
    stateMutability: AbiStateMutabilitySchema,
    gas: Type.Optional(
      Type.Integer({
        description: 'Deprecated. Vyper used to provide gas estimates.',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'AbiFunction',
    description: 'ABI function type for contract functions.',
    examples: [
      {
        type: 'function',
        name: 'balanceOf',
        inputs: [{ name: 'owner', type: 'address', internalType: 'address' }],
        outputs: [{ name: null, type: 'uint256', internalType: 'uint256' }],
        stateMutability: 'view',
      },
    ],
  },
)

export type AbiFunction = Static<typeof AbiFunctionSchema>

export const AbiInputSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('constructor'),
        Type.Literal('error'),
        Type.Literal('event'),
        Type.Literal('fallback'),
        Type.Literal('receive'),
      ],
      { description: 'The type of the ABI item.', examples: ['constructor'] },
    ),
    additionalProperties: Type.Optional(
      Type.Any({
        description:
          'For additional information on the ABI JSON specification, see [the Solidity documentation](https://docs.soliditylang.org/en/latest/abi-spec.html#json).',
        examples: [
          {
            type: 'error',
            name: 'ERC20InvalidSpender',
            inputs: [{ name: 'spender', type: 'address', internalType: 'address' }],
          },
        ],
      }),
    ),
  },
  {
    ref: 'AbiInput',
    description: 'Generic ABI item type encapsulating all other types besides `function`.',
  },
)

export type AbiInput = Static<typeof AbiInputSchema>

export const AbiSchema = Type.Array(Type.Union([AbiFunctionSchema, AbiInputSchema]), {
  ref: 'Abi',
  description: "Contract ABI Specification following Solidity's external JSON interface format.",
  examples: [
    [
      {
        type: 'function',
        name: 'approve',
        inputs: [
          { name: 'spender', type: 'address', internalType: 'address' },
          { name: 'amount', type: 'uint256', internalType: 'uint256' },
        ],
        outputs: [{ name: null, type: 'bool', internalType: 'bool' }],
        stateMutability: 'nonpayable',
      },
      {
        type: 'event',
        name: 'Transfer',
        inputs: [{ name: 'from', type: 'address', indexed: true, internalType: 'address' }],
        anonymous: false,
      },
      {
        type: 'error',
        name: 'ERC20InvalidSpender',
        inputs: [{ name: 'spender', type: 'address', internalType: 'address' }],
      },
    ],
  ],
})

export type Abi = Static<typeof AbiSchema>

export const EvmDataParameterConditionSchema = Type.Object(
  {
    name: Type.String({
      description:
        "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
      examples: ['to'],
    }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
        examples: ['=='],
      },
    ),
    value: Type.String({
      description:
        'A single value to compare the value resolved at `name` to. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
      examples: ['100000'],
    }),
  },
  { ref: 'EvmDataParameterCondition' },
)

export type EvmDataParameterCondition = Static<typeof EvmDataParameterConditionSchema>

export const EvmDataParameterConditionListSchema = Type.Object(
  {
    name: Type.String({
      description:
        "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
      examples: ['to'],
    }),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `values` field will be on the right-hand side.',
      examples: ['in'],
    }),
    values: Type.Array(
      Type.String({
        description:
          'A single potential value to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
      {
        description:
          'Values to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
        examples: [['0x742d35Cc6634C0532925a3b844Bc454e4438f44e']],
      },
    ),
  },
  { ref: 'EvmDataParameterConditionList' },
)

export type EvmDataParameterConditionList = Static<typeof EvmDataParameterConditionListSchema>

export const EvmDataConditionSchema = Type.Object(
  {
    function: Type.String({
      description: 'The name of a smart contract function being called.',
      examples: ['transfer'],
    }),
    params: Type.Optional(
      Type.Array(
        Type.Union([EvmDataParameterConditionSchema, EvmDataParameterConditionListSchema], {
          description:
            "A list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
        }),
        {
          description:
            "An optional list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
          examples: [
            [
              { name: 'value', operator: '<=', value: '10000' },
              {
                name: 'to',
                operator: 'in',
                values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
              },
            ],
          ],
        },
      ),
    ),
  },
  {
    ref: 'EvmDataCondition',
    description:
      "A single condition to apply against the function and encoded arguments in the transaction's `data` field. Each `parameter` configuration must be successfully evaluated against the corresponding function argument in order for a policy to be accepted.",
    examples: [
      {
        function: 'transfer',
        params: [
          { name: 'value', operator: '<=', value: '10000' },
          { name: 'to', operator: 'in', values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] },
        ],
      },
    ],
  },
)

export type EvmDataCondition = Static<typeof EvmDataConditionSchema>

export const EvmDataCriterionSchema = Type.Object(
  {
    type: Type.Literal('evmData', {
      description: 'The type of criterion to use. This should be `evmData`.',
      examples: ['evmData'],
    }),
    abi: Type.Union([KnownAbiTypeSchema, AbiSchema], {
      description:
        'The ABI of the smart contract being called. This can be a partial structure with only specific functions.',
      examples: ['erc20'],
    }),
    conditions: Type.Array(EvmDataConditionSchema, {
      description:
        "A list of conditions to apply against the function and encoded arguments in the transaction's `data` field. Each condition must be met in order for this policy to be accepted or rejected.",
      examples: [
        [
          { function: 'approve' },
          {
            function: 'transfer',
            params: [
              { name: 'value', operator: '<=', value: '10000' },
              {
                name: 'to',
                operator: 'in',
                values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
              },
            ],
          },
        ],
      ],
    }),
  },
  {
    ref: 'EvmDataCriterion',
    description: 'A schema for specifying a criterion for the `data` field of an EVM transaction.',
  },
)

export type EvmDataCriterion = Static<typeof EvmDataCriterionSchema>

export const NetUSDChangeCriterionSchema = Type.Object(
  {
    type: Type.Literal('netUSDChange', {
      description: 'The type of criterion to use. This should be `netUSDChange`.',
      examples: ['netUSDChange'],
    }),
    changeCents: Type.Integer({
      description:
        "The amount of USD, in cents, that the total value of a transaction's asset transfer should be compared to.",
      examples: [10000],
    }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          "The operator to use for the comparison. The total value of a transaction's asset transfer will be on the left-hand side of the operator, and the `changeCents` field will be on the right-hand side.",
        examples: ['<='],
      },
    ),
  },
  {
    ref: 'NetUSDChangeCriterion',
    description:
      'A schema for specifying a criterion for the USD denominated asset transfer or exposure for a transaction. This includes native transfers, as well as token transfers.',
  },
)

export type NetUSDChangeCriterion = Static<typeof NetUSDChangeCriterionSchema>

export const SignEvmTransactionCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'SignEvmTransactionCriteria',
    description: 'A schema for specifying criteria for the SignEvmTransaction operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SignEvmTransactionCriteria = Static<typeof SignEvmTransactionCriteriaSchema>

export const SignEvmTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEvmTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEvmTransaction'],
    }),
    criteria: SignEvmTransactionCriteriaSchema,
  },
  { ref: 'SignEvmTransactionRule' },
)

export type SignEvmTransactionRule = Static<typeof SignEvmTransactionRuleSchema>

export const EvmNetworkCriterionSchema = Type.Object(
  {
    type: Type.Literal('evmNetwork', {
      description: 'The type of criterion to use. This should be `evmNetwork`.',
      examples: ['evmNetwork'],
    }),
    networks: Type.Array(
      Type.Union(
        [
          Type.Literal('base-sepolia'),
          Type.Literal('base'),
          Type.Literal('ethereum'),
          Type.Literal('ethereum-sepolia'),
          Type.Literal('avalanche'),
          Type.Literal('polygon'),
          Type.Literal('optimism'),
          Type.Literal('arbitrum'),
          Type.Literal('arbitrum-sepolia'),
          Type.Literal('zora'),
          Type.Literal('bnb'),
          Type.Literal('world'),
          Type.Literal('world-sepolia'),
        ],
        { description: 'The network the transaction is for.', examples: ['base-sepolia'] },
      ),
      {
        description:
          "A list of EVM network identifiers that the transaction's intended `network` should be compared to.",
        examples: [['base', 'ethereum']],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. The transaction's intended `network` will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'EvmNetworkCriterion',
    description:
      'A schema for specifying a criterion for the intended `network` of an EVM transaction.',
  },
)

export type EvmNetworkCriterion = Static<typeof EvmNetworkCriterionSchema>

export const SendEvmTransactionCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'SendEvmTransactionCriteria',
    description: 'A schema for specifying criteria for the SignEvmTransaction operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SendEvmTransactionCriteria = Static<typeof SendEvmTransactionCriteriaSchema>

export const SendEvmTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendEvmTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendEvmTransaction'],
    }),
    criteria: SendEvmTransactionCriteriaSchema,
  },
  { ref: 'SendEvmTransactionRule' },
)

export type SendEvmTransactionRule = Static<typeof SendEvmTransactionRuleSchema>

export const EvmMessageCriterionSchema = Type.Object(
  {
    type: Type.Literal('evmMessage', {
      description: 'The type of criterion to use. This should be `evmMessage`.',
      examples: ['evmMessage'],
    }),
    match: Type.String({
      description:
        'A regular expression the message is matched against. Accepts valid regular expression syntax described by [RE2](https://github.com/google/re2/wiki/Syntax).',
      examples: ['^hello ([a-z]+)$'],
    }),
  },
  {
    ref: 'EvmMessageCriterion',
    description: 'A schema for specifying a criterion for the message being signed.',
  },
)

export type EvmMessageCriterion = Static<typeof EvmMessageCriterionSchema>

export const SignEvmMessageCriteriaSchema = Type.Array(Type.Union([EvmMessageCriterionSchema]), {
  ref: 'SignEvmMessageCriteria',
  description: 'A schema for specifying the rejection criteria for the SignEvmMessage operation.',
  examples: [[{ type: 'evmMessage', match: '^hello ([a-z]+)$' }]],
})

export type SignEvmMessageCriteria = Static<typeof SignEvmMessageCriteriaSchema>

export const SignEvmMessageRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEvmMessage', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEvmMessage'],
    }),
    criteria: SignEvmMessageCriteriaSchema,
  },
  { ref: 'SignEvmMessageRule' },
)

export type SignEvmMessageRule = Static<typeof SignEvmMessageRuleSchema>

export const EvmTypedAddressConditionSchema = Type.Object(
  {
    addresses: Type.Array(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          "The 0x-prefixed EVM address that the value located at the message's path should be compared to.",
      }),
      {
        description:
          "A list of 0x-prefixed EVM addresses that the value located at the message's path should be compared to. There is a limit of 300 addresses per criterion.",
        examples: [
          [
            '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            '0x1234567890123456789012345678901234567890',
          ],
        ],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      examples: ['in'],
    }),
    path: Type.String({
      description:
        'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
      examples: ['targets[0].address'],
    }),
  },
  {
    ref: 'EvmTypedAddressCondition',
    description:
      "A schema for specifying criterion for an address field of an EVM typed message. The address can be deeply nested within the typed data's message.",
  },
)

export type EvmTypedAddressCondition = Static<typeof EvmTypedAddressConditionSchema>

export const EvmTypedNumericalConditionSchema = Type.Object(
  {
    value: Type.String({
      pattern: '^[0-9]+$',
      description: "The amount that the value located at the message's path should be compared to.",
      examples: ['1000000000000000000'],
    }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.",
        examples: ['<='],
      },
    ),
    path: Type.String({
      description:
        'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
      examples: ['targets[0].amount'],
    }),
  },
  {
    ref: 'EvmTypedNumericalCondition',
    description:
      "A schema for specifying criterion for a numerical field of an EVM typed message. The value can be deeply nested within the typed data's message.",
  },
)

export type EvmTypedNumericalCondition = Static<typeof EvmTypedNumericalConditionSchema>

export const EvmTypedStringConditionSchema = Type.Object(
  {
    match: Type.String({
      description: 'A regular expression the field is matched against.',
      examples: ['^hello ([a-z]+)$'],
    }),
    path: Type.String({
      description:
        'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
      examples: ['targets[0].message'],
    }),
  },
  {
    ref: 'EvmTypedStringCondition',
    description:
      "A schema for specifying criterion for a string field of an EVM typed message. The value can be deeply nested within the typed data's message.",
  },
)

export type EvmTypedStringCondition = Static<typeof EvmTypedStringConditionSchema>

export const SignEvmTypedDataFieldCriterionSchema = Type.Object(
  {
    type: Type.Literal('evmTypedDataField', {
      description: 'The type of criterion to use. This should be `evmTypedDataField`.',
      examples: ['evmTypedDataField'],
    }),
    types: Type.Object(
      {
        types: Type.Record(
          Type.String(),
          Type.Array(
            Type.Object({
              name: Type.Optional(
                Type.String({ description: 'The name of a key within an EIP-712 data structure.' }),
              ),
              type: Type.Optional(
                Type.String({
                  description: 'The Solidity type of a value within an EIP-712 data structure.',
                }),
              ),
            }),
            { description: 'Object containing names and types for fields within structured data.' },
          ),
          { description: 'EIP-712 compliant map of model names to model definitions.' },
        ),
        primaryType: Type.String({
          description:
            'The name of the root EIP-712 type. This value must be included in the `types` object.',
        }),
      },
      {
        description:
          'An object containing EIP-712 type definitions, as well as a primary type for the root message object.',
        examples: [
          {
            primaryType: 'Mail',
            types: {
              Person: [
                { name: 'name', type: 'string' },
                { name: 'wallet', type: 'address' },
                { name: 'score', type: 'uint256' },
              ],
              Mail: [
                { name: 'from', type: 'Person' },
                { name: 'to', type: 'Person' },
                { name: 'contents', type: 'string' },
              ],
            },
          },
        ],
      },
    ),
    conditions: Type.Array(
      Type.Union([
        EvmTypedAddressConditionSchema,
        EvmTypedNumericalConditionSchema,
        EvmTypedStringConditionSchema,
      ]),
      {
        description:
          'A list of conditions to check against the data being signed. Each condition must be met for the rule to take effect.',
        examples: [
          [
            {
              addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
              operator: 'in',
              path: 'to.wallet',
            },
            { value: '50', operator: '>=', path: 'to.score' },
            { match: '^hello ([a-z]+)$', path: 'contents' },
          ],
        ],
      },
    ),
  },
  { ref: 'SignEvmTypedDataFieldCriterion' },
)

export type SignEvmTypedDataFieldCriterion = Static<typeof SignEvmTypedDataFieldCriterionSchema>

export const SignEvmTypedDataVerifyingContractCriterionSchema = Type.Object(
  {
    type: Type.Literal('evmTypedDataVerifyingContract', {
      description: 'The type of criterion to use. This should be `evmTypedDataVerifyingContract`.',
      examples: ['evmTypedDataVerifyingContract'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          "The 0x-prefixed EVM address that the domain's verifying contract should be compared to.",
      }),
      {
        description:
          "A list of 0x-prefixed EVM addresses that the domain's verifying contract should be compared to. There is a limit of 300 addresses per criterion.",
        examples: [
          [
            '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            '0x1234567890123456789012345678901234567890',
          ],
        ],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. The domain's verifying contract will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'SignEvmTypedDataVerifyingContractCriterion',
    description: "A schema for specifying criterion for a domain's verifying contract.",
  },
)

export type SignEvmTypedDataVerifyingContractCriterion = Static<
  typeof SignEvmTypedDataVerifyingContractCriterionSchema
>

export const SignEvmTypedDataCriteriaSchema = Type.Array(
  Type.Union([
    SignEvmTypedDataFieldCriterionSchema,
    SignEvmTypedDataVerifyingContractCriterionSchema,
  ]),
  {
    ref: 'SignEvmTypedDataCriteria',
    description: 'A schema for specifying criteria for the SignEvmTypedData operation.',
    examples: [
      [
        {
          type: 'evmTypedDataField',
          types: {
            types: {
              Person: [
                { name: 'name', type: 'string' },
                { name: 'wallet', type: 'address' },
                { name: 'score', type: 'uint256' },
              ],
              Mail: [
                { name: 'from', type: 'Person' },
                { name: 'to', type: 'Person' },
                { name: 'contents', type: 'string' },
              ],
            },
            primaryType: 'Mail',
          },
          conditions: [
            {
              addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
              operator: 'in',
              path: 'to.wallet',
            },
            { value: '50', operator: '>=', path: 'to.score' },
            { match: '^hello ([a-z]+)$', path: 'contents' },
          ],
        },
        {
          type: 'evmTypedDataVerifyingContract',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SignEvmTypedDataCriteria = Static<typeof SignEvmTypedDataCriteriaSchema>

export const SignEvmTypedDataRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEvmTypedData', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEvmTypedData'],
    }),
    criteria: SignEvmTypedDataCriteriaSchema,
  },
  { ref: 'SignEvmTypedDataRule' },
)

export type SignEvmTypedDataRule = Static<typeof SignEvmTypedDataRuleSchema>

export const SolAddressCriterionSchema = Type.Object(
  {
    type: Type.Literal('solAddress', {
      description: 'The type of criterion to use. This should be `solAddress`.',
      examples: ['solAddress'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana address that is compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      }),
      {
        description:
          "The Solana addresses that are compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. Each of the native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'SolAddressCriterion',
    description:
      "The criterion for the recipient addresses of a Solana transaction's native transfer instruction.",
  },
)

export type SolAddressCriterion = Static<typeof SolAddressCriterionSchema>

export const SolValueCriterionSchema = Type.Object(
  {
    type: Type.Literal('solValue', {
      description: 'The type of criterion to use. This should be `solValue`.',
      examples: ['solValue'],
    }),
    solValue: Type.String({
      description:
        "The amount of SOL in lamports that the transaction instruction's `value` field should be compared to.",
      examples: ['1000000000000000000'],
    }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `solValue` field will be on the right-hand side.",
        examples: ['<='],
      },
    ),
  },
  {
    ref: 'SolValueCriterion',
    description:
      'The criterion for the SOL value in lamports of a native transfer instruction in a Solana transaction.',
  },
)

export type SolValueCriterion = Static<typeof SolValueCriterionSchema>

export const SplAddressCriterionSchema = Type.Object(
  {
    type: Type.Literal('splAddress', {
      description: 'The type of criterion to use. This should be `splAddress`.',
      examples: ['splAddress'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana address that is compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      }),
      {
        description:
          "The Solana addresses that are compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. Each of the SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'SplAddressCriterion',
    description:
      "The criterion for the recipient addresses of a Solana transaction's SPL token transfer instructions.",
  },
)

export type SplAddressCriterion = Static<typeof SplAddressCriterionSchema>

export const SplValueCriterionSchema = Type.Object(
  {
    type: Type.Literal('splValue', {
      description: 'The type of criterion to use. This should be `splValue`.',
      examples: ['splValue'],
    }),
    splValue: Type.String({
      description:
        "The amount of the SPL token that the transaction instruction's `value` field should be compared to.",
      examples: ['1000000000000000000'],
    }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `splValue` field will be on the right-hand side.",
        examples: ['<='],
      },
    ),
  },
  {
    ref: 'SplValueCriterion',
    description:
      'The criterion for the SPL token value of a SPL token transfer instruction in a Solana transaction.',
  },
)

export type SplValueCriterion = Static<typeof SplValueCriterionSchema>

export const MintAddressCriterionSchema = Type.Object(
  {
    type: Type.Literal('mintAddress', {
      description: 'The type of criterion to use. This should be `mintAddress`.',
      examples: ['mintAddress'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana address that is compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      }),
      {
        description:
          "The Solana addresses that are compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. Each of the token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'MintAddressCriterion',
    description:
      "The criterion for the token mint addresses of a Solana transaction's SPL token transfer instructions.",
  },
)

export type MintAddressCriterion = Static<typeof MintAddressCriterionSchema>

export const KnownIdlTypeSchema = Type.Union(
  [
    Type.Literal('SystemProgram'),
    Type.Literal('TokenProgram'),
    Type.Literal('AssociatedTokenProgram'),
  ],
  {
    ref: 'KnownIdlType',
    description:
      'A reference to an established Solana program. When referencing a `KnownIdlType` within a policy rule configuring an `SolDataCriterion`, criteria will decode instruction data as documented in the programs. For more information on supported programs, see the links below.\n  - [SystemProgram](https://docs.rs/solana-program/latest/solana_program/system_instruction/enum.SystemInstruction.html).\n  - [TokenProgram](https://docs.rs/spl-token/latest/spl_token/instruction/enum.TokenInstruction.html).\n  - [AssociatedTokenProgram](https://docs.rs/spl-associated-token-account/latest/spl_associated_token_account/instruction/index.html).',
  },
)

export type KnownIdlType = Static<typeof KnownIdlTypeSchema>

export const IdlSchema = Type.Object(
  {
    address: Type.String({
      description: 'The program address.',
      examples: ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
    }),
    instructions: Type.Array(
      Type.Object({
        name: Type.String({ description: 'The instruction name.', examples: ['transfer_checked'] }),
        discriminator: Type.Array(Type.Integer({ minimum: 0, maximum: 255 }), {
          minItems: 8,
          maxItems: 8,
          description: 'Array of 8 numbers representing the instruction discriminator.',
          examples: [[119, 250, 202, 24, 253, 135, 244, 121]],
        }),
        args: Type.Array(
          Type.Object({
            name: Type.String({ description: 'The argument name.', examples: ['amount'] }),
            type: Type.String({ description: 'The argument type.', examples: ['u64'] }),
          }),
          { description: 'List of instruction arguments.' },
        ),
        accounts: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.String({ description: 'The account name.', examples: ['mint'] }),
              writable: Type.Optional(
                Type.Boolean({ description: 'Whether the account is writable.', examples: [true] }),
              ),
              signer: Type.Optional(
                Type.Boolean({
                  description: 'Whether the account must be a signer.',
                  examples: [false],
                }),
              ),
            }),
            { description: 'Optional list of accounts required by the instruction.' },
          ),
        ),
      }),
      {
        description: 'List of program instructions.',
        examples: [
          [
            {
              name: 'transfer_checked',
              discriminator: [119, 250, 202, 24, 253, 135, 244, 121],
              accounts: [{ name: 'mint', writable: true }, { name: 'rent' }],
              args: [
                { name: 'amount', type: 'u64' },
                { name: 'decimals', type: 'u8' },
              ],
            },
          ],
        ],
      },
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The program name.', examples: ['system_program'] }),
          ),
          version: Type.Optional(
            Type.String({ description: 'The program version.', examples: ['0.1.0'] }),
          ),
          spec: Type.Optional(
            Type.String({ description: 'The IDL specification version.', examples: ['0.1.0'] }),
          ),
        },
        {
          description: 'Optional metadata about the IDL.',
          examples: [{ name: 'system_program', version: '0.1.0', spec: '0.1.0' }],
        },
      ),
    ),
    types: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Optional type definitions for custom data structures used in the program.',
        examples: [
          [
            {
              name: 'MyStruct',
              type: 'struct',
              fields: [
                { name: 'id', type: 'u64' },
                { name: 'owner', type: 'pubkey' },
              ],
            },
          ],
        ],
      }),
    ),
  },
  { ref: 'Idl', description: "IDL Specification following Anchor's IDL format v0.30+." },
)

export type Idl = Static<typeof IdlSchema>

export const SolDataParameterConditionSchema = Type.Object(
  {
    name: Type.String({ description: 'The parameter name.', examples: ['amount'] }),
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
        examples: ['=='],
      },
    ),
    value: Type.String({ description: 'The value to compare against.', examples: ['1000000'] }),
  },
  {
    ref: 'SolDataParameterCondition',
    description:
      "A single parameter condition to apply against a specific instruction's parameters.",
  },
)

export type SolDataParameterCondition = Static<typeof SolDataParameterConditionSchema>

export const SolDataParameterConditionListSchema = Type.Object(
  {
    name: Type.String({ description: 'The parameter name.', examples: ['amount'] }),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
      examples: ['in'],
    }),
    values: Type.Array(
      Type.String({
        description: 'A single potential value to compare against the resolved `name` value.',
        examples: ['1000000'],
      }),
      {
        description: 'The values to compare against.',
        examples: [['1000000', 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT', '6']],
      },
    ),
  },
  {
    ref: 'SolDataParameterConditionList',
    description:
      "A single parameter condition to apply against a specific instruction's parameters.",
  },
)

export type SolDataParameterConditionList = Static<typeof SolDataParameterConditionListSchema>

export const SolDataConditionSchema = Type.Object(
  {
    instruction: Type.String({
      description: 'The instruction name.',
      examples: ['transfer_checked'],
    }),
    params: Type.Optional(
      Type.Array(
        Type.Union([SolDataParameterConditionSchema, SolDataParameterConditionListSchema], {
          description:
            "A list of parameter conditions to apply against a specific instruction's data.",
        }),
        {
          description: 'Parameter conditions for the instruction.',
          examples: [
            [
              { name: 'amount', operator: '<=', value: '1000000' },
              { name: 'decimals', operator: '==', value: '6' },
              {
                name: 'owner',
                operator: 'in',
                values: [
                  'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
                  'So11111111111111111111111111111111111111112',
                ],
              },
            ],
          ],
        },
      ),
    ),
  },
  {
    ref: 'SolDataCondition',
    description:
      'A single condition to apply against a specific instruction type and its parameters.',
  },
)

export type SolDataCondition = Static<typeof SolDataConditionSchema>

export const SolDataCriterionSchema = Type.Object(
  {
    type: Type.Literal('solData', {
      description: 'The type of criterion to use. This should be `solData`.',
      examples: ['solData'],
    }),
    idls: Type.Array(Type.Union([KnownIdlTypeSchema, IdlSchema]), {
      description:
        'List of IDL specifications. Can contain known program names (strings) or custom IDL objects.',
      examples: [
        [
          'SystemProgram',
          'TokenProgram',
          {
            address: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
            instructions: [
              {
                name: 'transfer_checked',
                discriminator: [119, 250, 202, 24, 253, 135, 244, 121],
                args: [
                  { name: 'amount', type: 'u64' },
                  { name: 'decimals', type: 'u8' },
                ],
              },
            ],
          },
        ],
      ],
    }),
    conditions: Type.Array(SolDataConditionSchema, {
      description:
        'A list of conditions to apply against the transaction instruction. Only one condition must evaluate to true for this criterion to be met.',
      examples: [
        [
          {
            instruction: 'transfer_checked',
            params: [
              { name: 'lamports', operator: '<=', value: '1000000' },
              { name: 'space', operator: '==', value: '64' },
            ],
          },
        ],
      ],
    }),
  },
  {
    ref: 'SolDataCriterion',
    description: 'A schema for specifying criterion for instruction data in a Solana transaction.',
  },
)

export type SolDataCriterion = Static<typeof SolDataCriterionSchema>

export const ProgramIdCriterionSchema = Type.Object(
  {
    type: Type.Literal('programId', {
      description: 'The type of criterion to use. This should be `programId`.',
      examples: ['programId'],
    }),
    programIds: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana program ID that is compared to the list of program IDs in the transaction's instructions.",
      }),
      {
        description:
          "The Solana program IDs that are compared to the list of program IDs in the transaction's instructions.",
        examples: [
          ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', '11111111111111111111111111111112'],
        ],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. Each of the program IDs in the transaction's instructions will be on the left-hand side of the operator, and the `programIds` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'ProgramIdCriterion',
    description: "The criterion for the program IDs of a Solana transaction's instructions.",
  },
)

export type ProgramIdCriterion = Static<typeof ProgramIdCriterionSchema>

export const SignSolTransactionCriteriaSchema = Type.Array(
  Type.Union([
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    ProgramIdCriterionSchema,
  ]),
  {
    ref: 'SignSolTransactionCriteria',
    description: 'A schema for specifying criteria for the SignSolTransaction operation.',
    examples: [
      [
        {
          type: 'solAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SignSolTransactionCriteria = Static<typeof SignSolTransactionCriteriaSchema>

export const SignSolTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signSolTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signSolTransaction'],
    }),
    criteria: SignSolTransactionCriteriaSchema,
  },
  { ref: 'SignSolTransactionRule' },
)

export type SignSolTransactionRule = Static<typeof SignSolTransactionRuleSchema>

export const SolNetworkCriterionSchema = Type.Object(
  {
    type: Type.Literal('solNetwork', {
      description: 'The type of criterion to use. This should be `solNetwork`.',
      examples: ['solNetwork'],
    }),
    networks: Type.Array(
      Type.Union([Type.Literal('solana-devnet'), Type.Literal('solana')], {
        description: 'The Solana network the transaction is for.',
        examples: ['solana-devnet'],
      }),
      {
        description:
          "The Solana networks that the transaction's intended network should be compared to.",
        examples: [['solana-devnet', 'solana']],
      },
    ),
    operator: Type.Union([Type.Literal('in'), Type.Literal('not in')], {
      description:
        "The operator to use for the comparison. The transaction's intended network will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
      examples: ['in'],
    }),
  },
  {
    ref: 'SolNetworkCriterion',
    description: 'The criterion for the Solana network of a transaction.',
  },
)

export type SolNetworkCriterion = Static<typeof SolNetworkCriterionSchema>

export const SendSolTransactionCriteriaSchema = Type.Array(
  Type.Union([
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    ProgramIdCriterionSchema,
    SolNetworkCriterionSchema,
  ]),
  {
    ref: 'SendSolTransactionCriteria',
    description: 'A schema for specifying criteria for the SendSolTransaction operation.',
    examples: [
      [
        {
          type: 'solAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        { type: 'solValue', solValue: '1000000000000000000', operator: '<=' },
      ],
    ],
  },
)

export type SendSolTransactionCriteria = Static<typeof SendSolTransactionCriteriaSchema>

export const SendSolTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendSolTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendSolTransaction'],
    }),
    criteria: SendSolTransactionCriteriaSchema,
  },
  { ref: 'SendSolTransactionRule' },
)

export type SendSolTransactionRule = Static<typeof SendSolTransactionRuleSchema>

export const SolMessageCriterionSchema = Type.Object(
  {
    type: Type.Literal('solMessage', {
      description: 'The type of criterion to use. This should be `solMessage`.',
      examples: ['solMessage'],
    }),
    match: Type.String({
      description: 'A regular expression the field is matched against.',
      examples: ['^hello ([a-z]+)$'],
    }),
  },
  {
    ref: 'SolMessageCriterion',
    description: 'The criterion for the message of a Solana transaction.',
  },
)

export type SolMessageCriterion = Static<typeof SolMessageCriterionSchema>

export const SignSolMessageCriteriaSchema = Type.Array(Type.Union([SolMessageCriterionSchema]), {
  ref: 'SignSolMessageCriteria',
  description: 'A schema for specifying criteria for the SignSolMessage operation.',
  examples: [[{ type: 'solMessage', match: '^hello ([a-z]+)$' }]],
})

export type SignSolMessageCriteria = Static<typeof SignSolMessageCriteriaSchema>

export const SignSolMessageRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signSolMessage', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signSolMessage'],
    }),
    criteria: SignSolMessageCriteriaSchema,
  },
  { ref: 'SignSolMessageRule' },
)

export type SignSolMessageRule = Static<typeof SignSolMessageRuleSchema>

export const SignEvmHashRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description:
        'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEvmHash', {
      description: 'The operation to which the rule applies.',
      examples: ['signEvmHash'],
    }),
  },
  { ref: 'SignEvmHashRule' },
)

export type SignEvmHashRule = Static<typeof SignEvmHashRuleSchema>

export const PrepareUserOperationCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'PrepareUserOperationCriteria',
    description: 'A schema for specifying criteria for the PrepareUserOperation operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type PrepareUserOperationCriteria = Static<typeof PrepareUserOperationCriteriaSchema>

export const PrepareUserOperationRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('prepareUserOperation', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['prepareUserOperation'],
    }),
    criteria: PrepareUserOperationCriteriaSchema,
  },
  { ref: 'PrepareUserOperationRule' },
)

export type PrepareUserOperationRule = Static<typeof PrepareUserOperationRuleSchema>

export const SendUserOperationCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'SendUserOperationCriteria',
    description: 'A schema for specifying criteria for the SendUserOperation operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SendUserOperationCriteria = Static<typeof SendUserOperationCriteriaSchema>

export const SendUserOperationRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendUserOperation', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendUserOperation'],
    }),
    criteria: SendUserOperationCriteriaSchema,
  },
  { ref: 'SendUserOperationRule' },
)

export type SendUserOperationRule = Static<typeof SendUserOperationRuleSchema>

export const SignEndUserEvmTransactionCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'SignEndUserEvmTransactionCriteria',
    description: 'A schema for specifying criteria for the signEndUserEvmTransaction operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
        {
          type: 'evmData',
          abi: 'erc20',
          conditions: [
            { function: 'transfer', params: [{ name: 'value', operator: '<=', value: '10000' }] },
          ],
        },
        { type: 'netUSDChange', changeCents: 10000, operator: '<=' },
      ],
    ],
  },
)

export type SignEndUserEvmTransactionCriteria = Static<
  typeof SignEndUserEvmTransactionCriteriaSchema
>

export const SignEndUserEvmTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEndUserEvmTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEndUserEvmTransaction'],
    }),
    criteria: SignEndUserEvmTransactionCriteriaSchema,
  },
  { ref: 'SignEndUserEvmTransactionRule' },
)

export type SignEndUserEvmTransactionRule = Static<typeof SignEndUserEvmTransactionRuleSchema>

export const SendEndUserEvmTransactionCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'SendEndUserEvmTransactionCriteria',
    description: 'A schema for specifying criteria for the sendEndUserEvmTransaction operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
        { type: 'evmNetwork', networks: ['base', 'ethereum'], operator: 'in' },
        {
          type: 'evmData',
          abi: 'erc20',
          conditions: [
            { function: 'transfer', params: [{ name: 'value', operator: '<=', value: '10000' }] },
          ],
        },
        { type: 'netUSDChange', changeCents: 10000, operator: '<=' },
      ],
    ],
  },
)

export type SendEndUserEvmTransactionCriteria = Static<
  typeof SendEndUserEvmTransactionCriteriaSchema
>

export const SendEndUserEvmTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendEndUserEvmTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendEndUserEvmTransaction'],
    }),
    criteria: SendEndUserEvmTransactionCriteriaSchema,
  },
  { ref: 'SendEndUserEvmTransactionRule' },
)

export type SendEndUserEvmTransactionRule = Static<typeof SendEndUserEvmTransactionRuleSchema>

export const SignEndUserEvmMessageCriteriaSchema = Type.Array(
  Type.Union([EvmMessageCriterionSchema]),
  {
    ref: 'SignEndUserEvmMessageCriteria',
    description: 'A schema for specifying criteria for the signEndUserEvmMessage operation.',
    examples: [[{ type: 'evmMessage', match: '^hello ([a-z]+)$' }]],
  },
)

export type SignEndUserEvmMessageCriteria = Static<typeof SignEndUserEvmMessageCriteriaSchema>

export const SignEndUserEvmMessageRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEndUserEvmMessage', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEndUserEvmMessage'],
    }),
    criteria: SignEndUserEvmMessageCriteriaSchema,
  },
  { ref: 'SignEndUserEvmMessageRule' },
)

export type SignEndUserEvmMessageRule = Static<typeof SignEndUserEvmMessageRuleSchema>

export const SignEndUserEvmTypedDataCriteriaSchema = Type.Array(
  Type.Union([
    SignEvmTypedDataFieldCriterionSchema,
    SignEvmTypedDataVerifyingContractCriterionSchema,
  ]),
  {
    ref: 'SignEndUserEvmTypedDataCriteria',
    description: 'A schema for specifying criteria for the signEndUserEvmTypedData operation.',
    examples: [
      [
        {
          type: 'evmTypedDataField',
          types: {
            types: {
              Person: [
                { name: 'name', type: 'string' },
                { name: 'wallet', type: 'address' },
                { name: 'score', type: 'uint256' },
              ],
              Mail: [
                { name: 'from', type: 'Person' },
                { name: 'to', type: 'Person' },
                { name: 'contents', type: 'string' },
              ],
            },
            primaryType: 'Mail',
          },
          conditions: [
            {
              addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
              operator: 'in',
              path: 'to.wallet',
            },
            { value: '50', operator: '>=', path: 'to.score' },
            { match: '^hello ([a-z]+)$', path: 'contents' },
          ],
        },
        {
          type: 'evmTypedDataVerifyingContract',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SignEndUserEvmTypedDataCriteria = Static<typeof SignEndUserEvmTypedDataCriteriaSchema>

export const SignEndUserEvmTypedDataRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEndUserEvmTypedData', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEndUserEvmTypedData'],
    }),
    criteria: SignEndUserEvmTypedDataCriteriaSchema,
  },
  { ref: 'SignEndUserEvmTypedDataRule' },
)

export type SignEndUserEvmTypedDataRule = Static<typeof SignEndUserEvmTypedDataRuleSchema>

export const SignEndUserEvmHashRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description:
        'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEndUserEvmHash', {
      description: 'The operation to which the rule applies.',
      examples: ['signEndUserEvmHash'],
    }),
  },
  { ref: 'SignEndUserEvmHashRule' },
)

export type SignEndUserEvmHashRule = Static<typeof SignEndUserEvmHashRuleSchema>

export const SignEndUserSolTransactionCriteriaSchema = Type.Array(
  Type.Union([
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    ProgramIdCriterionSchema,
  ]),
  {
    ref: 'SignEndUserSolTransactionCriteria',
    description: 'A schema for specifying criteria for the signEndUserSolTransaction operation.',
    examples: [
      [
        {
          type: 'solAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        { type: 'solValue', solValue: '1000000000000000000', operator: '<=' },
        {
          type: 'splAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        { type: 'splValue', splValue: '1000000000000000000', operator: '<=' },
        {
          type: 'mintAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        {
          type: 'solData',
          idls: ['SystemProgram'],
          conditions: [
            {
              instruction: 'transfer_checked',
              params: [{ name: 'lamports', operator: '<=', value: '1000000' }],
            },
          ],
        },
        {
          type: 'programId',
          programIds: ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
          operator: 'in',
        },
      ],
    ],
  },
)

export type SignEndUserSolTransactionCriteria = Static<
  typeof SignEndUserSolTransactionCriteriaSchema
>

export const SignEndUserSolTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEndUserSolTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEndUserSolTransaction'],
    }),
    criteria: SignEndUserSolTransactionCriteriaSchema,
  },
  { ref: 'SignEndUserSolTransactionRule' },
)

export type SignEndUserSolTransactionRule = Static<typeof SignEndUserSolTransactionRuleSchema>

export const SendEndUserSolTransactionCriteriaSchema = Type.Array(
  Type.Union([
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    ProgramIdCriterionSchema,
    SolNetworkCriterionSchema,
  ]),
  {
    ref: 'SendEndUserSolTransactionCriteria',
    description: 'A schema for specifying criteria for the sendEndUserSolTransaction operation.',
    examples: [
      [
        {
          type: 'solAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        { type: 'solValue', solValue: '1000000000000000000', operator: '<=' },
        {
          type: 'splAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        { type: 'splValue', splValue: '1000000000000000000', operator: '<=' },
        {
          type: 'mintAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        {
          type: 'solData',
          idls: ['SystemProgram'],
          conditions: [
            {
              instruction: 'transfer_checked',
              params: [{ name: 'lamports', operator: '<=', value: '1000000' }],
            },
          ],
        },
        {
          type: 'programId',
          programIds: ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
          operator: 'in',
        },
        { type: 'solNetwork', networks: ['solana-devnet', 'solana'], operator: 'in' },
      ],
    ],
  },
)

export type SendEndUserSolTransactionCriteria = Static<
  typeof SendEndUserSolTransactionCriteriaSchema
>

export const SendEndUserSolTransactionRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendEndUserSolTransaction', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendEndUserSolTransaction'],
    }),
    criteria: SendEndUserSolTransactionCriteriaSchema,
  },
  { ref: 'SendEndUserSolTransactionRule' },
)

export type SendEndUserSolTransactionRule = Static<typeof SendEndUserSolTransactionRuleSchema>

export const SignEndUserSolMessageCriteriaSchema = Type.Array(
  Type.Union([SolMessageCriterionSchema]),
  {
    ref: 'SignEndUserSolMessageCriteria',
    description: 'A schema for specifying criteria for the signEndUserSolMessage operation.',
    examples: [[{ type: 'solMessage', match: '^hello ([a-z]+)$' }]],
  },
)

export type SignEndUserSolMessageCriteria = Static<typeof SignEndUserSolMessageCriteriaSchema>

export const SignEndUserSolMessageRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('signEndUserSolMessage', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['signEndUserSolMessage'],
    }),
    criteria: SignEndUserSolMessageCriteriaSchema,
  },
  { ref: 'SignEndUserSolMessageRule' },
)

export type SignEndUserSolMessageRule = Static<typeof SignEndUserSolMessageRuleSchema>

export const SendEndUserEvmAssetCriteriaSchema = Type.Array(
  Type.Union([EvmNetworkCriterionSchema, EvmDataCriterionSchema, NetUSDChangeCriterionSchema]),
  {
    ref: 'SendEndUserEvmAssetCriteria',
    description: 'A schema for specifying criteria for the sendEndUserEvmAsset operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
        { type: 'evmNetwork', networks: ['base', 'ethereum'], operator: 'in' },
        {
          type: 'evmData',
          abi: 'erc20',
          conditions: [
            { function: 'transfer', params: [{ name: 'value', operator: '<=', value: '10000' }] },
          ],
        },
        { type: 'netUSDChange', changeCents: 10000, operator: '<=' },
      ],
    ],
  },
)

export type SendEndUserEvmAssetCriteria = Static<typeof SendEndUserEvmAssetCriteriaSchema>

export const SendEndUserEvmAssetRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendEndUserEvmAsset', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendEndUserEvmAsset'],
    }),
    criteria: SendEndUserEvmAssetCriteriaSchema,
  },
  { ref: 'SendEndUserEvmAssetRule' },
)

export type SendEndUserEvmAssetRule = Static<typeof SendEndUserEvmAssetRuleSchema>

export const SendEndUserSolAssetCriteriaSchema = Type.Array(
  Type.Union([
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    SolDataCriterionSchema,
    SolNetworkCriterionSchema,
  ]),
  {
    ref: 'SendEndUserSolAssetCriteria',
    description: 'A schema for specifying criteria for the sendEndUserSolAsset operation.',
    examples: [
      [
        {
          type: 'splAddress',
          addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          operator: 'in',
        },
        { type: 'splValue', splValue: '1000000000000000000', operator: '<=' },
        {
          type: 'solData',
          idls: ['SystemProgram'],
          conditions: [
            {
              instruction: 'transfer_checked',
              params: [{ name: 'lamports', operator: '<=', value: '1000000' }],
            },
          ],
        },
        { type: 'solNetwork', networks: ['solana-devnet', 'solana'], operator: 'in' },
      ],
    ],
  },
)

export type SendEndUserSolAssetCriteria = Static<typeof SendEndUserSolAssetCriteriaSchema>

export const SendEndUserSolAssetRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendEndUserSolAsset', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendEndUserSolAsset'],
    }),
    criteria: SendEndUserSolAssetCriteriaSchema,
  },
  { ref: 'SendEndUserSolAssetRule' },
)

export type SendEndUserSolAssetRule = Static<typeof SendEndUserSolAssetRuleSchema>

export const SendEndUserOperationCriteriaSchema = Type.Array(
  Type.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    ref: 'SendEndUserOperationCriteria',
    description: 'A schema for specifying criteria for the sendEndUserOperation operation.',
    examples: [
      [
        { type: 'ethValue', ethValue: '1000000', operator: '>=' },
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
        { type: 'evmNetwork', networks: ['base', 'ethereum'], operator: 'in' },
        {
          type: 'evmData',
          abi: 'erc20',
          conditions: [
            { function: 'transfer', params: [{ name: 'value', operator: '<=', value: '10000' }] },
          ],
        },
        { type: 'netUSDChange', changeCents: 10000, operator: '<=' },
      ],
    ],
  },
)

export type SendEndUserOperationCriteria = Static<typeof SendEndUserOperationCriteriaSchema>

export const SendEndUserOperationRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('sendEndUserOperation', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['sendEndUserOperation'],
    }),
    criteria: SendEndUserOperationCriteriaSchema,
  },
  { ref: 'SendEndUserOperationRule' },
)

export type SendEndUserOperationRule = Static<typeof SendEndUserOperationRuleSchema>

export const CreateEndUserEvmSwapCriteriaSchema = Type.Array(
  Type.Union([EvmNetworkCriterionSchema, EvmDataCriterionSchema, NetUSDChangeCriterionSchema]),
  {
    ref: 'CreateEndUserEvmSwapCriteria',
    description: 'A schema for specifying criteria for the createEndUserEvmSwap operation.',
    examples: [
      [
        { type: 'evmNetwork', networks: ['base', 'ethereum'], operator: 'in' },
        {
          type: 'evmData',
          abi: 'erc20',
          conditions: [
            { function: 'transfer', params: [{ name: 'value', operator: '<=', value: '10000' }] },
          ],
        },
        { type: 'netUSDChange', changeCents: 10000, operator: '<=' },
      ],
    ],
  },
)

export type CreateEndUserEvmSwapCriteria = Static<typeof CreateEndUserEvmSwapCriteriaSchema>

export const CreateEndUserEvmSwapRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      examples: ['accept'],
    }),
    operation: Type.Literal('createEndUserEvmSwap', {
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
      examples: ['createEndUserEvmSwap'],
    }),
    criteria: CreateEndUserEvmSwapCriteriaSchema,
  },
  { ref: 'CreateEndUserEvmSwapRule' },
)

export type CreateEndUserEvmSwapRule = Static<typeof CreateEndUserEvmSwapRuleSchema>

export const TransferAmountCriterionSchema = Type.Object(
  {
    type: Type.Literal('transferAmount', {
      description: 'The type of criterion to use. This should be `transferAmount`.',
      examples: ['transferAmount'],
    }),
    currency: Type.Union([Type.Literal('usd'), Type.Literal('eur')], {
      description:
        'The currency of the comparison. `usd` covers `usd`, `usdc`, and custom stablecoins backed by USD. `eur` covers `eur`, `eurc`, and custom stablecoins backed by EUR.',
      examples: ['usd'],
    }),
    amount: NonNegativeDecimalSchema,
    operator: Type.Union(
      [
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('=='),
      ],
      {
        description:
          'The operator to use for the comparison. The larger eligible leg of the transfer will be on the left-hand side of the operator, and the `amount` field will be on the right-hand side.',
        examples: ['<='],
      },
    ),
  },
  {
    ref: 'TransferAmountCriterion',
    description:
      "A schema for specifying a criterion for the amount of a custodial transfer in a given currency. The criterion compares the larger of the transfer's quoted legs whose asset belongs to the specified currency, so fees and spread cannot shrink the compared amount. `usd` covers `usd` and `usdc`. `eur` covers `eur` and `eurc`. A custom stablecoin needs no criterion of its own. Its amount counts toward the currency that backs it, so a criterion with `currency: usd` also applies to a custom stablecoin backed by USD. Each covered asset counts 1:1 toward its currency. Legs in other currencies are never converted at an exchange rate. A transfer with no leg in the specified currency does not match.",
  },
)

export type TransferAmountCriterion = Static<typeof TransferAmountCriterionSchema>

export const TransferCriteriaSchema = Type.Array(
  Type.Union([
    Type.Intersect([EvmAddressCriterionSchema, Type.Object({ type: Type.Literal('evmAddress') })]),
    Type.Intersect([EvmNetworkCriterionSchema, Type.Object({ type: Type.Literal('evmNetwork') })]),
    Type.Intersect([SolAddressCriterionSchema, Type.Object({ type: Type.Literal('solAddress') })]),
    Type.Intersect([SolNetworkCriterionSchema, Type.Object({ type: Type.Literal('solNetwork') })]),
    Type.Intersect([
      TransferAmountCriterionSchema,
      Type.Object({ type: Type.Literal('transferAmount') }),
    ]),
  ]),
  {
    ref: 'TransferCriteria',
    description:
      'A set of criteria that must all match for the transfer rule to apply. The `evmAddress`, `evmNetwork`, `solAddress`, and `solNetwork` criteria apply only to onchain transfer targets. The `transferAmount` criterion applies to every transfer target.',
    examples: [
      [
        {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
        { type: 'transferAmount', currency: 'usd', amount: '10000.00', operator: '<=' },
      ],
    ],
  },
)

export type TransferCriteria = Static<typeof TransferCriteriaSchema>

export const TransferRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('reject'), Type.Literal('accept')], {
      description: 'Whether matching the rule rejects or accepts the transfer.',
      examples: ['accept'],
    }),
    operation: Type.Literal('transfer', {
      description:
        'The custodial operation to which the rule applies. Transfer rules are accepted only in policies for custodial wallets.',
      examples: ['transfer'],
    }),
    criteria: TransferCriteriaSchema,
  },
  { ref: 'TransferRule' },
)

export type TransferRule = Static<typeof TransferRuleSchema>

export const RuleSchema = Type.Union(
  [
    Type.Intersect([
      SignEvmTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('signEvmTransaction') }),
    ]),
    Type.Intersect([
      SendEvmTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('sendEvmTransaction') }),
    ]),
    Type.Intersect([
      SignEvmMessageRuleSchema,
      Type.Object({ operation: Type.Literal('signEvmMessage') }),
    ]),
    Type.Intersect([
      SignEvmTypedDataRuleSchema,
      Type.Object({ operation: Type.Literal('signEvmTypedData') }),
    ]),
    Type.Intersect([
      SignSolTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('signSolTransaction') }),
    ]),
    Type.Intersect([
      SendSolTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('sendSolTransaction') }),
    ]),
    Type.Intersect([
      SignSolMessageRuleSchema,
      Type.Object({ operation: Type.Literal('signSolMessage') }),
    ]),
    Type.Intersect([
      SignEvmHashRuleSchema,
      Type.Object({ operation: Type.Literal('signEvmHash') }),
    ]),
    Type.Intersect([
      PrepareUserOperationRuleSchema,
      Type.Object({ operation: Type.Literal('prepareUserOperation') }),
    ]),
    Type.Intersect([
      SendUserOperationRuleSchema,
      Type.Object({ operation: Type.Literal('sendUserOperation') }),
    ]),
    Type.Intersect([
      SignEndUserEvmTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmTransaction') }),
    ]),
    Type.Intersect([
      SendEndUserEvmTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('sendEndUserEvmTransaction') }),
    ]),
    Type.Intersect([
      SignEndUserEvmMessageRuleSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmMessage') }),
    ]),
    Type.Intersect([
      SignEndUserEvmTypedDataRuleSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmTypedData') }),
    ]),
    Type.Intersect([
      SignEndUserEvmHashRuleSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmHash') }),
    ]),
    Type.Intersect([
      SignEndUserSolTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('signEndUserSolTransaction') }),
    ]),
    Type.Intersect([
      SendEndUserSolTransactionRuleSchema,
      Type.Object({ operation: Type.Literal('sendEndUserSolTransaction') }),
    ]),
    Type.Intersect([
      SignEndUserSolMessageRuleSchema,
      Type.Object({ operation: Type.Literal('signEndUserSolMessage') }),
    ]),
    Type.Intersect([
      SendEndUserEvmAssetRuleSchema,
      Type.Object({ operation: Type.Literal('sendEndUserEvmAsset') }),
    ]),
    Type.Intersect([
      SendEndUserSolAssetRuleSchema,
      Type.Object({ operation: Type.Literal('sendEndUserSolAsset') }),
    ]),
    Type.Intersect([
      SendEndUserOperationRuleSchema,
      Type.Object({ operation: Type.Literal('sendEndUserOperation') }),
    ]),
    Type.Intersect([
      CreateEndUserEvmSwapRuleSchema,
      Type.Object({ operation: Type.Literal('createEndUserEvmSwap') }),
    ]),
    Type.Intersect([TransferRuleSchema, Type.Object({ operation: Type.Literal('transfer') })]),
  ],
  {
    ref: 'Rule',
    description: 'A rule that limits the behavior of an account.',
    examples: [
      {
        action: 'accept',
        operation: 'signEvmTransaction',
        criteria: [
          { type: 'ethValue', ethValue: '1000000', operator: '>=' },
          {
            type: 'evmAddress',
            addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
            operator: 'in',
          },
        ],
      },
    ],
  },
)

export type Rule = Static<typeof RuleSchema>

export const PolicyRulesSchema = Type.Array(RuleSchema, {
  ref: 'PolicyRules',
  description:
    'A list of rules that comprise the policy. Each policy is limited to 100 rules and a total serialized size of 8 MiB.',
  examples: [
    [
      {
        action: 'accept',
        operation: 'signEvmTransaction',
        criteria: [
          { type: 'ethValue', ethValue: '1000000000000000000', operator: '<=' },
          {
            type: 'evmAddress',
            addresses: [
              '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              '0x1234567890123456789012345678901234567890',
            ],
            operator: 'in',
          },
        ],
      },
      {
        action: 'accept',
        operation: 'signSolTransaction',
        criteria: [
          {
            type: 'solAddress',
            addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
            operator: 'in',
          },
        ],
      },
    ],
  ],
})

export type PolicyRules = Static<typeof PolicyRulesSchema>

export const PolicySchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      description: 'The unique identifier for the policy.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    description: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9 ,.]{1,50}$',
        description:
          'An optional human-readable description of the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
        examples: ['Default policy'],
      }),
    ),
    scope: Type.Union([Type.Literal('project'), Type.Literal('account')], {
      description: 'The scope of the policy. Only one project-level policy can exist at any time.',
      examples: ['project'],
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('paused')], {
        description: 'The current evaluation status of the policy.',
        examples: ['active'],
      }),
    ),
    pausedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the policy was paused. Present only when status is paused.',
        examples: ['2026-09-29T12:00:00Z'],
      }),
    ),
    resumeAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When a paused policy resumes automatically. Absent for an indefinite pause.',
        examples: ['2026-09-30T12:00:00Z'],
      }),
    ),
    rules: PolicyRulesSchema,
    createdAt: Type.String({
      description: 'The ISO 8601 timestamp at which the Policy was created.',
      examples: ['2025-03-25T12:00:00Z'],
    }),
    updatedAt: Type.String({
      description: 'The ISO 8601 timestamp at which the Policy was last updated.',
      examples: ['2025-03-26T12:00:00Z'],
    }),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const SignEvmTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEvmTransaction', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    transaction: Type.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
      examples: [
        '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      ],
    }),
  },
  {
    ref: 'SignEvmTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEvmTransaction',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  },
)

export type SignEvmTransactionSimulationInput = Static<
  typeof SignEvmTransactionSimulationInputSchema
>

export const SendEvmTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendEvmTransaction', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    transaction: Type.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
    network: Type.Union(
      [
        Type.Literal('base'),
        Type.Literal('base-sepolia'),
        Type.Literal('ethereum'),
        Type.Literal('ethereum-sepolia'),
        Type.Literal('avalanche'),
        Type.Literal('polygon'),
        Type.Literal('optimism'),
        Type.Literal('arbitrum'),
        Type.Literal('arbitrum-sepolia'),
        Type.Literal('world'),
        Type.Literal('world-sepolia'),
      ],
      { description: 'The network to send the transaction to.', examples: ['base-sepolia'] },
    ),
  },
  {
    ref: 'SendEvmTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendEvmTransaction',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  },
)

export type SendEvmTransactionSimulationInput = Static<
  typeof SendEvmTransactionSimulationInputSchema
>

export const SignEvmHashSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEvmHash', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    hash: Type.String({ description: 'The arbitrary 32 byte hash to evaluate.' }),
  },
  {
    ref: 'SignEvmHashSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEvmHash',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      },
    ],
  },
)

export type SignEvmHashSimulationInput = Static<typeof SignEvmHashSimulationInputSchema>

export const SignEvmMessageSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEvmMessage', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    message: Type.String({ description: 'The message to evaluate.' }),
  },
  {
    ref: 'SignEvmMessageSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEvmMessage',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        message: 'Hello, world!',
      },
    ],
  },
)

export type SignEvmMessageSimulationInput = Static<typeof SignEvmMessageSimulationInputSchema>

export const SignEvmTypedDataSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEvmTypedData', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    domain: EIP712DomainSchema,
    types: EIP712TypesSchema,
    primaryType: Type.String({
      description:
        'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
    }),
    message: Type.Object(
      {},
      {
        description:
          'The message to evaluate. The structure of this message must match the `primaryType` struct in the `types` object.',
      },
    ),
  },
  {
    ref: 'SignEvmTypedDataSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEvmTypedData',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        domain: {
          name: 'Permit2',
          chainId: 1,
          verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
        },
        types: {
          EIP712Domain: [
            { name: 'name', type: 'string' },
            { name: 'chainId', type: 'uint256' },
            { name: 'verifyingContract', type: 'address' },
          ],
          PermitTransferFrom: [
            { name: 'permitted', type: 'TokenPermissions' },
            { name: 'spender', type: 'address' },
            { name: 'nonce', type: 'uint256' },
            { name: 'deadline', type: 'uint256' },
          ],
          TokenPermissions: [
            { name: 'token', type: 'address' },
            { name: 'amount', type: 'uint256' },
          ],
        },
        primaryType: 'PermitTransferFrom',
        message: {
          permitted: { token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', amount: '1000000' },
          spender: '0x1111111254EEB25477B68fb85Ed929f73A960582',
          nonce: '0',
          deadline: '1716239020',
        },
      },
    ],
  },
)

export type SignEvmTypedDataSimulationInput = Static<typeof SignEvmTypedDataSimulationInputSchema>

export const PrepareUserOperationSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('prepareUserOperation', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The Smart Account address.',
    }),
    network: EvmUserOperationNetworkSchema,
    calls: Type.Array(EvmCallSchema, {
      description: 'The list of calls to make from the Smart Account.',
    }),
    paymasterUrl: Type.Optional(UrlSchema),
    paymasterContext: Type.Optional(PaymasterContextSchema),
    dataSuffix: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      }),
    ),
  },
  {
    ref: 'PrepareUserOperationSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'prepareUserOperation',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        calls: [],
      },
    ],
  },
)

export type PrepareUserOperationSimulationInput = Static<
  typeof PrepareUserOperationSimulationInputSchema
>

export const SendUserOperationSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendUserOperation', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The Smart Account address.',
    }),
    userOpHash: Type.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description: 'The hash of the prepared user operation.',
    }),
  },
  {
    ref: 'SendUserOperationSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendUserOperation',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        userOpHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      },
    ],
  },
)

export type SendUserOperationSimulationInput = Static<typeof SendUserOperationSimulationInputSchema>

export const SignSolTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signSolTransaction', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account.',
    }),
    network: Type.Optional(
      Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        examples: ['solana-devnet'],
      }),
    ),
    transaction: Type.String({ description: 'The base64 encoded transaction to evaluate.' }),
  },
  {
    ref: 'SignSolTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signSolTransaction',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  },
)

export type SignSolTransactionSimulationInput = Static<
  typeof SignSolTransactionSimulationInputSchema
>

export const SendSolTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendSolTransaction', { description: 'Rule operation to simulate.' }),
    network: Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
      description: 'The Solana network to send the transaction to.',
      examples: ['solana-devnet'],
    }),
    transaction: Type.String({
      description:
        'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
    }),
    useCdpSponsor: Type.Optional(
      Type.Boolean({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
      }),
    ),
  },
  {
    ref: 'SendSolTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendSolTransaction',
        network: 'solana-devnet',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  },
)

export type SendSolTransactionSimulationInput = Static<
  typeof SendSolTransactionSimulationInputSchema
>

export const SignSolMessageSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signSolMessage', { description: 'Rule operation to simulate.' }),
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account.',
    }),
    message: Type.String({ description: 'The arbitrary message to evaluate.' }),
    encoding: Type.Optional(
      Type.Union([Type.Literal('utf8'), Type.Literal('base64')], {
        description:
          'The encoding of the message. Use `utf8` to evaluate the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before evaluating. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        examples: ['utf8'],
      }),
    ),
  },
  {
    ref: 'SignSolMessageSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signSolMessage',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        message: 'Hello, world!',
      },
    ],
  },
)

export type SignSolMessageSimulationInput = Static<typeof SignSolMessageSimulationInputSchema>

export const SignEndUserEvmHashSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEndUserEvmHash', { description: 'Rule operation to simulate.' }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    hash: Type.String({ description: 'The arbitrary 32 byte hash to evaluate.' }),
  },
  {
    ref: 'SignEndUserEvmHashSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEndUserEvmHash',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      },
    ],
  },
)

export type SignEndUserEvmHashSimulationInput = Static<
  typeof SignEndUserEvmHashSimulationInputSchema
>

export const SignEndUserEvmTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEndUserEvmTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    transaction: Type.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
  },
  {
    ref: 'SignEndUserEvmTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEndUserEvmTransaction',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  },
)

export type SignEndUserEvmTransactionSimulationInput = Static<
  typeof SignEndUserEvmTransactionSimulationInputSchema
>

export const SendEndUserEvmTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendEndUserEvmTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    network: Type.Union(
      [
        Type.Literal('base'),
        Type.Literal('base-sepolia'),
        Type.Literal('ethereum'),
        Type.Literal('ethereum-sepolia'),
        Type.Literal('avalanche'),
        Type.Literal('polygon'),
        Type.Literal('optimism'),
        Type.Literal('arbitrum'),
        Type.Literal('arbitrum-sepolia'),
        Type.Literal('world'),
        Type.Literal('world-sepolia'),
      ],
      { description: 'The network to send the transaction to.', examples: ['base-sepolia'] },
    ),
    transaction: Type.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
  },
  {
    ref: 'SendEndUserEvmTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendEndUserEvmTransaction',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  },
)

export type SendEndUserEvmTransactionSimulationInput = Static<
  typeof SendEndUserEvmTransactionSimulationInputSchema
>

export const SignEndUserEvmMessageSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEndUserEvmMessage', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    message: Type.String({ description: 'The message to evaluate.' }),
  },
  {
    ref: 'SignEndUserEvmMessageSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEndUserEvmMessage',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        message: 'Hello, world!',
      },
    ],
  },
)

export type SignEndUserEvmMessageSimulationInput = Static<
  typeof SignEndUserEvmMessageSimulationInputSchema
>

export const SignEndUserEvmTypedDataSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEndUserEvmTypedData', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    typedData: EIP712MessageSchema,
  },
  {
    ref: 'SignEndUserEvmTypedDataSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEndUserEvmTypedData',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        typedData: { types: {}, primaryType: 'Mail', domain: {}, message: {} },
      },
    ],
  },
)

export type SignEndUserEvmTypedDataSimulationInput = Static<
  typeof SignEndUserEvmTypedDataSimulationInputSchema
>

export const SendEndUserOperationSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendEndUserOperation', { description: 'Rule operation to simulate.' }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The Smart Account address.',
    }),
    network: EvmUserOperationNetworkSchema,
    calls: Type.Array(EvmCallSchema, {
      description: 'The list of calls to make from the Smart Account.',
    }),
    useCdpPaymaster: Type.Boolean({
      description: 'Whether to use the CDP Paymaster for the user operation.',
      examples: [true],
    }),
    paymasterUrl: Type.Optional(UrlSchema),
    paymasterContext: Type.Optional(PaymasterContextSchema),
    dataSuffix: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      }),
    ),
  },
  {
    ref: 'SendEndUserOperationSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendEndUserOperation',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        calls: [],
        useCdpPaymaster: false,
      },
    ],
  },
)

export type SendEndUserOperationSimulationInput = Static<
  typeof SendEndUserOperationSimulationInputSchema
>

export const SignEndUserSolTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEndUserSolTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    network: Type.Optional(
      Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        examples: ['solana-devnet'],
      }),
    ),
    transaction: Type.String({ description: 'The base64 encoded transaction to evaluate.' }),
  },
  {
    ref: 'SignEndUserSolTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEndUserSolTransaction',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  },
)

export type SignEndUserSolTransactionSimulationInput = Static<
  typeof SignEndUserSolTransactionSimulationInputSchema
>

export const SendEndUserSolTransactionSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendEndUserSolTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    network: Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
      description: 'The Solana network to send the transaction to.',
      examples: ['solana-devnet'],
    }),
    transaction: Type.String({
      description:
        'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
    }),
    useCdpSponsor: Type.Optional(
      Type.Boolean({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      }),
    ),
  },
  {
    ref: 'SendEndUserSolTransactionSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendEndUserSolTransaction',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        network: 'solana-devnet',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  },
)

export type SendEndUserSolTransactionSimulationInput = Static<
  typeof SendEndUserSolTransactionSimulationInputSchema
>

export const SignEndUserSolMessageSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('signEndUserSolMessage', {
      description: 'Rule operation to simulate.',
    }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    message: Type.String({ description: 'The base64 encoded arbitrary message to evaluate.' }),
  },
  {
    ref: 'SignEndUserSolMessageSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'signEndUserSolMessage',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        message: 'SGVsbG8sIHdvcmxk',
      },
    ],
  },
)

export type SignEndUserSolMessageSimulationInput = Static<
  typeof SignEndUserSolMessageSimulationInputSchema
>

export const SendEndUserEvmAssetSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendEndUserEvmAsset', { description: 'Rule operation to simulate.' }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: BlockchainAddressSchema,
    asset: AssetSchema,
    to: BlockchainAddressSchema,
    amount: Type.String({
      minLength: 1,
      maxLength: 32,
      description: 'The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").',
    }),
    network: Type.Union(
      [
        Type.Literal('base'),
        Type.Literal('base-sepolia'),
        Type.Literal('ethereum'),
        Type.Literal('ethereum-sepolia'),
        Type.Literal('avalanche'),
        Type.Literal('polygon'),
        Type.Literal('optimism'),
        Type.Literal('arbitrum'),
        Type.Literal('arbitrum-sepolia'),
        Type.Literal('world'),
        Type.Literal('world-sepolia'),
      ],
      { description: 'The EVM network to send USDC on.', examples: ['base-sepolia'] },
    ),
    useCdpPaymaster: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use CDP Paymaster for gas sponsorship on Smart Accounts. Ignored for EOAs; cannot be used with paymasterUrl.',
      }),
    ),
    paymasterUrl: Type.Optional(UrlSchema),
    paymasterContext: Type.Optional(PaymasterContextSchema),
  },
  {
    ref: 'SendEndUserEvmAssetSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendEndUserEvmAsset',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        asset: 'usdc',
        to: '0x1234567890123456789012345678901234567890',
        amount: '1.50',
        network: 'base',
      },
    ],
  },
)

export type SendEndUserEvmAssetSimulationInput = Static<
  typeof SendEndUserEvmAssetSimulationInputSchema
>

export const SendEndUserSolAssetSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('sendEndUserSolAsset', { description: 'Rule operation to simulate.' }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    address: BlockchainAddressSchema,
    asset: AssetSchema,
    to: BlockchainAddressSchema,
    amount: Type.String({
      minLength: 1,
      maxLength: 32,
      description: 'The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").',
    }),
    network: Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
      description: 'The Solana network to send USDC on.',
      examples: ['solana-devnet'],
    }),
    createRecipientAta: Type.Optional(
      Type.Boolean({
        description:
          "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
      }),
    ),
    useCdpSponsor: Type.Optional(
      Type.Boolean({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      }),
    ),
  },
  {
    ref: 'SendEndUserSolAssetSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'sendEndUserSolAsset',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        asset: 'usdc',
        to: 'ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd',
        amount: '1.50',
        network: 'solana-devnet',
      },
    ],
  },
)

export type SendEndUserSolAssetSimulationInput = Static<
  typeof SendEndUserSolAssetSimulationInputSchema
>

export const CreateEndUserEvmSwapSimulationInputSchema = Type.Object(
  {
    operation: Type.Literal('createEndUserEvmSwap', { description: 'Rule operation to simulate.' }),
    userId: Type.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      description: 'The ID of the end user.',
    }),
    taker: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        "The end user's EVM address (EOA or smart account) that will send fromToken. Must belong to this end user.",
    }),
    network: EvmSwapsNetworkSchema,
    fromToken: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed contract address of the token to sell.',
    }),
    toToken: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed contract address of the token to buy.',
    }),
    fromAmount: Type.String({
      pattern: '^[1-9]\\d*$',
      description:
        'The amount of `fromToken` to sell, in atomic units. For example, `100000000000000000` when selling WETH equates to 0.1 WETH.',
    }),
    slippageBps: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description:
          'Maximum slippage in basis points (100 = 1%). Sets the minimum output floor baked into the transaction calldata. If the onchain price moves beyond this tolerance, the transaction reverts. Default is 100 (1%).',
        default: 100,
      }),
    ),
    useCdpPaymaster: Type.Optional(
      Type.Boolean({ description: 'Whether to use the CDP Paymaster for the user operation.' }),
    ),
    paymasterUrl: Type.Optional(UrlSchema),
  },
  {
    ref: 'CreateEndUserEvmSwapSimulationInput',
    additionalProperties: false,
    examples: [
      {
        operation: 'createEndUserEvmSwap',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        taker: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
        network: 'base',
        fromToken: '0x4200000000000000000000000000000000000006',
        toToken: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        fromAmount: '100000000000000000',
      },
    ],
  },
)

export type CreateEndUserEvmSwapSimulationInput = Static<
  typeof CreateEndUserEvmSwapSimulationInputSchema
>

export const SimulatePoliciesRequestSchema = Type.Union(
  [
    Type.Intersect([
      SignEvmTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEvmTransaction') }),
    ]),
    Type.Intersect([
      SendEvmTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendEvmTransaction') }),
    ]),
    Type.Intersect([
      SignEvmHashSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEvmHash') }),
    ]),
    Type.Intersect([
      SignEvmMessageSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEvmMessage') }),
    ]),
    Type.Intersect([
      SignEvmTypedDataSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEvmTypedData') }),
    ]),
    Type.Intersect([
      PrepareUserOperationSimulationInputSchema,
      Type.Object({ operation: Type.Literal('prepareUserOperation') }),
    ]),
    Type.Intersect([
      SendUserOperationSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendUserOperation') }),
    ]),
    Type.Intersect([
      SignSolTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signSolTransaction') }),
    ]),
    Type.Intersect([
      SendSolTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendSolTransaction') }),
    ]),
    Type.Intersect([
      SignSolMessageSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signSolMessage') }),
    ]),
    Type.Intersect([
      SignEndUserEvmHashSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmHash') }),
    ]),
    Type.Intersect([
      SignEndUserEvmTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmTransaction') }),
    ]),
    Type.Intersect([
      SendEndUserEvmTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendEndUserEvmTransaction') }),
    ]),
    Type.Intersect([
      SignEndUserEvmMessageSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmMessage') }),
    ]),
    Type.Intersect([
      SignEndUserEvmTypedDataSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEndUserEvmTypedData') }),
    ]),
    Type.Intersect([
      SendEndUserOperationSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendEndUserOperation') }),
    ]),
    Type.Intersect([
      SignEndUserSolTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEndUserSolTransaction') }),
    ]),
    Type.Intersect([
      SendEndUserSolTransactionSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendEndUserSolTransaction') }),
    ]),
    Type.Intersect([
      SignEndUserSolMessageSimulationInputSchema,
      Type.Object({ operation: Type.Literal('signEndUserSolMessage') }),
    ]),
    Type.Intersect([
      SendEndUserEvmAssetSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendEndUserEvmAsset') }),
    ]),
    Type.Intersect([
      SendEndUserSolAssetSimulationInputSchema,
      Type.Object({ operation: Type.Literal('sendEndUserSolAsset') }),
    ]),
    Type.Intersect([
      CreateEndUserEvmSwapSimulationInputSchema,
      Type.Object({ operation: Type.Literal('createEndUserEvmSwap') }),
    ]),
  ],
  {
    ref: 'SimulatePoliciesRequest',
    description:
      'Inputs for one operation, without signing credentials. `operation` is the policy rule operation name (for example `signSolTransaction`), not the HTTP operation ID (`signSolanaTransaction`).',
  },
)

export type SimulatePoliciesRequest = Static<typeof SimulatePoliciesRequestSchema>

export const EvaluatedPolicySchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      description: 'The ID of the policy.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    scope: Type.Union([Type.Literal('project'), Type.Literal('account')], {
      description: 'The scope of the policy.',
      examples: ['project'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The version of the policy evaluated. Rule and criterion indices refer to this version.',
      examples: ['2026-09-01T12:00:00Z'],
    }),
  },
  {
    ref: 'EvaluatedPolicy',
    description: 'A policy consulted during evaluation, at the version evaluated.',
    examples: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        scope: 'project',
        updatedAt: '2026-09-01T12:00:00Z',
      },
    ],
  },
)

export type EvaluatedPolicy = Static<typeof EvaluatedPolicySchema>

export const EthValueObservationSchema = Type.Object(
  {
    type: Type.Literal('ethValue', { description: 'The criterion type.', examples: ['ethValue'] }),
    ethValue: Type.String({
      pattern: '^[0-9]+$',
      maxLength: 78,
      description: 'The transaction `value`, in wei. `0` when the transaction transfers no ETH.',
      examples: ['500000000000000000'],
    }),
  },
  {
    ref: 'EthValueObservation',
    additionalProperties: false,
    description: 'The transaction `value` an `ethValue` criterion compared.',
    examples: [{ type: 'ethValue', ethValue: '500000000000000000' }],
  },
)

export type EthValueObservation = Static<typeof EthValueObservationSchema>

export const EvmAddressObservationSchema = Type.Object(
  {
    type: Type.Literal('evmAddress', {
      description: 'The criterion type.',
      examples: ['evmAddress'],
    }),
    address: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          'The transaction `to` address. Omitted for a contract-creation transaction, which has none.',
        examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
      }),
    ),
  },
  {
    ref: 'EvmAddressObservation',
    additionalProperties: false,
    description:
      'The transaction `to` address an `evmAddress` criterion compared. For a token transfer, this is the token contract, not the token recipient; use an `evmData` criterion to constrain the recipient.',
    examples: [{ type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' }],
  },
)

export type EvmAddressObservation = Static<typeof EvmAddressObservationSchema>

export const EvmNetworkObservationSchema = Type.Object(
  {
    type: Type.Literal('evmNetwork', {
      description: 'The criterion type.',
      examples: ['evmNetwork'],
    }),
    network: Type.Optional(
      Type.String({
        description:
          "The network the operation targets, from the request's `network` or derived from the transaction's chain ID. Omitted when the chain ID is not a supported network.",
        examples: ['base-sepolia'],
      }),
    ),
    chainId: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "The chain ID from the transaction. Omitted when the network came from the request's `network`.",
        examples: [84532],
      }),
    ),
  },
  {
    ref: 'EvmNetworkObservation',
    additionalProperties: false,
    description: 'The network an `evmNetwork` criterion compared.',
    examples: [{ type: 'evmNetwork', network: 'base-sepolia', chainId: 84532 }],
  },
)

export type EvmNetworkObservation = Static<typeof EvmNetworkObservationSchema>

export const ObservedArgumentSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 256,
      description: 'The argument name from the ABI or IDL. Empty when the ABI leaves it unnamed.',
      examples: ['value'],
    }),
    type: Type.String({
      maxLength: 256,
      description: 'The argument type from the ABI or IDL.',
      examples: ['uint256'],
    }),
    value: Type.String({
      maxLength: 256,
      description:
        'The decoded value as text: integers in decimal base units, EVM addresses 0x-prefixed, Solana public keys in base58, bytes 0x-prefixed hex, booleans `true` or `false`, strings as-is, and arrays, tuples, and structs as compact JSON.',
      examples: ['25000000'],
    }),
    truncated: Type.Boolean({
      description: 'Whether `value` was cut to its first 256 characters.',
      examples: [false],
    }),
  },
  {
    ref: 'ObservedArgument',
    additionalProperties: false,
    description: 'A decoded function or instruction argument.',
    examples: [{ name: 'value', type: 'uint256', value: '25000000', truncated: false }],
  },
)

export type ObservedArgument = Static<typeof ObservedArgumentSchema>

export const EvmDataObservationSchema = Type.Object(
  {
    type: Type.Literal('evmData', { description: 'The criterion type.', examples: ['evmData'] }),
    selector: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-f]{8}$',
        description: 'The 4-byte function selector. Omitted when `data` is shorter than 4 bytes.',
        examples: ['0xa9059cbb'],
      }),
    ),
    function: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The name of the ABI function with this selector. Omitted when no function in the `abi` has it.',
        examples: ['transfer'],
      }),
    ),
    arguments: Type.Array(ObservedArgumentSchema, {
      maxItems: 32,
      description:
        'The decoded arguments of `function`, in ABI order. Empty when `function` is omitted. Only the first 32 arguments are returned.',
    }),
  },
  {
    ref: 'EvmDataObservation',
    additionalProperties: false,
    description:
      "The call an `evmData` criterion decoded from the transaction `data` with the criterion's `abi`. Parameters are checked against the first of the criterion's `conditions` whose `function` equals `function`.",
    examples: [
      {
        type: 'evmData',
        selector: '0xa9059cbb',
        function: 'transfer',
        arguments: [
          {
            name: 'to',
            type: 'address',
            value: '0x1111111254EEB25477B68fb85Ed929f73A960582',
            truncated: false,
          },
          { name: 'value', type: 'uint256', value: '25000000', truncated: false },
        ],
      },
    ],
  },
)

export type EvmDataObservation = Static<typeof EvmDataObservationSchema>

export const ObservedMessageTextSchema = Type.String({
  ref: 'ObservedMessageText',
  maxLength: 2048,
  description:
    'The message exactly as matched, including line breaks. When `encoding` is `hex`, the message bytes are not valid UTF-8 and are shown as a 0x-prefixed hex string instead.',
  examples: ['Hello, world'],
})

export type ObservedMessageText = Static<typeof ObservedMessageTextSchema>

export const ObservedMessageEncodingSchema = Type.Union(
  [Type.Literal('utf8'), Type.Literal('hex')],
  {
    ref: 'ObservedMessageEncoding',
    description:
      'How `message` represents the matched bytes: `utf8` for the text itself, or `hex` for a 0x-prefixed hex string when the bytes are not valid UTF-8.',
    examples: ['utf8'],
  },
)

export type ObservedMessageEncoding = Static<typeof ObservedMessageEncodingSchema>

export const EvmMessageObservationSchema = Type.Object(
  {
    type: Type.Literal('evmMessage', {
      description: 'The criterion type.',
      examples: ['evmMessage'],
    }),
    message: ObservedMessageTextSchema,
    encoding: ObservedMessageEncodingSchema,
    truncated: Type.Boolean({
      description:
        'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
      examples: [false],
    }),
  },
  {
    ref: 'EvmMessageObservation',
    additionalProperties: false,
    description: 'The message an `evmMessage` criterion matched its `match` expression against.',
    examples: [
      {
        type: 'evmMessage',
        message:
          'example.com wants you to sign in with your Ethereum account:\n0x742d35Cc6634C0532925a3b844Bc454e4438f44e\n\nSign in to Example.',
        encoding: 'utf8',
        truncated: false,
      },
    ],
  },
)

export type EvmMessageObservation = Static<typeof EvmMessageObservationSchema>

export const ObservedTypedDataFieldSchema = Type.Object(
  {
    conditionIndex: Type.Integer({
      minimum: 0,
      description: "Zero-based index into the criterion's `conditions`.",
      examples: [1],
    }),
    value: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          "The value at the condition's `path`, as text in the same format as `ObservedArgument.value`. Omitted when the message has no value at that path.",
        examples: ['40'],
      }),
    ),
    truncated: Type.Boolean({
      description: 'Whether `value` was cut to its first 256 characters.',
      examples: [false],
    }),
  },
  {
    ref: 'ObservedTypedDataField',
    additionalProperties: false,
    description: 'The value an `evmTypedDataField` condition read from the typed data message.',
    examples: [{ conditionIndex: 1, value: '40', truncated: false }],
  },
)

export type ObservedTypedDataField = Static<typeof ObservedTypedDataFieldSchema>

export const EvmTypedDataFieldObservationSchema = Type.Object(
  {
    type: Type.Literal('evmTypedDataField', {
      description: 'The criterion type.',
      examples: ['evmTypedDataField'],
    }),
    typesMatched: Type.Boolean({
      description:
        "Whether the message's types matched the criterion's `types`. When `false`, no condition was checked and `fields` is empty.",
      examples: [true],
    }),
    fields: Type.Array(ObservedTypedDataFieldSchema, {
      maxItems: 64,
      description:
        'The fields that decided the criterion. When the criterion is unmet, this is the field of the first failing condition only. When it is met, this is the field of every condition, in `conditions` order.',
    }),
  },
  {
    ref: 'EvmTypedDataFieldObservation',
    additionalProperties: false,
    description:
      "The typed data fields an `evmTypedDataField` criterion compared. The message's types must match the criterion's `types` before any condition is checked.",
    examples: [
      {
        type: 'evmTypedDataField',
        typesMatched: true,
        fields: [{ conditionIndex: 1, value: '40', truncated: false }],
      },
    ],
  },
)

export type EvmTypedDataFieldObservation = Static<typeof EvmTypedDataFieldObservationSchema>

export const EvmTypedDataVerifyingContractObservationSchema = Type.Object(
  {
    type: Type.Literal('evmTypedDataVerifyingContract', {
      description: 'The criterion type.',
      examples: ['evmTypedDataVerifyingContract'],
    }),
    address: Type.Optional(
      Type.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description: "The domain's `verifyingContract`. Omitted when the domain has none.",
        examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
      }),
    ),
  },
  {
    ref: 'EvmTypedDataVerifyingContractObservation',
    additionalProperties: false,
    description:
      'The domain `verifyingContract` an `evmTypedDataVerifyingContract` criterion compared.',
    examples: [
      {
        type: 'evmTypedDataVerifyingContract',
        address: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
      },
    ],
  },
)

export type EvmTypedDataVerifyingContractObservation = Static<
  typeof EvmTypedDataVerifyingContractObservationSchema
>

export const NetUSDChangeObservationSchema = Type.Object(
  {
    type: Type.Literal('netUSDChange', {
      description: 'The criterion type.',
      examples: ['netUSDChange'],
    }),
    skipped: Type.Boolean({
      description:
        'Whether simulation was skipped because the operation targets a testnet. A skipped criterion is treated as met, as in the real operation, and `changeCents` is omitted.',
      examples: [false],
    }),
    changeCents: Type.Optional(
      Type.Integer({
        description:
          "The net USD change, in cents, of the transaction's asset transfers and exposure, as simulated at evaluation time. Present exactly when `skipped` is `false`.",
        examples: [12550],
      }),
    ),
  },
  {
    ref: 'NetUSDChangeObservation',
    additionalProperties: false,
    description: 'The simulated net USD change a `netUSDChange` criterion compared.',
    examples: [{ type: 'netUSDChange', skipped: false, changeCents: 12550 }],
  },
)

export type NetUSDChangeObservation = Static<typeof NetUSDChangeObservationSchema>

export const SolAddressObservationSchema = Type.Object(
  {
    type: Type.Literal('solAddress', {
      description: 'The criterion type.',
      examples: ['solAddress'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description: 'A transfer recipient.',
      }),
      {
        maxItems: 128,
        description:
          'The recipient of each System Program transfer, in instruction order. Empty when the transaction has none.',
        examples: [['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd']],
      },
    ),
  },
  {
    ref: 'SolAddressObservation',
    additionalProperties: false,
    description: 'The native SOL transfer recipients a `solAddress` criterion compared.',
    examples: [{ type: 'solAddress', addresses: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'] }],
  },
)

export type SolAddressObservation = Static<typeof SolAddressObservationSchema>

export const SolValueObservationSchema = Type.Object(
  {
    type: Type.Literal('solValue', { description: 'The criterion type.', examples: ['solValue'] }),
    solValues: Type.Array(
      Type.String({
        pattern: '^[0-9]+$',
        maxLength: 20,
        description: 'A transfer amount in lamports.',
      }),
      {
        maxItems: 128,
        description:
          'The amount of each System Program transfer, in lamports, in instruction order. Empty when the transaction has none.',
        examples: [['1500000000']],
      },
    ),
  },
  {
    ref: 'SolValueObservation',
    additionalProperties: false,
    description: 'The native SOL transfer amounts a `solValue` criterion compared.',
    examples: [{ type: 'solValue', solValues: ['1500000000'] }],
  },
)

export type SolValueObservation = Static<typeof SolValueObservationSchema>

export const SplAddressObservationSchema = Type.Object(
  {
    type: Type.Literal('splAddress', {
      description: 'The criterion type.',
      examples: ['splAddress'],
    }),
    addresses: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description: 'A token transfer recipient.',
      }),
      {
        maxItems: 128,
        description:
          'The recipient of each SPL token transfer, in instruction order. Empty when the transaction has none.',
        examples: [['9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM']],
      },
    ),
  },
  {
    ref: 'SplAddressObservation',
    additionalProperties: false,
    description:
      "The SPL token transfer recipients an `splAddress` criterion compared. For a raw transaction these are the recipients' token accounts (usually associated token accounts), not their wallet addresses. For `sendEndUserSolAsset` they are wallet addresses.",
    examples: [{ type: 'splAddress', addresses: ['9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM'] }],
  },
)

export type SplAddressObservation = Static<typeof SplAddressObservationSchema>

export const SplValueObservationSchema = Type.Object(
  {
    type: Type.Literal('splValue', { description: 'The criterion type.', examples: ['splValue'] }),
    splValues: Type.Array(
      Type.String({
        pattern: '^[0-9]+$',
        maxLength: 20,
        description: 'A transfer amount in atomic units.',
      }),
      {
        maxItems: 128,
        description:
          "The amount of each `TransferChecked` instruction, in the token's atomic units (not scaled by decimals), in instruction order. Empty when the transaction has none.",
        examples: [['1500000']],
      },
    ),
  },
  {
    ref: 'SplValueObservation',
    additionalProperties: false,
    description: 'The SPL token transfer amounts an `splValue` criterion compared.',
    examples: [{ type: 'splValue', splValues: ['1500000'] }],
  },
)

export type SplValueObservation = Static<typeof SplValueObservationSchema>

export const MintAddressObservationSchema = Type.Object(
  {
    type: Type.Literal('mintAddress', {
      description: 'The criterion type.',
      examples: ['mintAddress'],
    }),
    addresses: Type.Array(
      Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$', description: 'A token mint.' }),
      {
        maxItems: 128,
        description:
          'The mint of each SPL token transfer, in instruction order. Empty when the transaction has none.',
        examples: [['EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v']],
      },
    ),
  },
  {
    ref: 'MintAddressObservation',
    additionalProperties: false,
    description: 'The token mints of the SPL token transfers a `mintAddress` criterion compared.',
    examples: [
      { type: 'mintAddress', addresses: ['EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'] },
    ],
  },
)

export type MintAddressObservation = Static<typeof MintAddressObservationSchema>

export const ObservedInstructionSchema = Type.Object(
  {
    index: Type.Integer({
      minimum: 0,
      description: 'Zero-based index of the instruction in the transaction.',
      examples: [1],
    }),
    programId: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The program the instruction invokes.',
      examples: ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
    }),
    instruction: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The instruction name from the IDL. Omitted when no IDL in the criterion decodes the instruction.',
        examples: ['transfer_checked'],
      }),
    ),
    arguments: Type.Array(ObservedArgumentSchema, {
      maxItems: 32,
      description:
        'The decoded arguments, in IDL order. Empty when `instruction` is omitted. Only the first 32 arguments are returned.',
    }),
  },
  {
    ref: 'ObservedInstruction',
    additionalProperties: false,
    description: 'A Solana instruction as decoded by a `solData` criterion.',
    examples: [
      {
        index: 1,
        programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
        instruction: 'transfer_checked',
        arguments: [{ name: 'amount', type: 'u64', value: '2000000', truncated: false }],
      },
    ],
  },
)

export type ObservedInstruction = Static<typeof ObservedInstructionSchema>

export const SolDataObservationSchema = Type.Object(
  {
    type: Type.Literal('solData', { description: 'The criterion type.', examples: ['solData'] }),
    instructions: Type.Array(ObservedInstructionSchema, {
      maxItems: 64,
      description:
        'The instructions that decided the criterion. When the criterion is unmet, this is the first instruction that matched no condition, only. When it is met, this is every instruction, in transaction order.',
    }),
    truncated: Type.Boolean({
      description: 'Whether `instructions` was cut to its first 64 entries.',
      examples: [false],
    }),
  },
  {
    ref: 'SolDataObservation',
    additionalProperties: false,
    description:
      "The instructions a `solData` criterion decoded with the criterion's `idls`. The criterion is met when every instruction matches at least one of its `conditions`.",
    examples: [
      {
        type: 'solData',
        instructions: [
          {
            index: 1,
            programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
            instruction: 'transfer_checked',
            arguments: [
              { name: 'amount', type: 'u64', value: '2000000', truncated: false },
              { name: 'decimals', type: 'u8', value: '6', truncated: false },
            ],
          },
        ],
        truncated: false,
      },
    ],
  },
)

export type SolDataObservation = Static<typeof SolDataObservationSchema>

export const SolMessageObservationSchema = Type.Object(
  {
    type: Type.Literal('solMessage', {
      description: 'The criterion type.',
      examples: ['solMessage'],
    }),
    message: ObservedMessageTextSchema,
    encoding: ObservedMessageEncodingSchema,
    truncated: Type.Boolean({
      description:
        'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
      examples: [false],
    }),
  },
  {
    ref: 'SolMessageObservation',
    additionalProperties: false,
    description:
      "The message a `solMessage` criterion matched its `match` expression against, after decoding the request's base64 `message` when its `encoding` is `base64`.",
    examples: [{ type: 'solMessage', message: 'Hello, world', encoding: 'utf8', truncated: false }],
  },
)

export type SolMessageObservation = Static<typeof SolMessageObservationSchema>

export const ProgramIdObservationSchema = Type.Object(
  {
    type: Type.Literal('programId', {
      description: 'The criterion type.',
      examples: ['programId'],
    }),
    programIds: Type.Array(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description: 'An instruction program ID.',
      }),
      {
        maxItems: 128,
        description: 'The program ID of each instruction, in instruction order.',
        examples: [
          ['11111111111111111111111111111111', 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
        ],
      },
    ),
  },
  {
    ref: 'ProgramIdObservation',
    additionalProperties: false,
    description: 'The instruction program IDs a `programId` criterion compared.',
    examples: [
      {
        type: 'programId',
        programIds: [
          '11111111111111111111111111111111',
          'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
        ],
      },
    ],
  },
)

export type ProgramIdObservation = Static<typeof ProgramIdObservationSchema>

export const SolNetworkObservationSchema = Type.Object(
  {
    type: Type.Literal('solNetwork', {
      description: 'The criterion type.',
      examples: ['solNetwork'],
    }),
    network: Type.Optional(
      Type.String({
        description:
          "The request's `network`. Omitted when the request has none, which no `networks` value matches.",
        examples: ['solana-devnet'],
      }),
    ),
  },
  {
    ref: 'SolNetworkObservation',
    additionalProperties: false,
    description: 'The network a `solNetwork` criterion compared.',
    examples: [{ type: 'solNetwork', network: 'solana-devnet' }],
  },
)

export type SolNetworkObservation = Static<typeof SolNetworkObservationSchema>

export const RateLimitCountUsageSchema = Type.Object(
  {
    type: Type.Literal('count', { description: 'The usage type.', examples: ['count'] }),
    windowCount: Type.Integer({
      minimum: 0,
      description: 'Operations counted in the current `window`.',
      examples: [10],
    }),
    pendingCount: Type.Integer({
      minimum: 0,
      description:
        'Operations added by earlier units of this simulation request. They are not persisted. Always `0` when `evaluatedUnit` is absent.',
      examples: [0],
    }),
  },
  {
    ref: 'RateLimitCountUsage',
    additionalProperties: false,
    description:
      'Operation counts for a `maxCount` criterion. The criterion is met when `windowCount + pendingCount + 1 <= maxCount` and unmet when the sum exceeds `maxCount`, where `1` is this operation.',
    examples: [{ type: 'count', windowCount: 10, pendingCount: 0 }],
  },
)

export type RateLimitCountUsage = Static<typeof RateLimitCountUsageSchema>

export const RateLimitValueUsageSchema = Type.Object(
  {
    type: Type.Literal('value', { description: 'The usage type.', examples: ['value'] }),
    windowCents: Type.Integer({
      minimum: 0,
      description: 'USD value, in cents, counted in the current `window`.',
      examples: [95000],
    }),
    pendingCents: Type.Integer({
      minimum: 0,
      description:
        'USD value, in cents, added by earlier units of this simulation request. It is not persisted. Always `0` when `evaluatedUnit` is absent.',
      examples: [0],
    }),
    operationCents: Type.Integer({
      minimum: 0,
      description: 'The absolute USD value, in cents, of this operation.',
      examples: [12550],
    }),
  },
  {
    ref: 'RateLimitValueUsage',
    additionalProperties: false,
    description:
      'USD totals, in cents, for a `maxValueCents` criterion. The criterion is met when `windowCents + pendingCents + operationCents <= maxValueCents` and unmet when the sum exceeds `maxValueCents`.',
    examples: [{ type: 'value', windowCents: 95000, pendingCents: 0, operationCents: 12550 }],
  },
)

export type RateLimitValueUsage = Static<typeof RateLimitValueUsageSchema>

export const RateLimitUsageSchema = Type.Union(
  [
    Type.Intersect([RateLimitCountUsageSchema, Type.Object({ type: Type.Literal('count') })]),
    Type.Intersect([RateLimitValueUsageSchema, Type.Object({ type: Type.Literal('value') })]),
  ],
  {
    ref: 'RateLimitUsage',
    description:
      'The usage totals the criterion compared, discriminated by `type`: `count` when the criterion sets `maxCount`, `value` when it sets `maxValueCents`.',
    examples: [{ type: 'count', windowCount: 10, pendingCount: 0 }],
  },
)

export type RateLimitUsage = Static<typeof RateLimitUsageSchema>

export const RateLimitingObservationSchema = Type.Object(
  {
    type: Type.Literal('rateLimiting', {
      description: 'The criterion type.',
      examples: ['rateLimiting'],
    }),
    scope: Type.Union([Type.Literal('project'), Type.Literal('end_user')], {
      description:
        'Whose operations the counter totals. `project` counts operations of every account in the project, not only the account in the request. `end_user` counts operations of the end user in the request.',
      examples: ['project'],
    }),
    usage: RateLimitUsageSchema,
  },
  {
    ref: 'RateLimitingObservation',
    additionalProperties: false,
    description:
      'The rate-limit usage a `rateLimiting` criterion compared, read without being consumed. The criterion is met when the projected usage stays within the limit and unmet when it exceeds the limit. Totals can change before a real call.',
    examples: [
      {
        type: 'rateLimiting',
        scope: 'project',
        usage: { type: 'count', windowCount: 10, pendingCount: 0 },
      },
    ],
  },
)

export type RateLimitingObservation = Static<typeof RateLimitingObservationSchema>

export const PolicyCriterionObservationSchema = Type.Union(
  [
    Type.Intersect([EthValueObservationSchema, Type.Object({ type: Type.Literal('ethValue') })]),
    Type.Intersect([
      EvmAddressObservationSchema,
      Type.Object({ type: Type.Literal('evmAddress') }),
    ]),
    Type.Intersect([
      EvmNetworkObservationSchema,
      Type.Object({ type: Type.Literal('evmNetwork') }),
    ]),
    Type.Intersect([EvmDataObservationSchema, Type.Object({ type: Type.Literal('evmData') })]),
    Type.Intersect([
      EvmMessageObservationSchema,
      Type.Object({ type: Type.Literal('evmMessage') }),
    ]),
    Type.Intersect([
      EvmTypedDataFieldObservationSchema,
      Type.Object({ type: Type.Literal('evmTypedDataField') }),
    ]),
    Type.Intersect([
      EvmTypedDataVerifyingContractObservationSchema,
      Type.Object({ type: Type.Literal('evmTypedDataVerifyingContract') }),
    ]),
    Type.Intersect([
      NetUSDChangeObservationSchema,
      Type.Object({ type: Type.Literal('netUSDChange') }),
    ]),
    Type.Intersect([
      SolAddressObservationSchema,
      Type.Object({ type: Type.Literal('solAddress') }),
    ]),
    Type.Intersect([SolValueObservationSchema, Type.Object({ type: Type.Literal('solValue') })]),
    Type.Intersect([
      SplAddressObservationSchema,
      Type.Object({ type: Type.Literal('splAddress') }),
    ]),
    Type.Intersect([SplValueObservationSchema, Type.Object({ type: Type.Literal('splValue') })]),
    Type.Intersect([
      MintAddressObservationSchema,
      Type.Object({ type: Type.Literal('mintAddress') }),
    ]),
    Type.Intersect([SolDataObservationSchema, Type.Object({ type: Type.Literal('solData') })]),
    Type.Intersect([
      SolMessageObservationSchema,
      Type.Object({ type: Type.Literal('solMessage') }),
    ]),
    Type.Intersect([ProgramIdObservationSchema, Type.Object({ type: Type.Literal('programId') })]),
    Type.Intersect([
      SolNetworkObservationSchema,
      Type.Object({ type: Type.Literal('solNetwork') }),
    ]),
    Type.Intersect([
      RateLimitingObservationSchema,
      Type.Object({ type: Type.Literal('rateLimiting') }),
    ]),
  ],
  {
    ref: 'PolicyCriterionObservation',
    description:
      "The value taken from the operation that a criterion was compared against, discriminated by the criterion's `type`. Amounts use the criterion's units: integer strings of base units (wei, lamports, or token atomic units) and USD in integer cents, so a unit mistake in a rule shows as a difference in magnitude. A field is omitted when the operation has no such value; each field says when that happens.\nValues come only from the request, the prepared user operation it names, transaction simulation, and the rate-limit counters the criterion reads. These are never returned: signatures, raw transaction bytes, calldata or instruction data beyond the decoded selector, instruction and arguments, the operations or accounts that make up a rate-limit total, and simulation results other than the net USD change. A string longer than its `maxLength` is cut to its first `maxLength` characters and marked `truncated: true`.",
    examples: [{ type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' }],
  },
)

export type PolicyCriterionObservation = Static<typeof PolicyCriterionObservationSchema>

export const MatchedPolicyRuleSchema = Type.Object(
  {
    policy: EvaluatedPolicySchema,
    ruleIndex: Type.Integer({
      minimum: 0,
      description: "Zero-based index into the policy's `rules`.",
      examples: [1],
    }),
    rule: RuleSchema,
    observations: Type.Optional(
      Type.Array(PolicyCriterionObservationSchema, {
        description:
          'The value each criterion was compared against, index-aligned with `rule.criteria`: `observations[i]` belongs to `rule.criteria[i]` and has the same `type`. Either every criterion has an entry or the field is omitted. Empty when the rule has no criteria.',
      }),
    ),
  },
  {
    ref: 'MatchedPolicyRule',
    description: 'The rule whose action decided the evaluation.',
    examples: [
      {
        policy: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          scope: 'project',
          updatedAt: '2026-09-01T12:00:00Z',
        },
        ruleIndex: 1,
        rule: {
          action: 'reject',
          operation: 'signEvmTransaction',
          criteria: [{ type: 'ethValue', ethValue: '1000000000000000000', operator: '>' }],
        },
        observations: [{ type: 'ethValue', ethValue: '2500000000000000000' }],
      },
    ],
  },
)

export type MatchedPolicyRule = Static<typeof MatchedPolicyRuleSchema>

export const PolicyCriterionSchema = Type.Union(
  [
    Type.Intersect([EthValueCriterionSchema, Type.Object({ type: Type.Literal('ethValue') })]),
    Type.Intersect([EvmAddressCriterionSchema, Type.Object({ type: Type.Literal('evmAddress') })]),
    Type.Intersect([EvmNetworkCriterionSchema, Type.Object({ type: Type.Literal('evmNetwork') })]),
    Type.Intersect([EvmDataCriterionSchema, Type.Object({ type: Type.Literal('evmData') })]),
    Type.Intersect([EvmMessageCriterionSchema, Type.Object({ type: Type.Literal('evmMessage') })]),
    Type.Intersect([
      SignEvmTypedDataFieldCriterionSchema,
      Type.Object({ type: Type.Literal('evmTypedDataField') }),
    ]),
    Type.Intersect([
      SignEvmTypedDataVerifyingContractCriterionSchema,
      Type.Object({ type: Type.Literal('evmTypedDataVerifyingContract') }),
    ]),
    Type.Intersect([
      NetUSDChangeCriterionSchema,
      Type.Object({ type: Type.Literal('netUSDChange') }),
    ]),
    Type.Intersect([SolAddressCriterionSchema, Type.Object({ type: Type.Literal('solAddress') })]),
    Type.Intersect([SolValueCriterionSchema, Type.Object({ type: Type.Literal('solValue') })]),
    Type.Intersect([SplAddressCriterionSchema, Type.Object({ type: Type.Literal('splAddress') })]),
    Type.Intersect([SplValueCriterionSchema, Type.Object({ type: Type.Literal('splValue') })]),
    Type.Intersect([
      MintAddressCriterionSchema,
      Type.Object({ type: Type.Literal('mintAddress') }),
    ]),
    Type.Intersect([SolDataCriterionSchema, Type.Object({ type: Type.Literal('solData') })]),
    Type.Intersect([SolMessageCriterionSchema, Type.Object({ type: Type.Literal('solMessage') })]),
    Type.Intersect([ProgramIdCriterionSchema, Type.Object({ type: Type.Literal('programId') })]),
    Type.Intersect([SolNetworkCriterionSchema, Type.Object({ type: Type.Literal('solNetwork') })]),
  ],
  {
    ref: 'PolicyCriterion',
    description: 'The unmet criterion, exactly as defined in the rule, discriminated by `type`.',
    examples: [
      {
        type: 'evmAddress',
        addresses: ['0x000000000000000000000000000000000000dEaD'],
        operator: 'in',
      },
    ],
  },
)

export type PolicyCriterion = Static<typeof PolicyCriterionSchema>

export const UnmatchedPolicyRuleSchema = Type.Object(
  {
    policy: EvaluatedPolicySchema,
    ruleIndex: Type.Integer({
      minimum: 0,
      description: "Zero-based index into the policy's `rules`.",
      examples: [0],
    }),
    criterionIndex: Type.Integer({
      minimum: 0,
      description: "Zero-based index into the rule's `criteria` of the first unmet criterion.",
      examples: [1],
    }),
    criterion: PolicyCriterionSchema,
    observed: Type.Optional(PolicyCriterionObservationSchema),
  },
  {
    ref: 'UnmatchedPolicyRule',
    description:
      'A rule that targeted the operation but did not match. Criteria are evaluated in order and evaluation stops at the first unmet one, so later criteria were not evaluated. `observed` is present when the service captured the value `criterion` was compared against.',
    examples: [
      {
        policy: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          scope: 'project',
          updatedAt: '2026-09-01T12:00:00Z',
        },
        ruleIndex: 0,
        criterionIndex: 1,
        criterion: {
          type: 'evmAddress',
          addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          operator: 'in',
        },
        observed: { type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' },
      },
    ],
  },
)

export type UnmatchedPolicyRule = Static<typeof UnmatchedPolicyRuleSchema>

export const EvaluatedUnitSchema = Type.Object(
  {
    index: Type.Integer({
      minimum: 0,
      description:
        "Zero-based index of the unit. For user operations, this is the index into the operation's `calls`.",
      examples: [2],
    }),
    count: Type.Integer({
      minimum: 2,
      description: 'The number of units the operation was split into.',
      examples: [3],
    }),
    address: Type.Optional(
      Type.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description: 'The Solana signing account of the unit. Omitted for user operations.',
        examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
      }),
    ),
  },
  {
    ref: 'EvaluatedUnit',
    additionalProperties: false,
    description:
      'The unit this result describes. Present only when the operation was evaluated as more than one unit: one unit per call for user operations, and one unit per signing account for Solana transactions. Each unit is evaluated against the policies separately, and `matchedRule`, `unmatchedRules`, `evaluatedPolicies`, and every observed value describe this unit only. When `action` is `reject`, this is the first unit that was rejected. When `action` is `accept`, every unit was accepted and this is the last one.',
    examples: [{ index: 2, count: 3 }],
  },
)

export type EvaluatedUnit = Static<typeof EvaluatedUnitSchema>

export const PolicySimulationResultSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('accept'), Type.Literal('reject')], {
      description: 'Whether the real operation would be accepted or rejected.',
      examples: ['reject'],
    }),
    reason: Type.Union(
      [
        Type.Literal('rule_accepted'),
        Type.Literal('rule_rejected'),
        Type.Literal('no_rule_matched'),
        Type.Literal('no_rule_for_operation'),
      ],
      {
        description:
          'Why the operation got its `action`. Each value implies exactly one `action`.\nWithin a policy, a matching `reject` rule overrides any matching `accept` rule, regardless of rule order.\nWith `accept`: `rule_accepted` means `matchedRule` matched all of its criteria, its action is `accept`, and no `reject` rule in the same policy matched. `no_rule_for_operation` means no rule targeted the operation, so it was accepted by default.\nWith `reject`: `rule_rejected` means `matchedRule` matched all of its criteria and its action is `reject`, so the rejection is caused by the entire rule. `no_rule_matched` means at least one rule targeted the operation but none matched, so it was rejected by default; `unmatchedRules` shows the criterion that disqualified each one.',
        examples: ['no_rule_matched'],
      },
    ),
    matchedRule: Type.Optional(MatchedPolicyRuleSchema),
    unmatchedRules: Type.Array(UnmatchedPolicyRuleSchema, {
      description:
        'Rules targeting the operation that were evaluated and did not match. Within a policy, `reject` rules are evaluated before `accept` rules, and evaluation stops at `matchedRule`. Rules that were not evaluated are omitted. When there is no `matchedRule`, every rule that targeted the operation appears here. Among matching rules with the same action, the first in policy order is `matchedRule`.',
    }),
    evaluatedPolicies: Type.Array(EvaluatedPolicySchema, {
      description:
        'Policies iterated, in order: the project policy, then the account policy. Evaluation stops at the policy containing `matchedRule`. End-user operations consult only the project policy.',
    }),
    evaluatedUnit: Type.Optional(EvaluatedUnitSchema),
  },
  {
    ref: 'PolicySimulationResult',
    description:
      'The action the real operation would take and why. `matchedRule` is present exactly when `reason` is `rule_accepted` or `rule_rejected`.',
    examples: [
      {
        action: 'reject',
        reason: 'no_rule_matched',
        unmatchedRules: [
          {
            policy: {
              id: '123e4567-e89b-12d3-a456-426614174000',
              scope: 'project',
              updatedAt: '2026-09-01T12:00:00Z',
            },
            ruleIndex: 0,
            criterionIndex: 0,
            criterion: { type: 'ethValue', ethValue: '1', operator: '<=' },
            observed: { type: 'ethValue', ethValue: '500000000000000000' },
          },
        ],
        evaluatedPolicies: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            scope: 'project',
            updatedAt: '2026-09-01T12:00:00Z',
          },
        ],
      },
    ],
  },
)

export type PolicySimulationResult = Static<typeof PolicySimulationResultSchema>

export const PausePolicyRequestSchema = Type.Object(
  {
    resumeAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
        examples: ['2026-09-30T12:00:00Z'],
      }),
    ),
  },
  { ref: 'PausePolicyRequest' },
)

export type PausePolicyRequest = Static<typeof PausePolicyRequestSchema>

export const SolanaAccountSchema = Type.Object(
  {
    address: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded Solana address.',
      examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
    }),
    name: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Solana accounts in the developer's CDP Project.",
        examples: ['my-account'],
      }),
    ),
    policies: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
        {
          description:
            'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
          examples: [['123e4567-e89b-12d3-a456-426614174000']],
        },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO 8601 UTC timestamp at which the account was created.',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO 8601 UTC timestamp at which the account was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      }),
    ),
  },
  { ref: 'SolanaAccount' },
)

export type SolanaAccount = Static<typeof SolanaAccountSchema>

export const ListSolanaTokenBalancesNetworkSchema = Type.Union(
  [Type.Literal('solana'), Type.Literal('solana-devnet')],
  {
    ref: 'ListSolanaTokenBalancesNetwork',
    description: 'The name of the supported Solana networks in human-readable format.',
    examples: ['solana'],
  },
)

export type ListSolanaTokenBalancesNetwork = Static<typeof ListSolanaTokenBalancesNetworkSchema>

export const SolanaTokenAmountSchema = Type.Object(
  {
    amount: Type.String({
      pattern: '^[0-9]+$',
      description:
        "The amount is denominated in the smallest indivisible unit of the token. For SOL, the smallest indivisible unit is lamports (10^-9 SOL). For SPL tokens, the smallest unit is defined by the token's decimals configuration.",
      examples: ['1250000000'],
    }),
    decimals: Type.Integer({
      description:
        "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- For native SOL, `decimals` is 9 (1 SOL = 10^9 lamports). - For SPL tokens, `decimals` is defined in the token's mint configuration.",
      examples: [9],
    }),
  },
  {
    ref: 'SolanaTokenAmount',
    description: 'Amount of a given Solana token.',
    examples: [{ amount: '1250000000', decimals: 9 }],
  },
)

export type SolanaTokenAmount = Static<typeof SolanaTokenAmountSchema>

export const SolanaTokenSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of this token (ex: SOL, USDC, RAY).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor the native SOL token, this symbol is "SOL". For SPL tokens, this symbol is defined in the token\'s metadata.\nNot all tokens have a symbol. This field will only be populated when the token has metadata available.',
        examples: ['SOL'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this token (ex: "Solana", "USD Coin", "Raydium").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor the native SOL token, this name is "Solana". For SPL tokens, this name is defined in the token\'s metadata.\nNot all tokens have a name. This field will only be populated when the token has metadata available.',
        examples: ['Solana'],
      }),
    ),
    mintAddress: Type.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description:
        'The mint address of the token.\nFor native SOL, the mint address is `So11111111111111111111111111111111111111111`. For SPL tokens, this is the mint address where the token is defined.',
      examples: ['So11111111111111111111111111111111111111111'],
    }),
  },
  {
    ref: 'SolanaToken',
    description:
      'General information about a Solana token. Includes the mint address, and other identifying information.',
    examples: [
      { symbol: 'SOL', name: 'Solana', mintAddress: 'So11111111111111111111111111111111111111111' },
    ],
  },
)

export type SolanaToken = Static<typeof SolanaTokenSchema>

export const SolanaTokenBalanceSchema = Type.Object(
  { amount: SolanaTokenAmountSchema, token: SolanaTokenSchema },
  { ref: 'SolanaTokenBalance' },
)

export type SolanaTokenBalance = Static<typeof SolanaTokenBalanceSchema>

export const OnchainDataQuerySchema = Type.Object(
  {
    sql: Type.String({
      minLength: 1,
      maxLength: 100000,
      description: 'SQL query to execute against the indexed blockchain data.',
      examples: [
        'SELECT block_number, transaction_hash FROM base.transactions WHERE block_number > 1000000 LIMIT 10',
      ],
    }),
    cache: Type.Optional(
      Type.Object(
        {
          maxAgeMs: Type.Optional(
            Type.Integer({
              minimum: 500,
              maximum: 900000,
              description:
                'The maximum tolerable staleness of the query result cache in milliseconds. If a previous execution result of an identical query is older than this age, the query will be re-executed. If the data is less than this age, the result will be returned from cache.',
              examples: [1000],
              default: 500,
            }),
          ),
        },
        {
          description:
            'Enables control over how often queries need to be fully re-executed on the backing store.\nThis can be useful in scenarios where API calls might be made frequently, API latency is critical, and some freshness lag (ex: 750ms, 2s, 5s) is tolerable.\nBy default, each query result is returned from cache so long as the result is from an identical query and less than 500ms old. This freshness tolerance can be modified upwards, to a maximum of 900000ms (i.e. 900s, 15m).\n',
          examples: [{ maxAgeMs: 1000 }],
        },
      ),
    ),
  },
  {
    ref: 'OnchainDataQuery',
    description: 'Request to execute a SQL query against indexed blockchain data.',
  },
)

export type OnchainDataQuery = Static<typeof OnchainDataQuerySchema>

export const OnchainDataResultSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(
        Type.Any({
          description: 'Row data with column names as keys.',
          examples: [
            {
              event_signature: 'Transfer(address,address,uint256)',
              from: '0x1234567890abcdef',
              to: '0x1234567890abcdef',
              amount: 1000000000000000000,
            },
          ],
        }),
        {
          description: 'Query result as an array of objects representing rows.',
          examples: [
            [
              {
                event_signature: 'Transfer(address,address,uint256)',
                from: '0x1234567890abcdef',
                to: '0x1234567890abcdef',
                amount: 1000000000000000000,
              },
              {
                event_signature: 'Transfer(address,address,uint256)',
                from: '0x1234567890abcdef',
                to: '0x1234567890abcdef',
                amount: 2000000000000000000,
              },
            ],
          ],
        },
      ),
    ),
    schema: Type.Optional(
      Type.Object(
        {
          columns: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  name: Type.Optional(Type.String({ description: 'Column name.' })),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('String'),
                        Type.Literal('UInt8'),
                        Type.Literal('UInt16'),
                        Type.Literal('UInt32'),
                        Type.Literal('UInt64'),
                        Type.Literal('UInt128'),
                        Type.Literal('UInt256'),
                        Type.Literal('Int8'),
                        Type.Literal('Int16'),
                        Type.Literal('Int32'),
                        Type.Literal('Int64'),
                        Type.Literal('Int128'),
                        Type.Literal('Int256'),
                        Type.Literal('Float32'),
                        Type.Literal('Float64'),
                        Type.Literal('Bool'),
                        Type.Literal('Date'),
                        Type.Literal('DateTime'),
                        Type.Literal('DateTime64'),
                        Type.Literal('UUID'),
                      ],
                      { description: 'Column data type (ClickHouse types).' },
                    ),
                  ),
                },
                {
                  examples: [
                    {
                      name: 'event_signature',
                      type: 'String',
                      description: 'The signature of the event.',
                    },
                  ],
                },
              ),
              { description: 'Column definitions.' },
            ),
          ),
        },
        {
          description:
            'Schema information for the query result. This is a derived schema from the query result, so types may not match the underlying table.\n',
          examples: [
            {
              columns: [
                { name: 'block_number', type: 'UInt64' },
                { name: 'transaction_hash', type: 'String' },
              ],
            },
          ],
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          cached: Type.Optional(
            Type.Boolean({
              description: 'Whether the result was served from the query result cache.',
              examples: [false],
            }),
          ),
          executionTimestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'When the query result was executed against the backing store in RFC 3339 format.',
              examples: ['2025-01-01T00:00:00.000Z'],
            }),
          ),
          executionTimeMs: Type.Optional(
            Type.Integer({ description: 'Query execution time in milliseconds.', examples: [145] }),
          ),
          rowCount: Type.Optional(
            Type.Integer({ description: 'Number of rows returned.', examples: [2] }),
          ),
        },
        {
          description: 'Metadata about query execution.',
          examples: [
            {
              cached: false,
              executionTimestamp: '2025-01-01T00:00:00.000Z',
              executionTimeMs: 145,
              rowCount: 2,
            },
          ],
        },
      ),
    ),
  },
  { ref: 'OnchainDataResult', description: 'Result of executing a SQL query.' },
)

export type OnchainDataResult = Static<typeof OnchainDataResultSchema>

export const OnchainDataColumnSchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Column name.', examples: ['event_signature'] }),
    ),
    type: Type.Optional(Type.String({ description: 'Column data type.', examples: ['String'] })),
    nullable: Type.Optional(
      Type.Boolean({
        description: 'Whether this column can contain NULL values.',
        examples: [false],
      }),
    ),
    description: Type.Optional(DescriptionSchema),
    indexOrder: Type.Optional(
      Type.Integer({
        description:
          'The order of the column in the index. A lower number means the column is more important for the index and should be first in the query.',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'OnchainDataColumnSchema',
    description: 'Schema definition for a table column.',
    examples: [
      {
        name: 'event_signature',
        type: 'String',
        nullable: false,
        description: 'The signature of the decoded event log.',
        indexOrder: 0,
      },
    ],
  },
)

export type OnchainDataColumnSchema = Static<typeof OnchainDataColumnSchemaSchema>

export const OnchainDataTableSchemaSchema = Type.Object(
  {
    database: Type.Optional(
      Type.String({
        description: 'The blockchain network database this table belongs to.',
        examples: ['base'],
      }),
    ),
    table: Type.Optional(Type.String({ description: 'Table name.', examples: ['events'] })),
    columns: Type.Optional(
      Type.Array(OnchainDataColumnSchemaSchema, {
        description: 'Column definitions for this table.',
        examples: [
          [
            {
              name: 'event_signature',
              type: 'String',
              nullable: false,
              description: 'The signature of the decoded event log.',
              indexOrder: 0,
            },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'OnchainDataTableSchema',
    description: 'Schema definition for a data table.',
    examples: [
      {
        database: 'base',
        table: 'events',
        columns: [
          {
            name: 'event_signature',
            type: 'String',
            nullable: false,
            description: 'The signature of the decoded event log.',
            indexOrder: 0,
          },
          {
            name: 'address',
            type: 'String',
            nullable: false,
            description: 'The address of the smart contract that emitted the event log.',
            indexOrder: 1,
          },
        ],
      },
    ],
  },
)

export type OnchainDataTableSchema = Static<typeof OnchainDataTableSchemaSchema>

export const OnchainDataSchemaResponseSchema = Type.Object(
  {
    tables: Type.Optional(
      Type.Array(OnchainDataTableSchemaSchema, {
        description: 'List of available tables.',
        examples: [
          [
            {
              database: 'base',
              table: 'events',
              columns: [
                {
                  name: 'event_signature',
                  type: 'String',
                  nullable: false,
                  description: 'The signature of the decoded event log.',
                  indexOrder: 0,
                },
              ],
            },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'OnchainDataSchemaResponse',
    description: 'Schema information for available blockchain data tables.',
  },
)

export type OnchainDataSchemaResponse = Static<typeof OnchainDataSchemaResponseSchema>

export const AccountTokenAddressesResponseSchema = Type.Object(
  {
    accountAddress: Type.Optional(
      Type.String({
        description: 'The account address that was queried.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    ),
    tokenAddresses: Type.Optional(
      Type.Array(
        Type.String({ pattern: '^0x[0-9a-fA-F]{40}$', description: 'Token contract address.' }),
        {
          description: 'List of token contract addresses that the account has received.',
          examples: [
            [
              '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              '0x4200000000000000000000000000000000000006',
              '0x0000000000000000000000000000000000000000',
            ],
          ],
        },
      ),
    ),
    totalCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Total number of unique token addresses discovered.',
        examples: [15],
      }),
    ),
  },
  {
    ref: 'AccountTokenAddressesResponse',
    description: 'Response containing token addresses that an account has received.',
  },
)

export type AccountTokenAddressesResponse = Static<typeof AccountTokenAddressesResponseSchema>

export const OnchainActivityWebhookResponseLabelsSchema = Type.Object(
  {
    network: Type.Union([Type.Literal('base-mainnet'), Type.Literal('base-sepolia')], {
      description: 'Blockchain network being monitored.',
      examples: ['base-mainnet'],
    }),
    contract_address: Type.String({
      description: 'Smart contract address being monitored.',
      examples: ['0xcd1f9777571493aeacb7eae45cd30a226d3e612d'],
    }),
    event_name: Type.Optional(
      Type.String({
        description: 'Decoded contract event name being matched.',
        examples: ['Burn'],
      }),
    ),
    event_signature: Type.Optional(
      Type.String({
        description: 'Canonical event signature being matched.',
        examples: ['Transfer(address,address,uint256)'],
      }),
    ),
    transaction_from: Type.Optional(
      Type.String({
        description: 'Transaction sender address being matched.',
        examples: ['0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD'],
      }),
    ),
    transaction_to: Type.Optional(
      Type.String({
        description: 'Transaction recipient address being matched.',
        examples: ['0x61040E143A77F165Ba44543AF4A079F2C809D14b'],
      }),
    ),
  },
  {
    ref: 'OnchainActivityWebhookResponseLabels',
    additionalProperties: false,
    patternProperties: {
      '^params\\.': Type.String({ description: 'Event parameter value being matched.' }),
    },
    description: 'Effective labels returned for `onchain.activity.detected` subscriptions.',
  },
)

export type OnchainActivityWebhookResponseLabels = Static<
  typeof OnchainActivityWebhookResponseLabelsSchema
>

export const WalletActivityDetectedWebhookResponseLabelsSchema = Type.Union(
  [Type.Any(), Type.Any()],
  {
    ref: 'WalletActivityDetectedWebhookResponseLabels',
    description: 'Effective labels returned for `wallet.activity.detected` subscriptions.',
  },
)

export type WalletActivityDetectedWebhookResponseLabels = Static<
  typeof WalletActivityDetectedWebhookResponseLabelsSchema
>

export const WalletActivityMultiWebhookResponseLabelsSchema = Type.Object(
  {
    network: Type.Union([Type.Literal('base-mainnet'), Type.Literal('base-sepolia')], {
      description: 'Blockchain network being monitored.',
      examples: ['base-mainnet'],
    }),
    wallet_addresses: Type.String({
      description: 'Comma-separated EVM wallet addresses being monitored.',
      examples: ['0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd'],
    }),
  },
  {
    ref: 'WalletActivityMultiWebhookResponseLabels',
    additionalProperties: false,
    description: 'Effective labels returned for `wallet.activity.multi` subscriptions.',
  },
)

export type WalletActivityMultiWebhookResponseLabels = Static<
  typeof WalletActivityMultiWebhookResponseLabelsSchema
>

export const HealthServiceSchema = Type.Union(
  [Type.Literal('payments_acceptance'), Type.Literal('webhooks')],
  {
    ref: 'HealthService',
    description: 'A CDP service whose health and maintenance status are tracked here.',
    examples: ['payments_acceptance'],
  },
)

export type HealthService = Static<typeof HealthServiceSchema>

export const HealthWebhookResponseLabelsSchema = Type.Object(
  { service: HealthServiceSchema },
  {
    ref: 'HealthWebhookResponseLabels',
    additionalProperties: false,
    description: 'Effective labels returned for `health.*` subscriptions.',
  },
)

export type HealthWebhookResponseLabels = Static<typeof HealthWebhookResponseLabelsSchema>

export const EntityWebhookResponseLabelsSchema = Type.Object(
  {
    entity: Type.String({
      description: 'Authenticated entity that owns the subscription.',
      examples: ['entity_123e4567-e89b-12d3-a456-426614174000'],
    }),
  },
  {
    ref: 'EntityWebhookResponseLabels',
    additionalProperties: false,
    description: 'Server-injected labels returned for entity-scoped subscriptions.',
  },
)

export type EntityWebhookResponseLabels = Static<typeof EntityWebhookResponseLabelsSchema>

export const UserWebhookResponseLabelsSchema = Type.Object(
  {
    user_uuid: Type.String({
      description: 'Authenticated user whose events are delivered.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    sandbox: Type.Union([Type.Literal('true'), Type.Literal('false')], {
      description:
        'Stringified boolean indicating whether the subscription receives sandbox user events.',
      examples: ['false'],
    }),
  },
  {
    ref: 'UserWebhookResponseLabels',
    additionalProperties: false,
    description:
      'Labels returned for user-scoped subscriptions, including the server-injected user UUID.',
  },
)

export type UserWebhookResponseLabels = Static<typeof UserWebhookResponseLabelsSchema>

export const ProjectWebhookResponseLabelsSchema = Type.Object(
  {
    project: Type.String({
      description: 'Authenticated project that owns the subscription.',
      examples: ['project_123e4567-e89b-12d3-a456-426614174000'],
    }),
  },
  {
    ref: 'ProjectWebhookResponseLabels',
    additionalProperties: false,
    description: 'Server-injected labels returned for project-scoped subscriptions.',
  },
)

export type ProjectWebhookResponseLabels = Static<typeof ProjectWebhookResponseLabelsSchema>

export const WebhookDescriptionSchema = Type.String({
  ref: 'WebhookDescription',
  minLength: 0,
  maxLength: 100,
  description:
    'A human-readable description of the webhook subscription.\nMust be at most 100 characters.\n',
  examples: ['Subscription for token transfer events'],
})

export type WebhookDescription = Static<typeof WebhookDescriptionSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('onchain.activity.detected'),
    Type.Literal('wallet.activity.detected'),
    Type.Literal('wallet.activity.multi'),
    Type.Literal('wallet.transaction.created'),
    Type.Literal('wallet.transaction.signed'),
    Type.Literal('wallet.transaction.broadcast'),
    Type.Literal('wallet.transaction.replaced'),
    Type.Literal('wallet.transaction.pending'),
    Type.Literal('wallet.transaction.confirmed'),
    Type.Literal('wallet.transaction.failed'),
    Type.Literal('wallet.delegation.created'),
    Type.Literal('wallet.delegation.revoked'),
    Type.Literal('wallet.typed_data.signed'),
    Type.Literal('wallet.message.signed'),
    Type.Literal('wallet.hash.signed'),
    Type.Literal('payments.transfers.quoted'),
    Type.Literal('payments.transfers.processing'),
    Type.Literal('payments.transfers.completed'),
    Type.Literal('payments.transfers.failed'),
    Type.Literal('payments.transfers.expired'),
    Type.Literal('payments.transfers.travel_rule_incomplete'),
    Type.Literal('payments.transfers.travel_rule_completed'),
    Type.Literal('payments.deposit_destinations.initiated'),
    Type.Literal('payments.deposit_destinations.activated'),
    Type.Literal('payments.deposit_destinations.deactivated'),
    Type.Literal('onramp.transaction.created'),
    Type.Literal('onramp.transaction.updated'),
    Type.Literal('onramp.transaction.success'),
    Type.Literal('onramp.transaction.failed'),
    Type.Literal('offramp.transaction.created'),
    Type.Literal('offramp.transaction.updated'),
    Type.Literal('offramp.transaction.success'),
    Type.Literal('offramp.transaction.failed'),
    Type.Literal('acceptance.payment_session.created'),
    Type.Literal('acceptance.payment_session.canceled'),
    Type.Literal('acceptance.payment_session.authorization_pending'),
    Type.Literal('acceptance.payment_session.authorization_succeeded'),
    Type.Literal('acceptance.payment_session.authorization_failed'),
    Type.Literal('acceptance.payment_session.capture_pending'),
    Type.Literal('acceptance.payment_session.capture_succeeded'),
    Type.Literal('acceptance.payment_session.capture_failed'),
    Type.Literal('acceptance.payment_session.refund_pending'),
    Type.Literal('acceptance.payment_session.refund_succeeded'),
    Type.Literal('acceptance.payment_session.refund_failed'),
    Type.Literal('acceptance.payment_session.void_pending'),
    Type.Literal('acceptance.payment_session.void_succeeded'),
    Type.Literal('acceptance.payment_session.void_failed'),
    Type.Literal('acceptance.mandate.created'),
    Type.Literal('acceptance.mandate.canceled'),
    Type.Literal('acceptance.mandate.approval_initiated'),
    Type.Literal('acceptance.mandate.approval_succeeded'),
    Type.Literal('acceptance.mandate.approval_failed'),
    Type.Literal('acceptance.mandate.revocation_initiated'),
    Type.Literal('acceptance.mandate.revocation_succeeded'),
    Type.Literal('acceptance.mandate.revocation_failed'),
    Type.Literal('acceptance.disbursement.pending'),
    Type.Literal('acceptance.disbursement.succeeded'),
    Type.Literal('acceptance.disbursement.failed'),
    Type.Literal('acceptance.top_up_link.created'),
    Type.Literal('acceptance.top_up_link.funds_added'),
    Type.Literal('health.status.updated'),
    Type.Literal('health.maintenance.scheduled'),
    Type.Literal('health.maintenance.started'),
    Type.Literal('health.maintenance.completed'),
    Type.Literal('health.maintenance.canceled'),
    Type.Literal('customers.capability.changed'),
    Type.Literal('customers.customer.deleted'),
    Type.Literal('customers.requirement.changed'),
  ],
  {
    ref: 'EventType',
    description:
      'A webhook event type identifier following dot-separated format:\n`<domain>.<entity>.<verb>` (e.g., "onchain.activity.detected").\n',
    examples: ['onchain.activity.detected'],
  },
)

export type EventType = Static<typeof EventTypeSchema>

export const WebhookTargetSchema = Type.Object(
  {
    url: UrlSchema,
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional headers to include in webhook requests.',
        examples: [{ Authorization: 'Bearer token123', 'Content-Type': 'application/json' }],
      }),
    ),
  },
  {
    ref: 'WebhookTarget',
    description:
      'Target configuration for webhook delivery.\nSpecifies the destination URL and any custom headers to include in webhook requests.\n',
    examples: [
      {
        url: 'https://api.example.com/webhooks',
        headers: { Authorization: 'Bearer token123', 'Content-Type': 'application/json' },
      },
    ],
  },
)

export type WebhookTarget = Static<typeof WebhookTargetSchema>

export const WebhookResponseLabelsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'WebhookResponseLabels',
  description:
    'Effective filters stored on the webhook subscription. The response includes\nclient-supplied labels plus labels defaulted or injected by the server.\n\n* `onchain.activity.detected`, `wallet.activity.detected`, and `wallet.activity.multi`\n  include `network`. It defaults to `base-mainnet` when omitted from the request.\n* `wallet.activity.multi` includes the requested comma-separated `wallet_addresses`.\n* `health.*` includes the requested `service`.\n* Project-scoped events include the authenticated `project`.\n* Entity-scoped events include the authenticated `entity`.\n* User-scoped events include the authenticated `user_uuid` and a `sandbox` value.\n',
  examples: [
    {
      network: 'base-mainnet',
      contract_address: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
      event_name: 'Burn',
    },
    { network: 'base-mainnet', 'params.from': '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD' },
    { network: 'base-mainnet', wallet_addresses: '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd' },
    { service: 'webhooks' },
    { project: 'project_123e4567-e89b-12d3-a456-426614174000' },
    { entity: 'entity_123e4567-e89b-12d3-a456-426614174000' },
    { user_uuid: '123e4567-e89b-12d3-a456-426614174000', sandbox: 'false' },
  ],
})

export type WebhookResponseLabels = Static<typeof WebhookResponseLabelsSchema>

export const WebhookSubscriptionResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the subscription was created.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the subscription was last updated.',
        examples: ['2025-01-16T14:00:00Z'],
      }),
    ),
    description: Type.Optional(WebhookDescriptionSchema),
    eventTypes: Type.Array(EventTypeSchema, {
      description:
        'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\n',
      examples: [['onchain.activity.detected']],
    }),
    isEnabled: Type.Boolean({
      description: 'Whether the subscription is enabled.',
      examples: [true],
    }),
    metadata: Type.Optional(
      Type.Intersect(
        [
          MetadataSchema,
          Type.Object({
            secret: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  'Use the root-level `secret` field instead. Maintained for backward compatibility only.',
                examples: ['123e4567-e89b-12d3-a456-426614174000'],
                deprecated: true,
              }),
            ),
          }),
        ],
        {
          description: 'Additional metadata for the subscription.',
          examples: [{ secret: '123e4567-e89b-12d3-a456-426614174000' }],
        },
      ),
    ),
    secret: Type.String({
      format: 'uuid',
      description: 'Secret for webhook signature validation.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    subscriptionId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the subscription.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    target: WebhookTargetSchema,
    labels: Type.Optional(WebhookResponseLabelsSchema),
  },
  {
    ref: 'WebhookSubscriptionResponse',
    if: Type.Object({ eventTypes: Type.Optional(Type.Any()) }),
    then: Type.Object({ labels: OnchainActivityWebhookResponseLabelsSchema }),
    else: Type.Any(),
    description: 'Response containing webhook subscription details.',
    examples: [
      {
        subscriptionId: '123e4567-e89b-12d3-a456-426614174000',
        eventTypes: ['onchain.activity.detected'],
        isEnabled: true,
        labels: {
          contract_address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
          event_name: 'Transfer',
          network: 'base-mainnet',
          transaction_to: '0xf5042e6ffac5a625d4e7848e0b01373d8eb9e222',
        },
        description: 'USDC Transfer events to specific address.',
        createdAt: '2025-11-12T09:19:52.051Z',
        updatedAt: '2025-11-13T11:30:00.000Z',
        metadata: { secret: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' },
        secret: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        target: { url: 'https://api.example.com/webhooks' },
      },
    ],
  },
)

export type WebhookSubscriptionResponse = Static<typeof WebhookSubscriptionResponseSchema>

export const WebhookSubscriptionListResponseSchema = Type.Intersect(
  [
    Type.Object(
      {
        subscriptions: Type.Array(WebhookSubscriptionResponseSchema, {
          description: 'The list of webhook subscriptions.',
        }),
      },
      { description: 'Response containing a list of webhook subscriptions.' },
    ),
    ListResponseSchema,
  ],
  { ref: 'WebhookSubscriptionListResponse' },
)

export type WebhookSubscriptionListResponse = Static<typeof WebhookSubscriptionListResponseSchema>

export const OnchainActivityWebhookLabelsSchema = Type.Object(
  {
    network: Type.Optional(
      Type.Union([Type.Literal('base-mainnet'), Type.Literal('base-sepolia')], {
        description: 'Blockchain network to monitor.',
        examples: ['base-mainnet'],
      }),
    ),
    contract_address: Type.String({
      description: 'Smart contract address to monitor.',
      examples: ['0xcd1f9777571493aeacb7eae45cd30a226d3e612d'],
    }),
    event_name: Type.Optional(
      Type.String({ description: 'Decoded contract event name to match.', examples: ['Burn'] }),
    ),
    event_signature: Type.Optional(
      Type.String({
        description: 'Canonical event signature to match.',
        examples: ['Transfer(address,address,uint256)'],
      }),
    ),
    transaction_from: Type.Optional(
      Type.String({
        description: 'Transaction sender address to match.',
        examples: ['0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD'],
      }),
    ),
    transaction_to: Type.Optional(
      Type.String({
        description: 'Transaction recipient address to match.',
        examples: ['0x61040E143A77F165Ba44543AF4A079F2C809D14b'],
      }),
    ),
  },
  {
    ref: 'OnchainActivityWebhookLabels',
    additionalProperties: false,
    maxProperties: 20,
    patternProperties: {
      '^params\\.': Type.String({ description: 'Event parameter value to match.' }),
    },
    description: 'Labels accepted for `onchain.activity.detected` subscriptions.',
    examples: [
      {
        network: 'base-mainnet',
        contract_address: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
        event_name: 'Burn',
      },
    ],
  },
)

export type OnchainActivityWebhookLabels = Static<typeof OnchainActivityWebhookLabelsSchema>

export const WalletActivityDetectedWebhookLabelsSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'WalletActivityDetectedWebhookLabels',
  description: 'Labels accepted for `wallet.activity.detected` subscriptions.',
  examples: [
    { network: 'base-mainnet', 'params.from': '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD' },
  ],
})

export type WalletActivityDetectedWebhookLabels = Static<
  typeof WalletActivityDetectedWebhookLabelsSchema
>

export const WalletActivityMultiWebhookLabelsSchema = Type.Object(
  {
    network: Type.Optional(
      Type.Union([Type.Literal('base-mainnet'), Type.Literal('base-sepolia')], {
        description: 'Blockchain network to monitor.',
        examples: ['base-mainnet'],
      }),
    ),
    wallet_addresses: Type.String({
      pattern: '^0x[0-9a-fA-F]{40}(,0x[0-9a-fA-F]{40})*$',
      minLength: 42,
      maxLength: 4299,
      description:
        'Comma-separated EVM wallet addresses to monitor. Each address must be `0x`-prefixed and contain 40 hexadecimal characters. Maximum 100 addresses.',
      examples: [
        '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd,0x61040e143a77f165ba44543af4a079f2c809d14b',
      ],
    }),
  },
  {
    ref: 'WalletActivityMultiWebhookLabels',
    additionalProperties: false,
    maxProperties: 20,
    description: 'Labels accepted for `wallet.activity.multi` subscriptions.',
    examples: [
      { network: 'base-mainnet', wallet_addresses: '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd' },
    ],
  },
)

export type WalletActivityMultiWebhookLabels = Static<typeof WalletActivityMultiWebhookLabelsSchema>

export const HealthWebhookLabelsSchema = Type.Object(
  { service: HealthServiceSchema },
  {
    ref: 'HealthWebhookLabels',
    additionalProperties: false,
    maxProperties: 20,
    description: 'Labels accepted for `health.*` subscriptions.',
    examples: [{ service: 'webhooks' }],
  },
)

export type HealthWebhookLabels = Static<typeof HealthWebhookLabelsSchema>

export const UserWebhookLabelsSchema = Type.Object(
  {
    sandbox: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether to receive sandbox events. Defaults to `"false"` when omitted.',
        examples: ['true'],
      }),
    ),
  },
  {
    ref: 'UserWebhookLabels',
    additionalProperties: false,
    description:
      "Labels accepted for `payment_link.*`, `invoicing.*`, and `checkout.*` subscriptions.\nOmit labels or use an empty object to receive production events by default.\nThe `sandbox` label must be supplied if you'd like to receive sandbox events.\n",
    examples: [{ sandbox: 'true' }],
  },
)

export type UserWebhookLabels = Static<typeof UserWebhookLabelsSchema>

export const WebhookMetadataSchema = Type.Record(
  Type.String(),
  Type.String({ minLength: 1, maxLength: 50 }),
  {
    ref: 'WebhookMetadata',
    maxProperties: 10,
    propertyNames: Type.String({ minLength: 1, maxLength: 50 }),
    description:
      'Optional subscription metadata. Up to 10 key/value pairs may be provided. Keys and values must each contain between 1 and 50 characters.',
    examples: [{ foo: 'bar', baz: 'qux' }],
  },
)

export type WebhookMetadata = Static<typeof WebhookMetadataSchema>

export const WebhookRequestLabelsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'WebhookRequestLabels',
  description:
    "String-valued filters supplied when creating or updating a webhook subscription.\nThe subscription's `eventTypes` determine whether labels are required and which\nlabel keys are accepted. A subscription accepts at most 20 client-supplied labels.\n\n#### Label Behavior\n\nAn event must match ALL labels to fire to your subscription `targetURL`. When multiple labels are supplied, the event must match ALL labels to fire to your subscription `targetURL`.\n",
  examples: [
    {
      network: 'base-mainnet',
      contract_address: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
      event_name: 'Burn',
    },
    {
      network: 'base-mainnet',
      contract_address: '0xbac4a9428ea707c51f171ed9890c3c2fa810305d',
      event_name: 'PriceUpdated',
    },
    {
      network: 'base-mainnet',
      contract_address: '0x45c6e6a47a711b14d8357d5243f46704904578e3',
      event_name: 'Deposit',
    },
  ],
})

export type WebhookRequestLabels = Static<typeof WebhookRequestLabelsSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WebhookSubscriptionRequestSchema = Type.Object(
  {
    description: Type.Optional(WebhookDescriptionSchema),
    eventTypes: Type.Array(EventTypeSchema, {
      description:
        'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\nThe subscription will only receive events matching these types AND the label filter(s).\n',
      examples: [['onchain.activity.detected']],
    }),
    isEnabled: Type.Boolean({
      description: 'Whether the subscription is enabled.',
      examples: [true],
    }),
    target: WebhookTargetSchema,
    metadata: Type.Optional(WebhookMetadataSchema),
    labels: Type.Optional(WebhookRequestLabelsSchema),
  },
  {
    ref: 'WebhookSubscriptionRequest',
    if: Type.Object({ eventTypes: Type.Optional(Type.Any()) }),
    then: Type.Object({ labels: OnchainActivityWebhookLabelsSchema }),
    else: Type.Any(),
    description:
      'Request to create a new webhook subscription with support for multi-label filtering.\n',
  },
)

export type WebhookSubscriptionRequest = Static<typeof WebhookSubscriptionRequestSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WebhookSubscriptionUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(WebhookDescriptionSchema),
    eventTypes: Type.Array(EventTypeSchema, {
      description:
        'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
      examples: [['onchain.activity.detected']],
    }),
    isEnabled: Type.Boolean({
      description: 'Whether the subscription is enabled.',
      examples: [false],
    }),
    target: WebhookTargetSchema,
    metadata: Type.Optional(WebhookMetadataSchema),
    labels: Type.Optional(WebhookRequestLabelsSchema),
  },
  {
    ref: 'WebhookSubscriptionUpdateRequest',
    if: Type.Object({ eventTypes: Type.Optional(Type.Any()) }),
    then: Type.Object({ labels: OnchainActivityWebhookLabelsSchema }),
    else: Type.Any(),
    description: 'Request to update an existing webhook subscription.\n',
  },
)

export type WebhookSubscriptionUpdateRequest = Static<typeof WebhookSubscriptionUpdateRequestSchema>

export const WebhookEventResponseDetailSchema = Type.Object(
  {
    httpCode: Type.Optional(
      Type.Integer({
        description: 'HTTP status code returned by the webhook target.',
        examples: [200],
      }),
    ),
    elapsedTimeMs: Type.Optional(
      Type.Integer({
        description: 'Round-trip time of the webhook delivery in milliseconds.',
        examples: [142],
      }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'Response body returned by the webhook target.',
        examples: ['ok'],
      }),
    ),
    errorName: Type.Optional(
      Type.String({
        description: 'Error name if the delivery failed (e.g., timeout, connection_refused).',
        examples: ['timeout'],
      }),
    ),
  },
  {
    ref: 'WebhookEventResponseDetail',
    description: 'Details of the HTTP response received from the webhook target.',
    examples: [{ httpCode: 200, elapsedTimeMs: 142, body: 'ok' }],
  },
)

export type WebhookEventResponseDetail = Static<typeof WebhookEventResponseDetailSchema>

export const WebhookEventResponseSchema = Type.Object(
  {
    eventId: Type.String({
      description: 'Unique identifier for the webhook event.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    eventTypeName: Type.String({
      description: 'The type of event that was delivered (e.g., "onchain.activity.detected").',
      examples: ['onchain.activity.detected'],
    }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('processing'),
        Type.Literal('succeeded'),
        Type.Literal('failed'),
        Type.Literal('retrying'),
      ],
      { description: 'Current delivery status of the event.', examples: ['succeeded'] },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event delivery attempt was created.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    succeededAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when the event was successfully delivered. Only present if status is "succeeded".',
        examples: ['2025-01-15T10:30:02Z'],
      }),
    ),
    retryCount: Type.Integer({
      description: 'Number of delivery retry attempts so far.',
      examples: [0],
    }),
    response: Type.Optional(WebhookEventResponseDetailSchema),
  },
  {
    ref: 'WebhookEventResponse',
    description: 'Details of a webhook event delivery attempt for a subscription.',
    examples: [
      {
        eventId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        eventTypeName: 'onchain.activity.detected',
        status: 'succeeded',
        createdAt: '2025-01-15T10:30:00Z',
        succeededAt: '2025-01-15T10:30:02Z',
        retryCount: 0,
        response: { httpCode: 200, elapsedTimeMs: 142, body: 'ok' },
      },
    ],
  },
)

export type WebhookEventResponse = Static<typeof WebhookEventResponseSchema>

export const WebhookEventListResponseSchema = Type.Object(
  {
    events: Type.Array(WebhookEventResponseSchema, {
      description: 'The list of webhook event delivery attempts.',
    }),
  },
  {
    ref: 'WebhookEventListResponse',
    description: 'Response containing a list of webhook event delivery attempts.',
    examples: [
      {
        events: [
          {
            eventId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
            eventTypeName: 'onchain.activity.detected',
            status: 'succeeded',
            createdAt: '2025-01-15T10:30:00Z',
            succeededAt: '2025-01-15T10:30:02Z',
            retryCount: 0,
            response: { httpCode: 200, elapsedTimeMs: 142, body: 'ok' },
          },
        ],
      },
    ],
  },
)

export type WebhookEventListResponse = Static<typeof WebhookEventListResponseSchema>

export const WebhookMatchStatusSchema = Type.Union(
  [
    Type.Literal('retrying'),
    Type.Literal('abandoned'),
    Type.Literal('succeeded'),
    Type.Literal('failed'),
  ],
  {
    ref: 'WebhookMatchStatus',
    description:
      'Current state of the matched event.\n\n- `retrying`: The event is currently being retried. For when the next attempt will occur, see `nextAttemptAt`.\n- `abandoned`: The event was abandoned. This means the subscription was disabled during the retry lifecycle.\n- `succeeded`: The event was successfully delivered to the `target` URL.\n- `failed`: The event delivery failed due to reaching the maximum number of retry attempts or other non-retryable failure such as a subscription misconfiguration.',
    examples: ['succeeded'],
  },
)

export type WebhookMatchStatus = Static<typeof WebhookMatchStatusSchema>

export const WebhookDeliveryAttemptSchema = Type.Object(
  {
    result: Type.Union(
      [
        Type.Literal('success'),
        Type.Literal('retryable_failure'),
        Type.Literal('permanent_failure'),
      ],
      {
        description:
          'Outcome of the delivery attempt. The `result` indicates what the webhook system will do next.\n\n- `success`: The delivery succeeded.\n- `retryable_failure`: The delivery encountered a failure that is retryable, such as a timeout, 4xx or 5xx status code, or a transient connection error.\n- `permanent_failure`: The delivery encountered a non-retryable failure, such as a subscription configuration error or a disabled subscription. It will not be retried.\n',
        examples: ['success'],
      },
    ),
    errorMessage: Type.Optional(
      Type.String({
        description: 'Error message describing the failure, when available.',
        examples: ['Connection timed out.'],
      }),
    ),
    attemptedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when this delivery was attempted.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    statusCode: Type.Optional(
      Type.Integer({
        description:
          'HTTP status code returned by the webhook target. This is helpful for debugging delivery attempt errors.\n\nThis value is only supplied if there was a completed outgoing request to the `target` URL and a valid HTTP response was received.\n\nIf the delivery attempt experienced a network error, subscription configuration error, or other error that prevented a status code from being received, this field is omitted.\n',
        examples: [200],
      }),
    ),
    attemptNumber: Type.Integer({
      minimum: 1,
      description:
        'Monotonically increasing attempt number for this matched event. The initial attempt is 1.\n\nA replayed match will have the same `eventId`, a new `matchId`, and a reset `attemptNumber` to 1.\n',
      examples: [1],
    }),
    requestHeaders: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Name of the header.', examples: ['Authorization'] }),
          value: Type.String({
            description:
              'Header value. User-supplied headers are always redacted. System-supplied headers are redacted only when sensitive.\n',
            examples: ['********'],
          }),
        }),
        {
          description:
            "Redacted list of headers sent in the request to the `target` URL.\n\nThis list contains both:\n  * The list of headers supplied by the user in the subscription's `headers` field (redacted).\n  * The headers added by the system, such as `Content-Type`, `X-Webhook-Auth`, etc.\n",
          examples: [
            [
              { name: 'Content-Type', value: 'application/json' },
              { name: 'X-Webhook-Auth', value: '********' },
            ],
          ],
        },
      ),
    ),
    targetUrl: Type.Optional(
      Type.String({
        description: 'URL of the webhook target.',
        examples: ['https://example.com/webhook'],
      }),
    ),
  },
  {
    ref: 'WebhookDeliveryAttempt',
    description: 'Outcome and timing of a single webhook delivery attempt.',
  },
)

export type WebhookDeliveryAttempt = Static<typeof WebhookDeliveryAttemptSchema>

export const WebhookMatchResponseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook event.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    matchId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook match.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    subscriptionId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook subscription.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    eventType: Type.String({
      description: 'The type of event that was delivered (e.g., "onchain.activity.detected").',
      examples: ['onchain.activity.detected'],
    }),
    status: WebhookMatchStatusSchema,
    createdAt: Type.String({
      format: 'date-time',
      description:
        'Timestamp when the underlying event was processed by the webhook system.\n\nIf an event is replayed, a new `createdAt` will be recorded at the time of replay.',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    occurredAt: Type.String({
      format: 'date-time',
      description:
        'Timestamp when the underlying event actually occurred.\n\nThis is different from `createdAt`, which is the timestamp the event reached the webhook system and matched the subscription.\n\nIf an event is replayed, the `occurredAt` timestamp will remain the same.',
      examples: ['2025-01-15T10:29:58Z'],
    }),
    succeededAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when the matched event was successfully delivered to the `target` URL. Only present if `status` is `succeeded`.',
        examples: ['2025-01-15T10:30:02Z'],
      }),
    ),
    attemptCount: Type.Integer({
      description:
        'Number of delivery attempts so far.\n\nIncludes the initial attempt and all retry attempts.',
      examples: [1],
    }),
    payload: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The payload of the event.',
          examples: [
            {
              eventId: '00000000-0000-0000-0000-000000000000',
              eventType: 'onchain.activity.detected',
              data: { foo: 'bar' },
            },
          ],
        },
      ),
    ),
    latestAttempt: Type.Optional(WebhookDeliveryAttemptSchema),
    nextAttemptAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Timestamp when the matched event will be retried. Only supplied if the matched event's `status` is `retrying`.",
        examples: ['2025-01-15T10:30:02Z'],
      }),
    ),
  },
  {
    ref: 'WebhookMatchResponse',
    description: 'Details of an event that matched a webhook subscription.',
    examples: [
      {
        eventId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        matchId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        subscriptionId: '123e4567-e89b-12d3-a456-426614174000',
        eventType: 'onchain.activity.detected',
        createdAt: '2025-01-15T10:30:00Z',
        occurredAt: '2025-01-15T10:29:58Z',
        succeededAt: '2025-01-15T10:30:02Z',
        attemptCount: 1,
        status: 'succeeded',
        payload: {
          eventId: '00000000-0000-0000-0000-000000000000',
          eventType: 'onchain.activity.detected',
          data: { foo: 'bar' },
        },
        latestAttempt: {
          result: 'success',
          attemptedAt: '2025-01-15T10:30:00Z',
          statusCode: 200,
          attemptNumber: 1,
          requestHeaders: [{ name: 'Content-Type', value: 'application/json' }],
          targetUrl: 'https://example.com/webhook',
        },
      },
    ],
  },
)

export type WebhookMatchResponse = Static<typeof WebhookMatchResponseSchema>

export const WebhookMatchListResponseSchema = Type.Intersect(
  [
    Type.Object({
      matches: Type.Array(WebhookMatchResponseSchema, {
        description:
          'The list of webhook events that match the `subscriptionId` specified.\n\nEvents are sorted by `createdAt` in descending order (most recent first).',
      }),
    }),
    ListResponseSchema,
  ],
  {
    ref: 'WebhookMatchListResponse',
    description:
      'Response containing a list of webhook events that match the `subscriptionId` specified.',
  },
)

export type WebhookMatchListResponse = Static<typeof WebhookMatchListResponseSchema>

export const WebhookDeliveryResponseSchema = Type.Object(
  {
    deliveryId: Type.String({
      description: 'Unique identifier for this delivery attempt.',
      examples: ['507f1f77bcf86cd799439011'],
    }),
    matchId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook match.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the matched webhook event.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    subscriptionId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook subscription.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    attempt: WebhookDeliveryAttemptSchema,
  },
  {
    ref: 'WebhookDeliveryResponse',
    description: 'Details of a single webhook delivery attempt for an event and subscription.',
    examples: [
      {
        deliveryId: '507f1f77bcf86cd799439011',
        eventId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        matchId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        subscriptionId: '123e4567-e89b-12d3-a456-426614174000',
        attempt: {
          result: 'success',
          attemptedAt: '2025-01-15T10:30:00Z',
          statusCode: 200,
          attemptNumber: 1,
          requestHeaders: [
            { name: 'Content-Type', value: 'application/json' },
            { name: 'X-Webhook-Auth', value: '********' },
          ],
          targetUrl: 'https://example.com/webhook',
        },
      },
    ],
  },
)

export type WebhookDeliveryResponse = Static<typeof WebhookDeliveryResponseSchema>

export const WebhookDeliveryListResponseSchema = Type.Intersect(
  [
    Type.Object({
      deliveries: Type.Array(WebhookDeliveryResponseSchema, {
        description:
          'The webhook delivery attempts, ordered by attemptedAt in descending order (most recent first).',
      }),
    }),
    ListResponseSchema,
  ],
  {
    ref: 'WebhookDeliveryListResponse',
    description: 'Response containing a paginated list of webhook delivery attempts.',
  },
)

export type WebhookDeliveryListResponse = Static<typeof WebhookDeliveryListResponseSchema>

export const X402VerifyInvalidReasonSchema = Type.Union(
  [
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_scheme'),
    Type.Literal('invalid_network'),
    Type.Literal('invalid_x402_version'),
    Type.Literal('invalid_payment_requirements'),
    Type.Literal('invalid_payload'),
    Type.Literal('invalid_exact_evm_payload_authorization_value'),
    Type.Literal('invalid_exact_evm_payload_authorization_value_too_low'),
    Type.Literal('invalid_exact_evm_payload_authorization_valid_after'),
    Type.Literal('invalid_exact_evm_payload_authorization_valid_before'),
    Type.Literal('invalid_exact_evm_payload_authorization_typed_data_message'),
    Type.Literal('invalid_exact_evm_payload_authorization_from_address_kyt'),
    Type.Literal('invalid_exact_evm_payload_authorization_to_address_kyt'),
    Type.Literal('invalid_exact_evm_payload_signature'),
    Type.Literal('invalid_exact_evm_payload_signature_address'),
    Type.Literal('invalid_exact_evm_permit2_payload_allowance_required'),
    Type.Literal('invalid_exact_evm_permit2_payload_signature'),
    Type.Literal('invalid_exact_evm_permit2_payload_deadline'),
    Type.Literal('invalid_exact_evm_permit2_payload_valid_after'),
    Type.Literal('invalid_exact_evm_permit2_payload_spender'),
    Type.Literal('invalid_exact_evm_permit2_payload_recipient'),
    Type.Literal('invalid_exact_evm_permit2_payload_amount'),
    Type.Literal('invalid_exact_svm_payload_transaction'),
    Type.Literal('invalid_exact_svm_payload_transaction_amount_mismatch'),
    Type.Literal('invalid_exact_svm_payload_transaction_create_ata_instruction'),
    Type.Literal('invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_payee'),
    Type.Literal('invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_asset'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions_length'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions_compute_limit_instruction'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions_compute_price_instruction'),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction_too_high',
    ),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_instruction_not_spl_token_transfer_checked',
    ),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_instruction_not_token_2022_transfer_checked',
    ),
    Type.Literal('invalid_exact_svm_payload_transaction_not_a_transfer_instruction'),
    Type.Literal('invalid_exact_svm_payload_transaction_cannot_derive_receiver_ata'),
    Type.Literal('invalid_exact_svm_payload_transaction_receiver_ata_not_found'),
    Type.Literal('invalid_exact_svm_payload_transaction_sender_ata_not_found'),
    Type.Literal('invalid_exact_svm_payload_transaction_simulation_failed'),
    Type.Literal('invalid_exact_svm_payload_transaction_transfer_to_incorrect_ata'),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_fee_payer_included_in_instruction_accounts',
    ),
    Type.Literal('invalid_exact_svm_payload_transaction_fee_payer_transferring_funds'),
    Type.Literal('invalid_batch_settlement_evm_scheme'),
    Type.Literal('invalid_batch_settlement_evm_network_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_payload_type'),
    Type.Literal('invalid_batch_settlement_evm_channel_not_found'),
    Type.Literal('invalid_batch_settlement_evm_deposit_simulation_failed'),
    Type.Literal('invalid_batch_settlement_evm_channel_id_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_channel_state_read_failed'),
    Type.Literal('invalid_batch_settlement_evm_cumulative_below_claimed'),
    Type.Literal('invalid_batch_settlement_evm_cumulative_exceeds_balance'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_amount_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_asset_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_deadline_expired'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_invalid_format'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_invalid_signature'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_owner_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_spender_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_asset_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_from_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_invalid_format'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_unavailable'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_wrong_spender'),
    Type.Literal('invalid_batch_settlement_evm_erc3009_authorization_required'),
    Type.Literal('invalid_batch_settlement_evm_insufficient_balance'),
    Type.Literal('invalid_batch_settlement_evm_deposit_payload'),
    Type.Literal('invalid_batch_settlement_evm_receive_authorization_signature'),
    Type.Literal('invalid_batch_settlement_evm_refund_payload'),
    Type.Literal('invalid_batch_settlement_evm_voucher_payload'),
    Type.Literal('invalid_batch_settlement_evm_voucher_signature'),
    Type.Literal('invalid_batch_settlement_evm_missing_eip712_domain'),
    Type.Literal('invalid_batch_settlement_evm_payload_authorization_valid_after'),
    Type.Literal('invalid_batch_settlement_evm_payload_authorization_valid_before'),
    Type.Literal('invalid_batch_settlement_evm_permit2_allowance_required'),
    Type.Literal('invalid_batch_settlement_evm_permit2_amount_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_permit2_authorization_required'),
    Type.Literal('invalid_batch_settlement_evm_permit2_deadline_expired'),
    Type.Literal('invalid_batch_settlement_evm_permit2_invalid_signature'),
    Type.Literal('invalid_batch_settlement_evm_permit2_invalid_spender'),
    Type.Literal('invalid_batch_settlement_evm_receiver_authorizer_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_receiver_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_rpc_read_failed'),
    Type.Literal('invalid_batch_settlement_evm_token_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_withdraw_delay_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_withdraw_delay_out_of_range'),
    Type.Literal('invalid_exact_evm_scheme'),
    Type.Literal('invalid_exact_evm_network_mismatch'),
    Type.Literal('invalid_exact_evm_payload'),
    Type.Literal('invalid_exact_evm_payload_missing_signature'),
    Type.Literal('invalid_exact_evm_failed_to_get_network_config'),
    Type.Literal('invalid_exact_evm_missing_eip712_domain'),
    Type.Literal('invalid_exact_evm_recipient_mismatch'),
    Type.Literal('invalid_exact_evm_authorization_value'),
    Type.Literal('invalid_exact_evm_required_amount'),
    Type.Literal('invalid_exact_evm_payload_authorization_value_mismatch'),
    Type.Literal('invalid_exact_evm_failed_to_check_nonce'),
    Type.Literal('invalid_exact_evm_nonce_already_used'),
    Type.Literal('invalid_exact_evm_failed_to_get_balance'),
    Type.Literal('invalid_exact_evm_insufficient_balance'),
    Type.Literal('invalid_exact_evm_signature_format'),
    Type.Literal('invalid_exact_evm_failed_to_verify_signature'),
    Type.Literal('invalid_exact_evm_signature'),
    Type.Literal('invalid_exact_evm_token_name_mismatch'),
    Type.Literal('invalid_exact_evm_token_version_mismatch'),
    Type.Literal('invalid_exact_evm_eip3009_not_supported'),
    Type.Literal('invalid_exact_evm_transaction_simulation_failed'),
    Type.Literal('invalid_exact_evm_verification_failed'),
    Type.Literal('invalid_exact_evm_failed_to_parse_signature'),
    Type.Literal('invalid_exact_evm_failed_to_check_deployment'),
    Type.Literal('invalid_exact_evm_failed_to_execute_transfer'),
    Type.Literal('invalid_exact_evm_failed_to_get_receipt'),
    Type.Literal('invalid_exact_evm_transaction_failed'),
    Type.Literal('invalid_exact_evm_payload_undeployed_smart_wallet'),
    Type.Literal('smart_wallet_deployment_failed'),
    Type.Literal('unsupported_payload_type'),
    Type.Literal('invalid_erc20_approval_extension_format'),
    Type.Literal('erc20_approval_tx_failed'),
    Type.Literal('erc20_approval_from_mismatch'),
    Type.Literal('erc20_approval_asset_mismatch'),
    Type.Literal('erc20_approval_spender_not_permit2'),
    Type.Literal('erc20_approval_tx_parse_failed'),
    Type.Literal('erc20_approval_tx_wrong_target'),
    Type.Literal('erc20_approval_tx_wrong_selector'),
    Type.Literal('erc20_approval_tx_wrong_spender'),
    Type.Literal('erc20_approval_tx_signer_mismatch'),
    Type.Literal('erc20_approval_tx_invalid_signature'),
    Type.Literal('invalid_exact_evm_unsupported_scheme'),
    Type.Literal('invalid_exact_evm_extra_field'),
    Type.Literal('invalid_exact_evm_payload_recipient_mismatch'),
    Type.Literal('invalid_exact_evm_insufficient_funds'),
    Type.Literal('invalid_exact_evm_transaction_state'),
    Type.Literal('invalid_permit2_spender'),
    Type.Literal('invalid_permit2_recipient_mismatch'),
    Type.Literal('permit2_deadline_expired'),
    Type.Literal('permit2_not_yet_valid'),
    Type.Literal('permit2_amount_mismatch'),
    Type.Literal('permit2_token_mismatch'),
    Type.Literal('invalid_permit2_signature'),
    Type.Literal('permit2_allowance_required'),
    Type.Literal('permit2_invalid_amount'),
    Type.Literal('permit2_invalid_destination'),
    Type.Literal('permit2_invalid_owner'),
    Type.Literal('permit2_payment_too_early'),
    Type.Literal('permit2_invalid_nonce'),
    Type.Literal('permit2_2612_amount_mismatch'),
    Type.Literal('permit2_simulation_failed'),
    Type.Literal('permit2_insufficient_balance'),
    Type.Literal('permit2_proxy_not_deployed'),
    Type.Literal('erc20_approval_insufficient_eth_for_gas'),
    Type.Literal('erc20_approval_broadcast_failed'),
    Type.Literal('invalid_exact_solana_unsupported_scheme'),
    Type.Literal('invalid_exact_solana_network_mismatch'),
    Type.Literal('invalid_exact_solana_payload_missing_fee_payer'),
    Type.Literal('invalid_exact_solana_fee_payer_not_managed_by_facilitator'),
    Type.Literal('invalid_exact_solana_payload_transaction'),
    Type.Literal('invalid_exact_solana_payload_transaction_could_not_be_decoded'),
    Type.Literal('invalid_exact_solana_payload_transaction_instructions_length'),
    Type.Literal('invalid_exact_solana_payload_unknown_fourth_instruction'),
    Type.Literal('invalid_exact_solana_payload_unknown_fifth_instruction'),
    Type.Literal('invalid_exact_solana_payload_unknown_sixth_instruction'),
    Type.Literal('invalid_exact_solana_payload_transaction_instructions_compute_limit_instruction'),
    Type.Literal('invalid_exact_solana_payload_transaction_instructions_compute_price_instruction'),
    Type.Literal(
      'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction_too_high',
    ),
    Type.Literal('invalid_exact_solana_payload_no_transfer_instruction'),
    Type.Literal('invalid_exact_solana_payload_transaction_fee_payer_transferring_funds'),
    Type.Literal('invalid_exact_solana_payload_mint_mismatch'),
    Type.Literal('invalid_exact_solana_payload_recipient_mismatch'),
    Type.Literal('invalid_exact_solana_payload_amount_insufficient'),
    Type.Literal('invalid_exact_solana_invalid_fee_payer'),
    Type.Literal('invalid_exact_solana_transaction_signing_failed'),
    Type.Literal('invalid_exact_solana_transaction_simulation_failed'),
    Type.Literal('invalid_exact_solana_payload_memo_mismatch'),
    Type.Literal('invalid_exact_solana_payload_memo_count'),
    Type.Literal('invalid_exact_solana_verification_failed'),
    Type.Literal('invalid_exact_solana_fee_payer_mismatch'),
    Type.Literal('invalid_exact_solana_transaction_failed'),
    Type.Literal('invalid_exact_solana_transaction_confirmation_failed'),
    Type.Literal('duplicate_settlement'),
    Type.Literal('invalid_exact_solana_extra_field'),
    Type.Literal('batch_settlement_cumulative_amount_mismatch'),
    Type.Literal('batch_settlement_channel_busy'),
    Type.Literal('missing_batch_settlement_channel'),
    Type.Literal('batch_settlement_charge_exceeds_signed_cumulative'),
    Type.Literal('batch_settlement_refund_no_balance'),
    Type.Literal('batch_settlement_refund_amount_invalid'),
    Type.Literal('batch_settlement_refund_amount_exceeds_balance'),
    Type.Literal('amount_too_low'),
    Type.Literal('invalid_amount'),
    Type.Literal('kyt_risk_detected'),
    Type.Literal('permit2_disabled'),
    Type.Literal('preflight_validation_failed'),
    Type.Literal('request_blocked_by_location'),
    Type.Literal('self_send_not_allowed'),
    Type.Literal('invalid_bazaar_extension'),
    Type.Literal('node_failure'),
    Type.Literal('unknown_error'),
  ],
  {
    ref: 'x402VerifyInvalidReason',
    description: 'The reason the payment is invalid on the x402 protocol.',
    examples: ['insufficient_funds'],
  },
)

export type X402VerifyInvalidReason = Static<typeof X402VerifyInvalidReasonSchema>

export const X402VerifyPaymentRejectionSchema = Type.Object(
  {
    isValid: Type.Boolean({
      description: 'Indicates whether the payment is valid.',
      examples: [false],
    }),
    invalidReason: X402VerifyInvalidReasonSchema,
    invalidMessage: Type.Optional(
      Type.String({
        description: 'The message describing the invalid reason.',
        examples: ['Insufficient funds'],
      }),
    ),
    payer: Type.Optional(BlockchainAddressSchema),
  },
  {
    ref: 'x402VerifyPaymentRejection',
    description: 'The result when x402 payment verification fails.',
    examples: [
      {
        isValid: false,
        invalidReason: 'insufficient_funds',
        invalidMessage: 'Insufficient funds',
        payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      },
    ],
  },
)

export type X402VerifyPaymentRejection = Static<typeof X402VerifyPaymentRejectionSchema>

export const X402SettleErrorReasonSchema = Type.Union(
  [
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_scheme'),
    Type.Literal('invalid_network'),
    Type.Literal('invalid_x402_version'),
    Type.Literal('invalid_payment_requirements'),
    Type.Literal('invalid_payload'),
    Type.Literal('invalid_exact_evm_payload_authorization_value'),
    Type.Literal('invalid_exact_evm_payload_authorization_value_too_low'),
    Type.Literal('invalid_exact_evm_payload_authorization_valid_after'),
    Type.Literal('invalid_exact_evm_payload_authorization_valid_before'),
    Type.Literal('invalid_exact_evm_payload_authorization_typed_data_message'),
    Type.Literal('invalid_exact_evm_payload_authorization_from_address_kyt'),
    Type.Literal('invalid_exact_evm_payload_authorization_to_address_kyt'),
    Type.Literal('invalid_exact_evm_payload_signature'),
    Type.Literal('invalid_exact_evm_payload_signature_address'),
    Type.Literal('invalid_exact_evm_permit2_payload_allowance_required'),
    Type.Literal('invalid_exact_evm_permit2_payload_signature'),
    Type.Literal('invalid_exact_evm_permit2_payload_deadline'),
    Type.Literal('invalid_exact_evm_permit2_payload_valid_after'),
    Type.Literal('invalid_exact_evm_permit2_payload_spender'),
    Type.Literal('invalid_exact_evm_permit2_payload_recipient'),
    Type.Literal('invalid_exact_evm_permit2_payload_amount'),
    Type.Literal('invalid_exact_svm_payload_transaction'),
    Type.Literal('invalid_exact_svm_payload_transaction_amount_mismatch'),
    Type.Literal('invalid_exact_svm_payload_transaction_create_ata_instruction'),
    Type.Literal('invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_payee'),
    Type.Literal('invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_asset'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions_length'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions_compute_limit_instruction'),
    Type.Literal('invalid_exact_svm_payload_transaction_instructions_compute_price_instruction'),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction_too_high',
    ),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_instruction_not_spl_token_transfer_checked',
    ),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_instruction_not_token_2022_transfer_checked',
    ),
    Type.Literal('invalid_exact_svm_payload_transaction_not_a_transfer_instruction'),
    Type.Literal('invalid_exact_svm_payload_transaction_cannot_derive_receiver_ata'),
    Type.Literal('invalid_exact_svm_payload_transaction_receiver_ata_not_found'),
    Type.Literal('invalid_exact_svm_payload_transaction_sender_ata_not_found'),
    Type.Literal('invalid_exact_svm_payload_transaction_simulation_failed'),
    Type.Literal('invalid_exact_svm_payload_transaction_transfer_to_incorrect_ata'),
    Type.Literal(
      'invalid_exact_svm_payload_transaction_fee_payer_included_in_instruction_accounts',
    ),
    Type.Literal('invalid_exact_svm_payload_transaction_fee_payer_transferring_funds'),
    Type.Literal('settle_exact_evm_transaction_confirmation_timed_out'),
    Type.Literal('settle_exact_node_failure'),
    Type.Literal('settle_exact_failed_onchain'),
    Type.Literal('settle_exact_svm_block_height_exceeded'),
    Type.Literal('settle_exact_svm_transaction_confirmation_timed_out'),
    Type.Literal('settlement_pending'),
    Type.Literal('invalid_batch_settlement_evm_unknown_settle_action'),
    Type.Literal('invalid_batch_settlement_evm_claim_payload'),
    Type.Literal('invalid_batch_settlement_evm_settle_payload'),
    Type.Literal('invalid_batch_settlement_evm_authorizer_address_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_claim_simulation_failed'),
    Type.Literal('invalid_batch_settlement_evm_claim_transaction_failed'),
    Type.Literal('invalid_batch_settlement_evm_deposit_transaction_failed'),
    Type.Literal('invalid_batch_settlement_evm_refund_simulation_failed'),
    Type.Literal('invalid_batch_settlement_evm_refund_transaction_failed'),
    Type.Literal('invalid_batch_settlement_evm_settle_simulation_failed'),
    Type.Literal('invalid_batch_settlement_evm_settle_transaction_failed'),
    Type.Literal('invalid_batch_settlement_evm_transaction_reverted'),
    Type.Literal('invalid_batch_settlement_evm_wait_for_receipt_failed'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_broadcast_failed'),
    Type.Literal('invalid_batch_settlement_evm_channel_id_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_channel_state_read_failed'),
    Type.Literal('invalid_batch_settlement_evm_cumulative_below_claimed'),
    Type.Literal('invalid_batch_settlement_evm_cumulative_exceeds_balance'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_amount_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_asset_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_deadline_expired'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_invalid_format'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_invalid_signature'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_owner_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_eip2612_spender_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_asset_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_from_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_invalid_format'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_unavailable'),
    Type.Literal('invalid_batch_settlement_evm_erc20_approval_wrong_spender'),
    Type.Literal('invalid_batch_settlement_evm_erc3009_authorization_required'),
    Type.Literal('invalid_batch_settlement_evm_insufficient_balance'),
    Type.Literal('invalid_batch_settlement_evm_deposit_payload'),
    Type.Literal('invalid_batch_settlement_evm_receive_authorization_signature'),
    Type.Literal('invalid_batch_settlement_evm_refund_payload'),
    Type.Literal('invalid_batch_settlement_evm_voucher_payload'),
    Type.Literal('invalid_batch_settlement_evm_voucher_signature'),
    Type.Literal('invalid_batch_settlement_evm_missing_eip712_domain'),
    Type.Literal('invalid_batch_settlement_evm_payload_authorization_valid_after'),
    Type.Literal('invalid_batch_settlement_evm_payload_authorization_valid_before'),
    Type.Literal('invalid_batch_settlement_evm_permit2_allowance_required'),
    Type.Literal('invalid_batch_settlement_evm_permit2_amount_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_permit2_authorization_required'),
    Type.Literal('invalid_batch_settlement_evm_permit2_deadline_expired'),
    Type.Literal('invalid_batch_settlement_evm_permit2_invalid_signature'),
    Type.Literal('invalid_batch_settlement_evm_permit2_invalid_spender'),
    Type.Literal('invalid_batch_settlement_evm_receiver_authorizer_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_receiver_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_rpc_read_failed'),
    Type.Literal('invalid_batch_settlement_evm_token_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_withdraw_delay_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_withdraw_delay_out_of_range'),
    Type.Literal('invalid_batch_settlement_evm_scheme'),
    Type.Literal('invalid_batch_settlement_evm_network_mismatch'),
    Type.Literal('invalid_batch_settlement_evm_payload_type'),
    Type.Literal('invalid_batch_settlement_evm_channel_not_found'),
    Type.Literal('invalid_batch_settlement_evm_deposit_simulation_failed'),
    Type.Literal('invalid_exact_evm_scheme'),
    Type.Literal('invalid_exact_evm_network_mismatch'),
    Type.Literal('invalid_exact_evm_payload'),
    Type.Literal('invalid_exact_evm_payload_missing_signature'),
    Type.Literal('invalid_exact_evm_failed_to_get_network_config'),
    Type.Literal('invalid_exact_evm_missing_eip712_domain'),
    Type.Literal('invalid_exact_evm_recipient_mismatch'),
    Type.Literal('invalid_exact_evm_authorization_value'),
    Type.Literal('invalid_exact_evm_required_amount'),
    Type.Literal('invalid_exact_evm_payload_authorization_value_mismatch'),
    Type.Literal('invalid_exact_evm_failed_to_check_nonce'),
    Type.Literal('invalid_exact_evm_nonce_already_used'),
    Type.Literal('invalid_exact_evm_failed_to_get_balance'),
    Type.Literal('invalid_exact_evm_insufficient_balance'),
    Type.Literal('invalid_exact_evm_signature_format'),
    Type.Literal('invalid_exact_evm_failed_to_verify_signature'),
    Type.Literal('invalid_exact_evm_signature'),
    Type.Literal('invalid_exact_evm_token_name_mismatch'),
    Type.Literal('invalid_exact_evm_token_version_mismatch'),
    Type.Literal('invalid_exact_evm_eip3009_not_supported'),
    Type.Literal('invalid_exact_evm_transaction_simulation_failed'),
    Type.Literal('invalid_exact_evm_verification_failed'),
    Type.Literal('invalid_exact_evm_failed_to_parse_signature'),
    Type.Literal('invalid_exact_evm_failed_to_check_deployment'),
    Type.Literal('invalid_exact_evm_failed_to_execute_transfer'),
    Type.Literal('invalid_exact_evm_failed_to_get_receipt'),
    Type.Literal('invalid_exact_evm_transaction_failed'),
    Type.Literal('invalid_exact_evm_payload_undeployed_smart_wallet'),
    Type.Literal('smart_wallet_deployment_failed'),
    Type.Literal('unsupported_payload_type'),
    Type.Literal('invalid_erc20_approval_extension_format'),
    Type.Literal('erc20_approval_tx_failed'),
    Type.Literal('erc20_approval_from_mismatch'),
    Type.Literal('erc20_approval_asset_mismatch'),
    Type.Literal('erc20_approval_spender_not_permit2'),
    Type.Literal('erc20_approval_tx_parse_failed'),
    Type.Literal('erc20_approval_tx_wrong_target'),
    Type.Literal('erc20_approval_tx_wrong_selector'),
    Type.Literal('erc20_approval_tx_wrong_spender'),
    Type.Literal('erc20_approval_tx_signer_mismatch'),
    Type.Literal('erc20_approval_tx_invalid_signature'),
    Type.Literal('invalid_exact_evm_unsupported_scheme'),
    Type.Literal('invalid_exact_evm_extra_field'),
    Type.Literal('invalid_exact_evm_payload_recipient_mismatch'),
    Type.Literal('invalid_exact_evm_insufficient_funds'),
    Type.Literal('invalid_exact_evm_transaction_state'),
    Type.Literal('invalid_permit2_spender'),
    Type.Literal('invalid_permit2_recipient_mismatch'),
    Type.Literal('permit2_deadline_expired'),
    Type.Literal('permit2_not_yet_valid'),
    Type.Literal('permit2_amount_mismatch'),
    Type.Literal('permit2_token_mismatch'),
    Type.Literal('invalid_permit2_signature'),
    Type.Literal('permit2_allowance_required'),
    Type.Literal('permit2_invalid_amount'),
    Type.Literal('permit2_invalid_destination'),
    Type.Literal('permit2_invalid_owner'),
    Type.Literal('permit2_payment_too_early'),
    Type.Literal('permit2_invalid_nonce'),
    Type.Literal('permit2_2612_amount_mismatch'),
    Type.Literal('permit2_simulation_failed'),
    Type.Literal('permit2_insufficient_balance'),
    Type.Literal('permit2_proxy_not_deployed'),
    Type.Literal('erc20_approval_insufficient_eth_for_gas'),
    Type.Literal('erc20_approval_broadcast_failed'),
    Type.Literal('invalid_exact_solana_unsupported_scheme'),
    Type.Literal('invalid_exact_solana_network_mismatch'),
    Type.Literal('invalid_exact_solana_payload_missing_fee_payer'),
    Type.Literal('invalid_exact_solana_fee_payer_not_managed_by_facilitator'),
    Type.Literal('invalid_exact_solana_payload_transaction'),
    Type.Literal('invalid_exact_solana_payload_transaction_could_not_be_decoded'),
    Type.Literal('invalid_exact_solana_payload_transaction_instructions_length'),
    Type.Literal('invalid_exact_solana_payload_unknown_fourth_instruction'),
    Type.Literal('invalid_exact_solana_payload_unknown_fifth_instruction'),
    Type.Literal('invalid_exact_solana_payload_unknown_sixth_instruction'),
    Type.Literal('invalid_exact_solana_payload_transaction_instructions_compute_limit_instruction'),
    Type.Literal('invalid_exact_solana_payload_transaction_instructions_compute_price_instruction'),
    Type.Literal(
      'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction_too_high',
    ),
    Type.Literal('invalid_exact_solana_payload_no_transfer_instruction'),
    Type.Literal('invalid_exact_solana_payload_transaction_fee_payer_transferring_funds'),
    Type.Literal('invalid_exact_solana_payload_mint_mismatch'),
    Type.Literal('invalid_exact_solana_payload_recipient_mismatch'),
    Type.Literal('invalid_exact_solana_payload_amount_insufficient'),
    Type.Literal('invalid_exact_solana_invalid_fee_payer'),
    Type.Literal('invalid_exact_solana_transaction_signing_failed'),
    Type.Literal('invalid_exact_solana_transaction_simulation_failed'),
    Type.Literal('invalid_exact_solana_payload_memo_mismatch'),
    Type.Literal('invalid_exact_solana_payload_memo_count'),
    Type.Literal('invalid_exact_solana_verification_failed'),
    Type.Literal('invalid_exact_solana_fee_payer_mismatch'),
    Type.Literal('invalid_exact_solana_transaction_failed'),
    Type.Literal('invalid_exact_solana_transaction_confirmation_failed'),
    Type.Literal('duplicate_settlement'),
    Type.Literal('invalid_exact_solana_extra_field'),
    Type.Literal('batch_settlement_cumulative_amount_mismatch'),
    Type.Literal('batch_settlement_channel_busy'),
    Type.Literal('missing_batch_settlement_channel'),
    Type.Literal('batch_settlement_charge_exceeds_signed_cumulative'),
    Type.Literal('batch_settlement_refund_no_balance'),
    Type.Literal('batch_settlement_refund_amount_invalid'),
    Type.Literal('batch_settlement_refund_amount_exceeds_balance'),
    Type.Literal('amount_too_low'),
    Type.Literal('invalid_amount'),
    Type.Literal('kyt_risk_detected'),
    Type.Literal('permit2_disabled'),
    Type.Literal('preflight_validation_failed'),
    Type.Literal('request_blocked_by_location'),
    Type.Literal('self_send_not_allowed'),
    Type.Literal('invalid_bazaar_extension'),
    Type.Literal('unknown_error'),
  ],
  {
    ref: 'x402SettleErrorReason',
    description: 'The reason the payment settlement errored on the x402 protocol.',
    examples: ['insufficient_funds'],
  },
)

export type X402SettleErrorReason = Static<typeof X402SettleErrorReasonSchema>

export const X402SettlePaymentRejectionSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the payment settlement is successful.',
      examples: [false],
    }),
    errorReason: X402SettleErrorReasonSchema,
    errorMessage: Type.Optional(
      Type.String({
        description: 'The message describing the error reason.',
        examples: ['Insufficient funds'],
      }),
    ),
    payer: Type.Optional(BlockchainAddressSchema),
    transaction: Type.Optional(
      Type.String({
        pattern: '^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$',
        description:
          'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.\nPopulated even though `success` is `false` when `errorReason` is `settlement_pending`: the transaction broadcast successfully but its receipt could not be retrieved, so the hash is returned for the caller to reconcile before retrying.',
        examples: ['0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9'],
      }),
    ),
    network: Type.Optional(
      Type.String({
        description: 'The network where the settlement occurred.',
        examples: ['base'],
      }),
    ),
  },
  {
    ref: 'x402SettlePaymentRejection',
    description: 'The result when x402 payment settlement fails.',
    examples: [
      {
        success: false,
        errorReason: 'insufficient_funds',
        payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      },
    ],
  },
)

export type X402SettlePaymentRejection = Static<typeof X402SettlePaymentRejectionSchema>

export const X402SupportedPaymentKindSchema = Type.Object(
  {
    x402Version: X402VersionSchema,
    scheme: Type.Union(
      [Type.Literal('exact'), Type.Literal('upto'), Type.Literal('batch-settlement')],
      {
        description:
          'The scheme of the payment protocol.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
        examples: ['exact'],
      },
    ),
    network: Type.Union(
      [
        Type.Literal('base-sepolia'),
        Type.Literal('base'),
        Type.Literal('solana-devnet'),
        Type.Literal('solana'),
        Type.Literal('eip155:8453'),
        Type.Literal('eip155:84532'),
        Type.Literal('eip155:137'),
        Type.Literal('eip155:42161'),
        Type.Literal('eip155:143'),
        Type.Literal('eip155:480'),
        Type.Literal('eip155:4801'),
        Type.Literal('solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp'),
        Type.Literal('solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'),
      ],
      {
        description:
          'The network of the blockchain. The format corresponds to the `x402Version` of the enclosing `x402SupportedPaymentKind`: v1 uses human-readable names (see `X402V1Network`); v2 uses CAIP-2 chain IDs (see `X402V2Network`).',
        examples: ['base'],
      },
    ),
    extra: Type.Optional(
      Type.Any({
        description:
          'The optional additional scheme-specific payment info.\nCommon scheme-specific fields:\n  - `exact` on Solana: `feePayer` (the base58-encoded Solana address that pays transaction fees) and `transactionVersions` (the Solana transaction message versions the facilitator settles, as JSON numbers; currently `[0]`, version 0).\n  - `upto` on EVM: `facilitatorAddress` — the EVM address of the facilitator that the client must bind into the Permit2 witness when constructing the payment payload.\n  - `batch-settlement` on EVM: `receiverAuthorizer` (the EVM address authorized to sign claim batches) and `delegatedRefund` (`true` when cooperative refunds are bound to the authenticated caller).',
        examples: [{ feePayer: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT' }],
      }),
    ),
  },
  {
    ref: 'x402SupportedPaymentKind',
    description:
      'The supported payment kind for the x402 protocol. A kind is comprised of a scheme and a network, which together uniquely identify a way to move money on the x402 protocol. For more details, please see [x402 Schemes](https://github.com/coinbase/x402?tab=readme-ov-file#schemes).',
  },
)

export type X402SupportedPaymentKind = Static<typeof X402SupportedPaymentKindSchema>

export const X402ResourceQualitySchema = Type.Object(
  {
    l30DaysTotalCalls: Type.Optional(
      Type.Integer({
        description: 'Total number of paid calls to a resource in the last 30 days.',
        examples: [42],
      }),
    ),
    l30DaysUniquePayers: Type.Optional(
      Type.Integer({
        description: 'Number of unique payers to a resource in the last 30 days.',
        examples: [15],
      }),
    ),
    lastCalledAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the most recent paid call to a resource.',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
  },
  {
    ref: 'x402ResourceQuality',
    description: 'Quality metrics for a discovered x402 resource.',
    examples: [
      { l30DaysTotalCalls: 42, l30DaysUniquePayers: 15, lastCalledAt: '2024-01-15T10:30:00Z' },
    ],
  },
)

export type X402ResourceQuality = Static<typeof X402ResourceQualitySchema>

export const X402DiscoveryResourceSchema = Type.Object(
  {
    resource: Type.String({
      description: 'The URL of the resource.',
      examples: ['https://api.example.com/weather/forecast'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A human-readable description of the resource.',
        examples: ['Real-time weather forecast data'],
      }),
    ),
    type: Type.Union([Type.Literal('http'), Type.Literal('mcp')], {
      description: 'Communication protocol (e.g., "http", "mcp").',
      examples: ['http'],
    }),
    x402Version: X402VersionSchema,
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the last update.',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
    accepts: Type.Optional(
      Type.Array(X402PaymentRequirementsSchema, {
        description: 'Payment requirements accepted by the resource.',
        examples: [
          [
            {
              scheme: 'exact',
              network: 'eip155:8453',
              amount: '1000000',
              payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
              maxTimeoutSeconds: 60,
            },
          ],
        ],
      }),
    ),
    extensions: Type.Optional(
      Type.Any({
        description:
          'Map of x402 protocol extensions supported by the resource, keyed by extension name.',
        examples: [{ bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } }],
      }),
    ),
    quality: Type.Optional(X402ResourceQualitySchema),
    serviceName: Type.Optional(
      Type.String({
        description:
          'Display name of the service this resource belongs to. This is a free-form\nlabel for grouping and presentation only — it is not a stable identifier, and two resources\nsharing the same `serviceName` are not guaranteed to belong to the same logical service.\n',
        examples: ['Weather API'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Low-cardinality string labels associated with the resource for client-side\nfiltering and display. Values are free-form (no controlled vocabulary) and case-sensitive.\nOrder is not significant and duplicates are not expected.\n',
        examples: [['weather', 'data']],
      }),
    ),
    bundleSlugs: Type.Optional(
      Type.Array(Type.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', maxLength: 64 }), {
        maxItems: 50,
        description:
          'Slugs of the curated x402 bundles this resource belongs to. A bundle is an ordered, named grouping of curated resources covering a common agent workflow. Present only for Coinbase-curated resources (`curated: true`); omitted when the resource is not curated or is not a member of any bundle.',
        examples: [['defi-trading']],
      }),
    ),
    iconUrl: Type.Optional(UrlSchema),
    curated: Type.Optional(
      Type.Boolean({
        description:
          'Whether this resource is a Coinbase-curated endpoint. Curated endpoints have passed the\npartner-admission and verification bar and surface higher in search and listing results.\nOmitted (treated as `false`) when the resource is not curated.\n',
        examples: [true],
      }),
    ),
    skillUrl: Type.Optional(UrlSchema),
  },
  {
    ref: 'x402DiscoveryResource',
    description:
      "A single discovered x402 resource. Its fields come from three sources:\n\n- **x402 protocol** — negotiated from the resource's payment-required response: `resource`,\n  `type`, `x402Version`, `accepts`, `extensions`.\n- **Provider-supplied** — metadata published by the resource owner: `description`,\n  `serviceName`, `tags`.\n- **Coinbase-derived** — added during ingestion and curation: `iconUrl`, `quality`,\n  `lastUpdated`, and (for Coinbase-curated endpoints only) `curated`, `skillUrl` (a\n  Coinbase-authored SKILL.md), and `bundleSlugs`.\n",
  },
)

export type X402DiscoveryResource = Static<typeof X402DiscoveryResourceSchema>

export const X402DiscoveryResourcesResponseSchema = Type.Object(
  {
    x402Version: X402VersionSchema,
    items: Type.Array(X402DiscoveryResourceSchema, {
      description: 'List of discovered x402 resources.',
      examples: [
        [
          {
            resource: 'https://api.example.com/weather/forecast',
            description: 'Real-time weather forecast data.',
            type: 'http',
            x402Version: 2,
            lastUpdated: '2024-01-15T10:30:00Z',
            accepts: [
              {
                scheme: 'exact',
                network: 'eip155:8453',
                amount: '1000000',
                payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
                maxTimeoutSeconds: 60,
              },
            ],
            extensions: {
              bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} },
            },
            quality: {
              l30DaysTotalCalls: 42,
              l30DaysUniquePayers: 15,
              lastCalledAt: '2024-01-15T10:30:00Z',
            },
            serviceName: 'Weather API',
            tags: ['weather', 'data'],
            iconUrl: 'https://res.cloudinary.com/bdb-prod/image/upload/...',
            curated: true,
            skillUrl: 'https://skills.cdp.coinbase.com/weather-api/SKILL.md',
          },
        ],
      ],
    }),
    pagination: Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description: 'The number of discovered x402 resources to return per page.',
            examples: [100],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description: 'The offset of the first discovered x402 resource to return.',
            examples: [0],
          }),
        ),
        total: Type.Optional(
          Type.Integer({
            description: 'The total number of discovered x402 resources.',
            examples: [1000],
          }),
        ),
      },
      {
        description: 'Pagination information for the response.',
        examples: [{ limit: 100, offset: 0, total: 1000 }],
      },
    ),
  },
  {
    ref: 'x402DiscoveryResourcesResponse',
    description: 'Response containing discovered x402 resources.',
  },
)

export type X402DiscoveryResourcesResponse = Static<typeof X402DiscoveryResourcesResponseSchema>

export const X402DiscoveryMerchantResponseSchema = Type.Object(
  {
    x402Version: X402VersionSchema,
    payTo: BlockchainAddressSchema,
    resources: Type.Array(X402DiscoveryResourceSchema, {
      description:
        "List of discovered x402 resources associated with the merchant's payTo address. This list is empty when no active resources are found.",
      examples: [
        [
          {
            resource: 'https://api.example.com/premium/data',
            description: 'Premium API access for data analysis.',
            type: 'http',
            x402Version: 2,
            lastUpdated: '2024-01-15T10:30:00Z',
            accepts: [
              {
                scheme: 'exact',
                network: 'eip155:8453',
                amount: '1000000',
                payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
                maxTimeoutSeconds: 60,
              },
            ],
            extensions: {
              bazaar: { info: { input: { type: 'http', method: 'POST' } }, schema: {} },
            },
            quality: {
              l30DaysTotalCalls: 42,
              l30DaysUniquePayers: 15,
              lastCalledAt: '2024-01-15T10:30:00Z',
            },
            serviceName: 'Premium Data API',
            tags: ['data', 'analytics'],
            iconUrl: 'https://res.cloudinary.com/bdb-prod/image/upload/...',
            curated: true,
            skillUrl: 'https://skills.cdp.coinbase.com/premium-data-api/SKILL.md',
          },
        ],
      ],
    }),
    pagination: Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description: 'The number of resources returned per page.',
            examples: [20],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description: 'The offset of the first resource returned.',
            examples: [0],
          }),
        ),
        total: Type.Optional(
          Type.Integer({
            description:
              "The total number of resources associated with the merchant's payTo address.",
            examples: [10],
          }),
        ),
      },
      {
        description: 'Pagination information for the response.',
        examples: [{ limit: 20, offset: 0, total: 10 }],
      },
    ),
  },
  {
    ref: 'x402DiscoveryMerchantResponse',
    description:
      'Response containing x402 resources associated with a merchant payment address. The resources list is empty when no active resources are found.',
  },
)

export type X402DiscoveryMerchantResponse = Static<typeof X402DiscoveryMerchantResponseSchema>

export const X402SearchResourcesResponseSchema = Type.Object(
  {
    resources: Type.Array(X402DiscoveryResourceSchema, {
      description: 'List of x402 resources matching the search query and filters.',
      examples: [
        [
          {
            resource: 'https://api.example.com/weather/forecast',
            description: 'Real-time weather forecast data.',
            type: 'http',
            x402Version: 2,
            lastUpdated: '2024-01-15T10:30:00Z',
            accepts: [
              {
                scheme: 'exact',
                network: 'eip155:8453',
                amount: '1000000',
                payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
                maxTimeoutSeconds: 60,
              },
            ],
            extensions: {
              bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} },
            },
            quality: {
              l30DaysTotalCalls: 42,
              l30DaysUniquePayers: 15,
              lastCalledAt: '2024-01-15T10:30:00Z',
            },
            serviceName: 'Weather API',
            tags: ['weather', 'data'],
            iconUrl: 'https://res.cloudinary.com/bdb-prod/image/upload/...',
            curated: true,
            skillUrl: 'https://skills.cdp.coinbase.com/weather-api/SKILL.md',
          },
        ],
      ],
    }),
    partialResults: Type.Boolean({
      description:
        'Indicates whether the result set was truncated because there were more results than the requested limit.',
      examples: [false],
    }),
    searchMethod: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('vector'), Type.Literal('hybrid')], {
        description:
          'The search method used to retrieve the results (e.g., "text", "vector", "hybrid").',
        examples: ['text'],
      }),
    ),
    x402Version: X402VersionSchema,
  },
  { ref: 'x402SearchResourcesResponse', description: 'Response from a search for x402 resources.' },
)

export type X402SearchResourcesResponse = Static<typeof X402SearchResourcesResponseSchema>

export const X402McpRequestSchema = Type.Object(
  {
    jsonrpc: Type.Literal('2.0', {
      description: 'JSON-RPC version, must be "2.0".',
      examples: ['2.0'],
    }),
    id: Type.Optional(
      Type.Union([Type.String(), Type.Integer()], {
        description: 'Request identifier.',
        examples: [1],
      }),
    ),
    method: Type.String({ description: 'The MCP method to invoke.', examples: ['tools/list'] }),
    params: Type.Optional(
      Type.Any({ description: 'Optional parameters for the method.', examples: [{}] }),
    ),
  },
  { ref: 'x402McpRequest', description: 'A JSON-RPC 2.0 request for the Model Context Protocol.' },
)

export type X402McpRequest = Static<typeof X402McpRequestSchema>

export const X402McpErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code.', examples: [-32600] }),
    message: Type.String({ description: 'Error message.', examples: ['Invalid Request'] }),
    data: Type.Optional(Type.Any({ description: 'Additional error data.', examples: [{}] })),
  },
  {
    ref: 'x402McpError',
    description: 'JSON-RPC 2.0 error object.',
    examples: [{ code: -32600, message: 'Invalid Request', data: {} }],
  },
)

export type X402McpError = Static<typeof X402McpErrorSchema>

export const X402McpResponseSchema = Type.Object(
  {
    jsonrpc: Type.Literal('2.0', { description: 'JSON-RPC version.', examples: ['2.0'] }),
    id: Type.Optional(
      Type.Union([
        Type.Union([Type.String(), Type.Integer()], {
          description: 'Request identifier (matches the request ID, null for notifications).',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    result: Type.Optional(
      Type.Any({
        description: 'The result of the method call (present on success).',
        examples: [{ tools: [] }],
      }),
    ),
    error: Type.Optional(X402McpErrorSchema),
  },
  {
    ref: 'x402McpResponse',
    description: 'A JSON-RPC 2.0 response for the Model Context Protocol.',
  },
)

export type X402McpResponse = Static<typeof X402McpResponseSchema>

export const X402BundleSchema = Type.Object(
  {
    slug: Type.String({
      pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
      maxLength: 64,
      description:
        'The stable, unique, URL-safe identifier for the bundle. Used as the path segment in `GET /v2/x402/discovery/bundles/{bundleSlug}`.',
      examples: ['defi-trading'],
    }),
    name: Type.String({
      description: 'The human-readable display name of the bundle.',
      examples: ['DeFi Trading'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A human-readable description of the workflow the bundle covers.',
        examples: ['Endpoints for discovering prices, routing swaps, and settling trades onchain.'],
      }),
    ),
  },
  {
    ref: 'x402Bundle',
    description:
      'A curated workflow bundle: an ordered, named grouping of curated x402 resources that together cover a common agent workflow. This metadata shape is returned by the bundle list endpoint; the per-bundle detail endpoint additionally returns the joined member resources.',
  },
)

export type X402Bundle = Static<typeof X402BundleSchema>

export const X402BundlesResponseSchema = Type.Object(
  {
    bundles: Type.Array(X402BundleSchema, {
      maxItems: 50,
      description:
        'The list of available curated bundles. This list is empty when no bundles are defined.',
      examples: [
        [
          {
            slug: 'defi-trading',
            name: 'DeFi Trading',
            description:
              'Endpoints for discovering prices, routing swaps, and settling trades onchain.',
          },
          {
            slug: 'market-data',
            name: 'Market Data',
            description: 'Endpoints for real-time and historical market data.',
          },
        ],
      ],
    }),
  },
  {
    ref: 'x402BundlesResponse',
    description:
      'Response containing the available curated x402 bundles. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.',
  },
)

export type X402BundlesResponse = Static<typeof X402BundlesResponseSchema>

export const X402BundleResponseSchema = Type.Intersect(
  [
    X402BundleSchema,
    Type.Object({
      resources: Type.Array(X402DiscoveryResourceSchema, {
        maxItems: 50,
        description:
          "The bundle's member resources in bundle-defined order. Each entry is the full discovery metadata for a curated endpoint belonging to this bundle. Bundle membership is capped at 50 resources.",
        examples: [
          [
            {
              resource: 'https://api.example.com/prices',
              description: 'Real-time token prices.',
              type: 'http',
              x402Version: 2,
              curated: true,
              skillUrl: 'https://skills.cdp.coinbase.com/prices-api/SKILL.md',
            },
          ],
        ],
      }),
    }),
  ],
  {
    ref: 'x402BundleResponse',
    description:
      "Response containing a single curated bundle's metadata and its ordered member resources. Members are the bundle's curated endpoints joined to their full discovery metadata, in bundle-defined order. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.",
  },
)

export type X402BundleResponse = Static<typeof X402BundleResponseSchema>

export const X402ValidateRequestSchema = Type.Object(
  {
    resource: HttpsUrlSchema,
    method: Type.Optional(
      Type.Union([Type.Literal('GET'), Type.Literal('POST')], {
        description:
          'The HTTP method used to probe the endpoint. Only GET and POST are supported; other verbs are intentionally rejected because x402 resources are expected to respond to these methods.',
        examples: ['GET'],
        default: 'GET',
      }),
    ),
  },
  {
    ref: 'x402ValidateRequest',
    description: "Request to validate an x402 endpoint's bazaar-discovery configuration.",
    examples: [{ resource: 'https://api.example.com/weather/forecast', method: 'GET' }],
  },
)

export type X402ValidateRequest = Static<typeof X402ValidateRequestSchema>

export const X402ValidateCheckSchema = Type.Object(
  {
    check: Type.Union(
      [
        Type.Literal('reachable'),
        Type.Literal('returns_402'),
        Type.Literal('has_bazaar_extension'),
        Type.Literal('parse'),
      ],
      {
        description:
          'The name of the preflight check. New values may be added in future versions; clients should handle unknown values gracefully.',
        examples: ['returns_402'],
      },
    ),
    passed: Type.Boolean({ description: 'Whether the check passed.', examples: [true] }),
    detail: Type.String({
      description: 'A human-readable explanation of the check result.',
      examples: ['Endpoint responded with HTTP 402 Payment Required.'],
    }),
    expected: Type.Optional(
      Type.String({
        description: 'The value the check expected, when applicable.',
        examples: ['402'],
      }),
    ),
    actual: Type.Optional(
      Type.String({
        description: 'The value the check observed, when applicable.',
        examples: ['402'],
      }),
    ),
    severity: Type.Union([Type.Literal('required'), Type.Literal('advisory')], {
      description:
        'Whether this check is a hard indexing requirement or a quality recommendation. A `required` check affects validity when it fails. An `advisory` check (for example, a missing output schema) is a suggestion to improve discoverability and does not make the endpoint invalid.',
      examples: ['required'],
    }),
  },
  {
    ref: 'x402ValidateCheck',
    description: 'The result of a single preflight check performed against the x402 endpoint.',
    examples: [
      {
        check: 'returns_402',
        passed: true,
        detail: 'Endpoint responded with HTTP 402 Payment Required.',
        expected: '402',
        actual: '402',
        severity: 'required',
      },
    ],
  },
)

export type X402ValidateCheck = Static<typeof X402ValidateCheckSchema>

export const X402ValidateSimulationSchema = Type.Object(
  {
    outcome: Type.Union([Type.Literal('accepted'), Type.Literal('rejected')], {
      description:
        'The simulated facilitator outcome: `accepted` if the facilitator would index the resource, or `rejected` if it would reject it.',
      examples: ['accepted'],
    }),
    rejectionReason: Type.Optional(
      Type.String({
        description:
          'The reason the resource would be rejected, present only when `outcome` is `rejected`.',
        examples: ['Resource is missing a supported payment scheme.'],
      }),
    ),
  },
  {
    ref: 'x402ValidateSimulation',
    description: 'The simulated facilitator decision for the x402 endpoint.',
    examples: [{ outcome: 'accepted' }],
  },
)

export type X402ValidateSimulation = Static<typeof X402ValidateSimulationSchema>

export const X402ValidateIndexSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'Whether the indexed resource is active and served in discovery results.',
      examples: [true],
    }),
    lastCrawledAt: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When the endpoint was last crawled, or `null` if it has been indexed but not yet crawled.',
        examples: ['2026-06-01T12:00:00Z'],
      }),
      Type.Null(),
    ]),
    quality: Type.Optional(X402ResourceQualitySchema),
  },
  {
    ref: 'x402ValidateIndex',
    description: 'Bazaar index status for a validated x402 endpoint.',
    examples: [
      {
        active: true,
        lastCrawledAt: '2026-06-01T12:00:00Z',
        quality: {
          l30DaysTotalCalls: 42,
          l30DaysUniquePayers: 15,
          lastCalledAt: '2026-06-01T12:00:00Z',
        },
      },
    ],
  },
)

export type X402ValidateIndex = Static<typeof X402ValidateIndexSchema>

export const X402ValidateResponseSchema = Type.Object(
  {
    valid: Type.Boolean({
      description:
        'Whether the endpoint is valid: all preflight checks passed and the facilitator would index the resource.',
      examples: [true],
    }),
    statusCode: Type.Union([
      Type.Integer({
        description:
          'The HTTP status code returned by the endpoint, or `null` if the endpoint was not reachable.',
        examples: [402],
      }),
      Type.Null(),
    ]),
    x402Version: Type.Union([
      Type.Integer({
        description:
          'The x402 protocol version advertised by the endpoint, or `null` if it could not be determined. Intentionally a bare integer rather than the `X402Version` enum so the validator can surface unsupported or malformed version values returned by non-conforming endpoints.',
        examples: [2],
      }),
      Type.Null(),
    ]),
    preflight: Type.Array(X402ValidateCheckSchema, {
      description:
        'All check results in run order. Well-known check names are `reachable`, `returns_402`, `has_bazaar_extension`, and `parse`. Additional checks may be added in future versions.',
    }),
    paymentRequirements: Type.Union([X402PaymentRequirementsSchema, Type.Null()]),
    bazaarExtension: Type.Union([
      Type.Any({
        description:
          "The `extensions.bazaar` block from the endpoint's discovery metadata, or `null` if the bazaar extension was absent or the endpoint was not reachable. Lets sellers verify the discovery configuration their endpoint is advertising.",
        examples: [{ info: { input: { type: 'http', method: 'GET' } }, schema: {} }],
      }),
      Type.Null(),
    ]),
    simulation: X402ValidateSimulationSchema,
    index: Type.Union([X402ValidateIndexSchema, Type.Null()]),
  },
  {
    ref: 'x402ValidateResponse',
    description: "Response from validating an x402 endpoint's bazaar-discovery configuration.",
    examples: [
      {
        valid: true,
        statusCode: 402,
        x402Version: 2,
        preflight: [
          {
            check: 'reachable',
            passed: true,
            detail: 'Endpoint responded within the timeout.',
            severity: 'required',
          },
          {
            check: 'returns_402',
            passed: true,
            detail: 'Endpoint responded with HTTP 402 Payment Required.',
            expected: '402',
            actual: '402',
            severity: 'required',
          },
          {
            check: 'has_bazaar_extension',
            passed: true,
            detail: 'Payment requirements include the bazaar discovery extension.',
            severity: 'required',
          },
          {
            check: 'parse',
            passed: true,
            detail: 'Payment requirements parsed successfully.',
            severity: 'required',
          },
        ],
        paymentRequirements: {
          scheme: 'exact',
          network: 'base',
          maxAmountRequired: '100000',
          resource: 'https://api.example.com/weather/forecast',
          description: 'Real-time weather forecast data.',
          mimeType: 'application/json',
          payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
          maxTimeoutSeconds: 60,
        },
        bazaarExtension: { info: { input: { type: 'http', method: 'GET' } }, schema: {} },
        simulation: { outcome: 'accepted' },
        index: {
          active: true,
          lastCrawledAt: '2026-06-01T12:00:00Z',
          quality: {
            l30DaysTotalCalls: 42,
            l30DaysUniquePayers: 15,
            lastCalledAt: '2026-06-01T12:00:00Z',
          },
        },
      },
    ],
  },
)

export type X402ValidateResponse = Static<typeof X402ValidateResponseSchema>

export const InitiateOnrampVerificationRequestSchema = Type.Object(
  {
    channel: Type.Union([Type.Literal('sms'), Type.Literal('email')], {
      description: 'The OTP delivery channel.',
      examples: ['sms'],
    }),
    destination: Type.Union([PhoneNumberSchema, EmailSchema], {
      description: 'The phone number or email address to send the OTP to.',
      examples: ['+12055555555'],
    }),
  },
  {
    ref: 'InitiateOnrampVerificationRequest',
    description: 'Request body for initiating an onramp OTP verification.',
  },
)

export type InitiateOnrampVerificationRequest = Static<
  typeof InitiateOnrampVerificationRequestSchema
>

export const OnrampVerificationIdSchema = Type.String({
  ref: 'OnrampVerificationId',
  pattern: '^onramp_verification_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  description:
    'A unique identifier for an onramp verification record, in the format `onramp_verification_<uuid>`.',
  examples: ['onramp_verification_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
})

export type OnrampVerificationId = Static<typeof OnrampVerificationIdSchema>

export const OnrampVerificationInitiationSchema = Type.Object(
  {
    verificationId: OnrampVerificationIdSchema,
    otpExpiresAt: Type.String({
      format: 'date-time',
      description: 'The deadline for submitting the OTP code (10 minutes from now).',
      examples: ['2025-04-24T00:10:00Z'],
    }),
  },
  {
    ref: 'OnrampVerificationInitiation',
    description: 'The result of initiating an onramp OTP verification.',
  },
)

export type OnrampVerificationInitiation = Static<typeof OnrampVerificationInitiationSchema>

export const SubmitOnrampVerificationRequestSchema = Type.Object(
  {
    otpCode: Type.String({
      pattern: '^\\d{6}$',
      description: 'The 6-digit OTP code the user received.',
      examples: ['123456'],
    }),
  },
  {
    ref: 'SubmitOnrampVerificationRequest',
    description: 'Request body for submitting an OTP code to complete an onramp verification.',
  },
)

export type SubmitOnrampVerificationRequest = Static<typeof SubmitOnrampVerificationRequestSchema>

export const OnrampVerificationConfirmationSchema = Type.Object(
  {
    verificationId: OnrampVerificationIdSchema,
    verificationExpiresAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this verification expires for order placement.',
      examples: ['2025-06-23T00:00:00Z'],
    }),
  },
  {
    ref: 'OnrampVerificationConfirmation',
    description: 'The result of successfully submitting an onramp OTP verification.',
  },
)

export type OnrampVerificationConfirmation = Static<typeof OnrampVerificationConfirmationSchema>

export const OnrampOrderPaymentMethodTypeIdSchema = Type.Union(
  [Type.Literal('GUEST_CHECKOUT_APPLE_PAY'), Type.Literal('GUEST_CHECKOUT_GOOGLE_PAY')],
  {
    ref: 'OnrampOrderPaymentMethodTypeId',
    description: 'The type of payment method to be used to complete an onramp order.',
    examples: ['GUEST_CHECKOUT_APPLE_PAY'],
  },
)

export type OnrampOrderPaymentMethodTypeId = Static<typeof OnrampOrderPaymentMethodTypeIdSchema>

export const OnrampUserAuthTokenSchema = Type.String({
  ref: 'OnrampUserAuthToken',
  description:
    'A reusable, PII-free token issued after a user completes verification in the embedded onramp flow. It encodes only the underlying verification IDs, no personal information. Pass it on subsequent orders to take a returning user straight to the pay button, skipping OTP when checking out to the same wallet.\n\nIn the embedded flow, `phoneNumber`, `email`, `phoneNumberVerifiedAt`, and `agreementAcceptedAt` are handled by Coinbase in the hosted popup and may be omitted from the request even though they are required for the standard partner-verified flow. Reuse is best-effort: an invalid, expired, or different-wallet token still requires the user to verify. Valid for 60 days.',
  examples: ['eyJ2ZXJpZmljYXRpb25JZHMiOlsidl9hYmMxMjMiLCJ2X2RlZjQ1NiJdfQ=='],
})

export type OnrampUserAuthToken = Static<typeof OnrampUserAuthTokenSchema>

export const OnrampOrderFeeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('FEE_TYPE_NETWORK'), Type.Literal('FEE_TYPE_EXCHANGE')], {
      description: 'The type of fee.',
      examples: ['FEE_TYPE_NETWORK'],
    }),
    amount: Type.String({ description: 'The amount of the fee.', examples: ['0.95'] }),
    currency: Type.String({ description: 'The currency of the fee.', examples: ['USDC'] }),
  },
  { ref: 'OnrampOrderFee', description: 'A fee associated with an order.' },
)

export type OnrampOrderFee = Static<typeof OnrampOrderFeeSchema>

export const OnrampOrderStatusSchema = Type.Union(
  [
    Type.Literal('ONRAMP_ORDER_STATUS_PENDING_AUTH'),
    Type.Literal('ONRAMP_ORDER_STATUS_PENDING_VERIFICATION'),
    Type.Literal('ONRAMP_ORDER_STATUS_PENDING_PAYMENT'),
    Type.Literal('ONRAMP_ORDER_STATUS_PROCESSING'),
    Type.Literal('ONRAMP_ORDER_STATUS_COMPLETED'),
    Type.Literal('ONRAMP_ORDER_STATUS_FAILED'),
  ],
  {
    ref: 'OnrampOrderStatus',
    description: 'The status of an onramp order.',
    examples: ['ONRAMP_ORDER_STATUS_COMPLETED'],
  },
)

export type OnrampOrderStatus = Static<typeof OnrampOrderStatusSchema>

export const OnrampOrderSchema = Type.Object(
  {
    orderId: Type.String({
      description: 'The ID of the onramp order.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    paymentTotal: Type.String({
      description: 'The total amount of fiat to be paid, inclusive of any fees.',
      examples: ['100.75'],
    }),
    paymentSubtotal: Type.String({
      description: 'The amount of fiat to be converted to crypto.',
      examples: ['100'],
    }),
    paymentCurrency: Type.String({
      description: 'The fiat currency to be converted to crypto.',
      examples: ['USD'],
    }),
    paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
    purchaseAmount: Type.String({
      description: 'The amount of crypto to be purchased.',
      examples: ['100.000000'],
    }),
    purchaseCurrency: Type.String({
      description: 'The crypto currency to be purchased.',
      examples: ['USDC'],
    }),
    fees: Type.Array(OnrampOrderFeeSchema, {
      description: 'The fees associated with the order.',
      examples: [
        [
          { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
          { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
        ],
      ],
    }),
    exchangeRate: Type.String({
      description:
        'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
      examples: ['1'],
    }),
    destinationAddress: BlockchainAddressSchema,
    destinationNetwork: Type.String({
      description: 'The network to send the crypto on.',
      examples: ['base'],
    }),
    status: OnrampOrderStatusSchema,
    txHash: Type.Optional(
      Type.String({
        description:
          'The transaction hash of the order (only available once crypto has been sent).',
        examples: ['0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb'],
      }),
    ),
    createdAt: Type.String({
      description: 'The date and time the order was created.',
      examples: ['2025-04-24T00:00:00Z'],
    }),
    updatedAt: Type.String({
      description: 'The date and time the order was last updated.',
      examples: ['2025-04-24T00:00:00Z'],
    }),
    partnerUserRef: Type.Optional(
      Type.String({ description: 'The partner user reference ID.', examples: ['user123'] }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description:
          'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
        examples: ['1f1c19e8-d0e9-6443-b706-92a4d033d043'],
      }),
    ),
  },
  { ref: 'OnrampOrder', description: 'An Onramp order.' },
)

export type OnrampOrder = Static<typeof OnrampOrderSchema>

export const OnrampPaymentLinkTypeSchema = Type.Union(
  [
    Type.Literal('PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON'),
    Type.Literal('PAYMENT_LINK_TYPE_GOOGLE_PAY_BUTTON'),
    Type.Literal('PAYMENT_LINK_TYPE_EMBEDDED_ORDER'),
  ],
  {
    ref: 'OnrampPaymentLinkType',
    description: 'The type of payment link.',
    examples: ['PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON'],
  },
)

export type OnrampPaymentLinkType = Static<typeof OnrampPaymentLinkTypeSchema>

export const OnrampPaymentLinkSchema = Type.Object(
  { url: UrlSchema, paymentLinkType: OnrampPaymentLinkTypeSchema },
  {
    ref: 'OnrampPaymentLink',
    description:
      'A payment link to pay for an order.\n\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp-&-offramp/onramp-apis/onramp-overview) for details on how to integrate with the different payment link types.',
  },
)

export type OnrampPaymentLink = Static<typeof OnrampPaymentLinkSchema>

export const OnrampQuotePaymentMethodTypeIdSchema = Type.Union(
  [
    Type.Literal('CARD'),
    Type.Literal('ACH'),
    Type.Literal('APPLE_PAY'),
    Type.Literal('GOOGLE_PAY'),
    Type.Literal('PAYPAL'),
    Type.Literal('FIAT_WALLET'),
    Type.Literal('CRYPTO_WALLET'),
  ],
  {
    ref: 'OnrampQuotePaymentMethodTypeId',
    description: 'The type of payment method used to generate the onramp quote.',
    examples: ['CARD'],
  },
)

export type OnrampQuotePaymentMethodTypeId = Static<typeof OnrampQuotePaymentMethodTypeIdSchema>

export const UriSchema = Type.String({
  ref: 'Uri',
  format: 'uri',
  pattern: '^.*://.*$',
  minLength: 5,
  maxLength: 2048,
  description: 'A valid URI.',
  examples: ['foo://bar'],
})

export type Uri = Static<typeof UriSchema>

export const OnrampSessionRequestSchema = Type.Object(
  {
    purchaseCurrency: Type.String({
      description:
        "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`) of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
      examples: ['USDC'],
    }),
    destinationNetwork: Type.String({
      description:
        "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
      examples: ['base'],
    }),
    destinationAddress: BlockchainAddressSchema,
    paymentAmount: Type.Optional(
      Type.String({
        description:
          'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount of the payment currency.',
        examples: ['100.00'],
      }),
    ),
    purchaseAmount: Type.Optional(
      Type.String({
        description:
          'A string representing the amount of crypto the user wishes to purchase. When using this parameter, the returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase currency.',
        examples: ['10.000000'],
      }),
    ),
    paymentCurrency: Type.Optional(
      Type.String({
        description: 'The fiat currency to be converted to crypto.',
        examples: ['USD'],
      }),
    ),
    paymentMethod: Type.Optional(OnrampQuotePaymentMethodTypeIdSchema),
    country: Type.Optional(
      Type.String({
        description: 'The ISO 3166-1 two letter country code (e.g. US).',
        examples: ['US'],
      }),
    ),
    subdivision: Type.Optional(
      Type.String({
        description: 'The ISO 3166-2 two letter state code (e.g. NY). Only required for US.',
        examples: ['NY'],
      }),
    ),
    redirectUrl: Type.Optional(UriSchema),
    clientIp: Type.Optional(
      Type.String({
        description: 'The IP address of the end user requesting the onramp transaction.',
        examples: ['127.0.0.1'],
      }),
    ),
    partnerUserRef: Type.Optional(
      Type.String({
        description:
          'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
        examples: ['user-1234'],
      }),
    ),
  },
  {
    ref: 'OnrampSessionRequest',
    description:
      'Common request parameters shared by [Create Onramp Session](#operation/createOnrampSession) and [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge).',
  },
)

export type OnrampSessionRequest = Static<typeof OnrampSessionRequestSchema>

export const OnrampSessionSchema = Type.Object(
  { onrampUrl: UrlSchema },
  {
    ref: 'OnrampSession',
    description: 'An onramp session containing a ready-to-use onramp URL.',
    examples: [{ onrampUrl: 'https://pay.coinbase.com/buy?sessionToken=abc123F' }],
  },
)

export type OnrampSession = Static<typeof OnrampSessionSchema>

export const OnrampQuoteSchema = Type.Object(
  {
    paymentTotal: Type.String({
      description: 'The total amount of fiat to be paid, inclusive of any fees.',
      examples: ['100.75'],
    }),
    paymentSubtotal: Type.String({
      description: 'The amount of fiat to be converted to crypto.',
      examples: ['100.00'],
    }),
    paymentCurrency: Type.String({
      description: 'The fiat currency to be converted to crypto.',
      examples: ['USD'],
    }),
    purchaseAmount: Type.String({
      description: 'The amount of crypto to be purchased.',
      examples: ['100.000000'],
    }),
    purchaseCurrency: Type.String({
      description: 'The crypto currency to be purchased.',
      examples: ['USDC'],
    }),
    destinationNetwork: Type.String({
      description: 'The network to send the crypto on.',
      examples: ['base'],
    }),
    fees: Type.Array(OnrampOrderFeeSchema, {
      description: 'The fees associated with the quote.',
      examples: [
        [
          { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
          { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
        ],
      ],
    }),
    exchangeRate: Type.String({
      description:
        'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
      examples: ['1'],
    }),
  },
  {
    ref: 'OnrampQuote',
    description: 'Quote information with pricing details for the crypto purchase.',
    examples: [
      {
        paymentTotal: '100.75',
        paymentSubtotal: '100.00',
        paymentCurrency: 'USD',
        purchaseAmount: '100.000000',
        purchaseCurrency: 'USDC',
        destinationNetwork: 'base',
        fees: [
          { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
          { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
        ],
        exchangeRate: '1',
      },
    ],
  },
)

export type OnrampQuote = Static<typeof OnrampQuoteSchema>

export const OnrampMobileChallengeTokenSchema = Type.String({
  ref: 'OnrampMobileChallengeToken',
  minLength: 16,
  maxLength: 2048,
  description:
    'An opaque server-issued token used in the App2App onramp handoff. Treat it as an opaque string — do not attempt to parse or decode its contents.',
  examples: ['MWYwNWQwODktZTZlYy02OTdlLTgzZTYtMTI3NzcyOWJhNjM3'],
})

export type OnrampMobileChallengeToken = Static<typeof OnrampMobileChallengeTokenSchema>

export const OnrampMobileChallengeSchema = Type.Object(
  {
    challenge: OnrampMobileChallengeTokenSchema,
    expiresAt: Type.String({
      format: 'date-time',
      description:
        'The time at which the challenge expires. Challenges are short-lived; submit the attestation to [Create Onramp Mobile Session](#operation/createOnrampMobileSession) before this time or request a new challenge.',
      examples: ['2025-04-24T00:05:00Z'],
    }),
  },
  {
    ref: 'OnrampMobileChallenge',
    description: 'A server-issued challenge for platform attestation in an App2App onramp handoff.',
  },
)

export type OnrampMobileChallenge = Static<typeof OnrampMobileChallengeSchema>

export const IosAssertionPayloadSchema = Type.Object(
  {
    keyId: Type.String({
      description:
        'The key identifier of the iOS App Attest key previously registered via the attestation registration endpoint. This is the `keyId` returned by `DCAppAttestService.generateKey()`.',
      examples: ['abc123def456'],
    }),
    assertion: Type.String({
      description:
        'Base64-encoded App Attest assertion generated by `DCAppAttestService.generateAssertion(keyId, clientDataHash: SHA256(challenge))`.',
      examples: ['eyJhbGci...'],
    }),
  },
  {
    ref: 'IosAssertionPayload',
    description: 'iOS App Attest assertion payload for verifying a signed challenge.',
  },
)

export type IosAssertionPayload = Static<typeof IosAssertionPayloadSchema>

export const AndroidIntegrityPayloadSchema = Type.Object(
  {
    integrityToken: Type.String({
      description:
        'Play Integrity token obtained from `StandardIntegrityManager.requestToken()`, proving this request originates from a genuine, unmodified installation of the partner app. Request the token with `requestHash` set to the challenge string returned by [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge). Pass that string through unchanged. Do not hash it.',
      examples: ['eyJhbGci...'],
    }),
  },
  {
    ref: 'AndroidIntegrityPayload',
    description: 'Android Play Integrity Standard API payload for verifying a signed challenge.',
  },
)

export type AndroidIntegrityPayload = Static<typeof AndroidIntegrityPayloadSchema>

export const CreateOnrampMobileSessionRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'CreateOnrampMobileSessionRequest',
  description: 'Request body for creating an onramp mobile session.',
})

export type CreateOnrampMobileSessionRequest = Static<typeof CreateOnrampMobileSessionRequestSchema>

export const IosAttestationChallengeSchema = Type.Object(
  {
    challenge: Type.String({
      pattern: '^[A-Za-z0-9+/]+=*$',
      minLength: 44,
      maxLength: 44,
      description:
        'Base64-encoded cryptographically secure random challenge (32 bytes). This challenge is one-time use and must be included in the iOS attestation request.',
      examples: ['YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY='],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the challenge expires. Challenges are valid for 5 minutes.',
      examples: ['2026-02-03T10:35:00Z'],
    }),
  },
  {
    ref: 'IosAttestationChallenge',
    description:
      'A cryptographic challenge for iOS App Attest attestation. Used only by iOS clients - Android uses a different flow with Play Integrity Standard API tokens.',
  },
)

export type IosAttestationChallenge = Static<typeof IosAttestationChallengeSchema>

export const IosBundleIdSchema = Type.String({
  ref: 'IosBundleId',
  pattern: '^[a-zA-Z0-9.-]+$',
  description:
    "iOS application bundle identifier (`CFBundleIdentifier`), as configured in the app's Xcode project / Info.plist, or shown for the App ID in Apple Developer. Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), and periods (.), typically in reverse-DNS form (e.g. `com.example.app`). Underscores are not permitted.",
  examples: ['com.example.app'],
})

export type IosBundleId = Static<typeof IosBundleIdSchema>

export const IosAttestationPayloadSchema = Type.Object(
  {
    keyId: Type.String({
      description: 'The key identifier generated by DCAppAttestService.',
      examples: ['abc123def456'],
    }),
    attestation: Type.String({
      pattern: '^[A-Za-z0-9+/]+=*$',
      description: 'Base64-encoded attestation object from DCAppAttestService.attestKey().',
      examples: ['b2F1dGhEYXRhQUFDSmdhVWRpY0FBQ1VqZw=='],
    }),
    bundleId: IosBundleIdSchema,
  },
  {
    ref: 'IosAttestationPayload',
    description: 'iOS App Attest payload for verification.',
    examples: [
      {
        keyId: 'abc123def456',
        attestation: 'b2F1dGhEYXRhQUFDSmdhVWRpY0FBQ1VqZw==',
        bundleId: 'com.example.myapp',
      },
    ],
  },
)

export type IosAttestationPayload = Static<typeof IosAttestationPayloadSchema>

export const IosAttestationRegistrationRequestSchema = Type.Object(
  {
    challenge: Type.String({
      pattern: '^[A-Za-z0-9+/]+=*$',
      description: 'The challenge received from the challenge endpoint.',
      examples: ['YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY='],
    }),
    ios: IosAttestationPayloadSchema,
  },
  {
    ref: 'IosAttestationRegistrationRequest',
    description:
      'Request to register device public key for iOS App Attest attestation. This endpoint is iOS-only. Android devices use Play Integrity Standard API tokens sent directly in request headers instead.',
  },
)

export type IosAttestationRegistrationRequest = Static<
  typeof IosAttestationRegistrationRequestSchema
>

export const IosAttestationRegistrationResponseSchema = Type.Object(
  {
    keyId: Type.String({
      description:
        'The key identifier that was registered. Include this value in subsequent [Create Onramp Mobile Session](#operation/createOnrampMobileSession) requests as `ios.keyId`.',
      examples: ['abc123def456'],
    }),
    platform: Type.Literal('ios', {
      description: 'The mobile platform that was attested (iOS only).',
      examples: ['ios'],
    }),
    appId: Type.String({
      description:
        'The verified Apple application identifier in `teamID.bundleID` format. This is not a CDP project ID.',
      examples: ['ABCDE12345.com.example.myapp'],
    }),
    attestedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the attestation was performed.',
      examples: ['2026-02-03T10:30:00Z'],
    }),
  },
  {
    ref: 'IosAttestationRegistrationResponse',
    description:
      'Response confirming successful attestation verification and device key registration. The device public key is now stored for validating future assertion signatures.',
  },
)

export type IosAttestationRegistrationResponse = Static<
  typeof IosAttestationRegistrationResponseSchema
>

export const OnrampUserIdTypeSchema = Type.Literal('phone_number', {
  ref: 'OnrampUserIdType',
  description:
    'The type of user identifier:\n- `phone_number`: A phone number in E.164 format associated with an onramp user.\n',
  examples: ['phone_number'],
})

export type OnrampUserIdType = Static<typeof OnrampUserIdTypeSchema>

export const OnrampLimitTypeSchema = Type.Union(
  [Type.Literal('weekly_spending'), Type.Literal('lifetime_transactions')],
  {
    ref: 'OnrampLimitType',
    description:
      "The type of limit:\n- `weekly_spending`: Rolling 7-day spending limit. The limit applies to the sum of all completed transactions \n  within a sliding 168-hour (7-day) window. As time passes, older transactions naturally expire from the window. \n  $500 is the default limit.\n- `lifetime_transactions`: All-time transaction count limit. Tracks the total number of completed transactions \n  across the user's entire history with no time-based expiration. Once the limit is reached, no further \n  transactions are allowed. 15 is the default limit.\n",
    examples: ['weekly_spending'],
  },
)

export type OnrampLimitType = Static<typeof OnrampLimitTypeSchema>

export const OnrampUserLimitSchema = Type.Object(
  {
    limitType: OnrampLimitTypeSchema,
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the limit amounts. Only present for spending limits, not for count-based limits.',
        examples: ['USD'],
      }),
    ),
    limit: Type.String({ description: 'The maximum limit value.', examples: ['2500'] }),
    remaining: Type.String({
      description: 'The remaining amount or count available.',
      examples: ['2000'],
    }),
  },
  { ref: 'OnrampUserLimit', description: 'A single limit with remaining capacity.' },
)

export type OnrampUserLimit = Static<typeof OnrampUserLimitSchema>

export const OnrampLimitUpgradeStatusSchema = Type.Union(
  [
    Type.Literal('unrequested'),
    Type.Literal('resubmit'),
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('inactive'),
  ],
  {
    ref: 'OnrampLimitUpgradeStatus',
    description:
      'The status of verification:\n- `unrequested`: The limit upgrade has not been submitted.\n- `resubmit`: One or more identity fields must be resubmitted.\n- `pending`: The submitted identity fields are pending review.\n- `active`: The limit upgrade is active.\n- `inactive`: The limit upgrade was rejected and cannot be resubmitted.\n',
    examples: ['unrequested'],
  },
)

export type OnrampLimitUpgradeStatus = Static<typeof OnrampLimitUpgradeStatusSchema>

export const OnrampLimitUpgradeIdentityFieldKeySchema = Type.Union(
  [Type.Literal('ssnLast4'), Type.Literal('dateOfBirth')],
  {
    ref: 'OnrampLimitUpgradeIdentityFieldKey',
    description:
      'The identity field key for limit upgrades. These keys correspond to the fields\nin the limits upgrade request:\n- `ssnLast4`: Last 4 digits of the Social Security Number\n- `dateOfBirth`: Date of birth\n',
    examples: ['ssnLast4'],
  },
)

export type OnrampLimitUpgradeIdentityFieldKey = Static<
  typeof OnrampLimitUpgradeIdentityFieldKeySchema
>

export const OnrampLimitUpgradeSchema = Type.Object(
  {
    limitType: OnrampLimitTypeSchema,
    maxUpgrade: Type.String({
      description:
        'The maximum limit value possible after completing the upgrade. Risk factors may impact the actual limit value that takes effect. For `lifetime_transactions`, `2147483647` represents an unlimited number of transactions.',
      examples: ['2500'],
    }),
  },
  { ref: 'OnrampLimitUpgrade', description: 'Describes a limit value associated with an upgrade.' },
)

export type OnrampLimitUpgrade = Static<typeof OnrampLimitUpgradeSchema>

export const OnrampLimitUpgradeOptionSchema = Type.Object(
  {
    status: OnrampLimitUpgradeStatusSchema,
    fields: Type.Array(OnrampLimitUpgradeIdentityFieldKeySchema, {
      description:
        'The identity fields associated with the current status. Contains fields to submit for `unrequested` and `resubmit`, fields pending review for `pending`, and is empty for `active` and `inactive`.',
      examples: [['ssnLast4', 'dateOfBirth']],
    }),
    limitUpgrades: Type.Array(OnrampLimitUpgradeSchema, {
      description: 'The limit values associated with this upgrade.',
      examples: [
        [
          { limitType: 'weekly_spending', maxUpgrade: '2500' },
          { limitType: 'lifetime_transactions', maxUpgrade: '2147483647' },
        ],
      ],
    }),
  },
  {
    ref: 'OnrampLimitUpgradeOption',
    description: 'Describes the current status and potential limit changes for a limit upgrade.',
  },
)

export type OnrampLimitUpgradeOption = Static<typeof OnrampLimitUpgradeOptionSchema>

export const OnrampLimitUpgradeInteractionModeSchema = Type.Union(
  [Type.Literal('api'), Type.Literal('embedded')],
  {
    ref: 'OnrampLimitUpgradeInteractionMode',
    description:
      'The interaction mode for the limit upgrade request:\n- `api`: Submit identity fields directly in the API request.\n- `embedded`: Return a Coinbase-hosted URL where the user enters identity fields.\n',
    examples: ['api'],
  },
)

export type OnrampLimitUpgradeInteractionMode = Static<
  typeof OnrampLimitUpgradeInteractionModeSchema
>

export const OnrampLimitUpgradeIdentityFieldsSchema = Type.Object(
  {
    ssnLast4: Type.Optional(
      Type.String({
        description: 'Last 4 digits of the Social Security Number (no dashes or spaces).',
        examples: ['5678'],
      }),
    ),
    dateOfBirth: Type.Optional(DateOfBirthSchema),
  },
  {
    ref: 'OnrampLimitUpgradeIdentityFields',
    description:
      "Populate the properties that correspond to the `fields` array from the user's `OnrampLimitUpgradeOption`.",
    examples: [{ ssnLast4: '5678', dateOfBirth: { day: '15', month: '08', year: '1990' } }],
  },
)

export type OnrampLimitUpgradeIdentityFields = Static<typeof OnrampLimitUpgradeIdentityFieldsSchema>

export const OnrampLimitUpgradeRequestSchema = Type.Object(
  {
    userId: Type.String({
      description:
        'The user identifier value. For `phone_number` type, this must be in E.164 format.',
      examples: ['+12055555555'],
    }),
    userIdType: OnrampUserIdTypeSchema,
    interactionMode: Type.Optional(
      Type.Intersect([OnrampLimitUpgradeInteractionModeSchema], {
        default: 'api',
        description: 'The interaction mode for the limit upgrade request. Defaults to `api`.',
        examples: ['api'],
      }),
    ),
    fields: Type.Optional(OnrampLimitUpgradeIdentityFieldsSchema),
  },
  {
    ref: 'OnrampLimitUpgradeRequest',
    description: 'Request to request a limits upgrade for a user.',
    examples: [
      {
        userId: '+12055555555',
        userIdType: 'phone_number',
        fields: { ssnLast4: '5678', dateOfBirth: { day: '15', month: '08', year: '1990' } },
      },
    ],
  },
)

export type OnrampLimitUpgradeRequest = Static<typeof OnrampLimitUpgradeRequestSchema>

export const OnrampLimitUpgradeEmbeddedResponseSchema = Type.Object(
  {
    upgradeUrl: UrlSchema,
    expiresAt: Type.String({
      format: 'date-time',
      description:
        'The time at which the hosted limit upgrade URL expires. Request a new upgrade URL after this time.',
      examples: ['2026-06-21T00:05:00Z'],
    }),
  },
  {
    ref: 'OnrampLimitUpgradeEmbeddedResponse',
    description: 'A Coinbase-hosted URL for collecting limit upgrade identity fields.',
  },
)

export type OnrampLimitUpgradeEmbeddedResponse = Static<
  typeof OnrampLimitUpgradeEmbeddedResponseSchema
>

export const PaymentMethodBaseSchema = Type.Object(
  {
    paymentMethodId: PaymentMethodIdSchema,
    active: Type.Boolean({
      description: 'Whether the payment method is active and can be used in transfers.',
      examples: [true],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the payment method was created.',
      examples: ['2024-01-15T10:30:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the payment method was last updated.',
      examples: ['2024-01-15T10:30:00Z'],
    }),
  },
  {
    ref: 'PaymentMethodBase',
    description: 'Common properties shared by all payment method types.',
  },
)

export type PaymentMethodBase = Static<typeof PaymentMethodBaseSchema>

export const FedwireDetailsSchema = Type.Object(
  {
    asset: Type.String({
      description: 'The asset for this payment method. Always `usd` for Fedwire.',
      examples: ['usd'],
    }),
    bankName: Type.String({ description: 'The name of the bank.', examples: ['ALLY BANK'] }),
    accountLast4: Type.String({
      pattern: '^[0-9]{4}$',
      description: 'The last 4 digits of the bank account number.',
      examples: ['1234'],
    }),
    routingNumber: Type.String({
      pattern: '^[0-9]{9}$',
      description: 'The ABA routing number of the bank.',
      examples: ['124003116'],
    }),
  },
  {
    ref: 'FedwireDetails',
    description: 'Details specific to Fedwire (domestic USD wire) payment methods.',
    examples: [
      { asset: 'usd', bankName: 'ALLY BANK', accountLast4: '1234', routingNumber: '124003116' },
    ],
  },
)

export type FedwireDetails = Static<typeof FedwireDetailsSchema>

export const FedwirePaymentMethodSchema = Type.Intersect(
  [
    PaymentMethodBaseSchema,
    Type.Object({
      paymentRail: Type.Literal('fedwire', {
        description: 'The payment rail for this payment method.',
        examples: ['fedwire'],
      }),
      fedwire: FedwireDetailsSchema,
    }),
  ],
  {
    ref: 'FedwirePaymentMethod',
    description: 'A Fedwire (domestic USD wire) payment method linked to your entity.',
    examples: [
      {
        paymentMethodId: 'paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324',
        paymentRail: 'fedwire',
        active: true,
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
        fedwire: {
          asset: 'usd',
          bankName: 'ALLY BANK',
          accountLast4: '1234',
          routingNumber: '124003116',
        },
      },
    ],
  },
)

export type FedwirePaymentMethod = Static<typeof FedwirePaymentMethodSchema>

export const SwiftDetailsSchema = Type.Object(
  {
    asset: Type.String({
      description: 'The asset for this payment method (e.g., `eur`, `gbp`).',
      examples: ['eur'],
    }),
    bankName: Type.String({ description: 'The name of the bank.', examples: ['Deutsche Bank'] }),
    accountLast4: Type.String({
      pattern: '^[A-Z0-9]{4}$',
      description:
        'The last 4 characters of the account identifier. For IBAN-based accounts (e.g., EU), this is the last 4 characters of the IBAN. For account number-based accounts (e.g., US), this is the last 4 digits of the account number.',
      examples: ['5678'],
    }),
    ibanLast4: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9]{4}$',
        description:
          'Deprecated: use `accountLast4` instead. The last 4 characters of the account identifier.',
        examples: ['5678'],
        deprecated: true,
      }),
    ),
    bic: Type.String({
      pattern: '^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$',
      description: 'The Bank Identifier Code (BIC) / SWIFT code.',
      examples: ['DEUTDEFF'],
    }),
  },
  {
    ref: 'SwiftDetails',
    description: 'Details specific to SWIFT (international wire) payment methods.',
    examples: [
      {
        asset: 'eur',
        bankName: 'Deutsche Bank',
        accountLast4: '5678',
        ibanLast4: '5678',
        bic: 'DEUTDEFF',
      },
    ],
  },
)

export type SwiftDetails = Static<typeof SwiftDetailsSchema>

export const SwiftPaymentMethodSchema = Type.Intersect(
  [
    PaymentMethodBaseSchema,
    Type.Object({
      paymentRail: Type.Literal('swift', {
        description: 'The payment rail for this payment method.',
        examples: ['swift'],
      }),
      swift: SwiftDetailsSchema,
    }),
  ],
  {
    ref: 'SwiftPaymentMethod',
    description: 'A SWIFT (international wire) payment method linked to your entity.',
    examples: [
      {
        paymentMethodId: 'paymentMethod_def45678-1234-5678-9abc-def012345678',
        paymentRail: 'swift',
        active: true,
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
        swift: {
          asset: 'eur',
          bankName: 'Deutsche Bank',
          accountLast4: '5678',
          ibanLast4: '5678',
          bic: 'DEUTDEFF',
        },
      },
    ],
  },
)

export type SwiftPaymentMethod = Static<typeof SwiftPaymentMethodSchema>

export const SepaDetailsSchema = Type.Object(
  {
    asset: Type.String({
      description: 'The asset for this payment method. Always `eur` for SEPA.',
      examples: ['eur'],
    }),
    bankName: Type.String({ description: 'The name of the bank.', examples: ['ING Bank'] }),
    ibanLast4: Type.String({
      pattern: '^[A-Z0-9]{4}$',
      description: 'The last 4 characters of the IBAN.',
      examples: ['4300'],
    }),
    bic: Type.String({
      pattern: '^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$',
      description: 'The Bank Identifier Code (BIC) / SWIFT code.',
      examples: ['INGBNL2A'],
    }),
  },
  {
    ref: 'SepaDetails',
    description: 'Details specific to SEPA (Single Euro Payments Area) payment methods.',
    examples: [{ asset: 'eur', bankName: 'ING Bank', ibanLast4: '4300', bic: 'INGBNL2A' }],
  },
)

export type SepaDetails = Static<typeof SepaDetailsSchema>

export const SepaPaymentMethodSchema = Type.Intersect(
  [
    PaymentMethodBaseSchema,
    Type.Object({
      paymentRail: Type.Literal('sepa', {
        description: 'The payment rail for this payment method.',
        examples: ['sepa'],
      }),
      sepa: SepaDetailsSchema,
    }),
  ],
  {
    ref: 'SepaPaymentMethod',
    description: 'A SEPA (Single Euro Payments Area) payment method linked to your entity.',
    examples: [
      {
        paymentMethodId: 'paymentMethod_abc12345-6789-0abc-def0-123456789abc',
        paymentRail: 'sepa',
        active: true,
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
        sepa: { asset: 'eur', bankName: 'ING Bank', ibanLast4: '4300', bic: 'INGBNL2A' },
      },
    ],
  },
)

export type SepaPaymentMethod = Static<typeof SepaPaymentMethodSchema>

export const PaymentMethodsPaymentMethodSchema = Type.Union(
  [
    Type.Intersect([
      FedwirePaymentMethodSchema,
      Type.Object({ paymentRail: Type.Literal('fedwire') }),
    ]),
    Type.Intersect([SwiftPaymentMethodSchema, Type.Object({ paymentRail: Type.Literal('swift') })]),
    Type.Intersect([SepaPaymentMethodSchema, Type.Object({ paymentRail: Type.Literal('sepa') })]),
  ],
  {
    ref: 'payment-methods_PaymentMethod',
    description:
      'A payment method linked to your entity. Payment methods represent external financial instruments that can be used as a target for transfers.\n\nThe `paymentRail` field indicates which type-specific details object is present. Type-specific fields are nested under a key matching the rail name (e.g., `fedwire`, `swift`).',
  },
)

export type PaymentMethodsPaymentMethod = Static<typeof PaymentMethodsPaymentMethodSchema>

export const OnchainActivityEventParametersSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'OnchainActivityEventParameters',
  description:
    'Decoded event parameters from the contract event. Keys correspond to the named arguments in the event signature (e.g., `from`, `to`, `value` for an ERC-20 `Transfer`). Values are returned as strings to preserve precision for large integers and to avoid loss for address types. The exact set of keys depends on the contract event.',
  examples: [
    {
      from: '0xF33a96b5932D9E9B9A0eDA447AbD8C9d48d2e0c8',
      to: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
      value: '474891138228179365',
    },
  ],
})

export type OnchainActivityEventParameters = Static<typeof OnchainActivityEventParametersSchema>

export const OnchainActivityDetectedEventSchema = Type.Object(
  {
    block_number: Type.Integer({
      description: 'The block number containing the transaction that emitted the event.',
      examples: [46218191],
    }),
    contract_address: Type.String({
      description: 'The contract address that emitted the event.',
      examples: ['0x940181a94A35A4569E4529A3CDfB74e38FD98631'],
    }),
    event_name: Type.String({
      description: 'The name of the decoded contract event.',
      examples: ['Transfer'],
    }),
    event_signature: Type.String({
      description:
        'The canonical event signature used to decode the log, including parameter types (e.g., `Transfer(address,address,uint256)`).',
      examples: ['Transfer(address,address,uint256)'],
    }),
    log_index: Type.Integer({
      description: 'The zero-based index of the log within the transaction.',
      examples: [29],
    }),
    network: Type.String({
      description: 'The blockchain network where the activity was detected.',
      examples: ['base-mainnet'],
    }),
    parameters: OnchainActivityEventParametersSchema,
    timestamp: Type.String({
      format: 'date-time',
      description: 'The block timestamp of the transaction (ISO 8601 format).',
      examples: ['2026-05-19T21:22:10Z'],
    }),
    transaction_from: Type.String({
      description: 'The address that initiated the transaction (the transaction sender).',
      examples: ['0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD'],
    }),
    transaction_hash: Type.String({
      description: 'The hash of the transaction that emitted the event.',
      examples: ['0xa58e4471bcce875b1ea49cc0864a620d3a484b9b7c1b0b4fd18ce83f5b30e5e0'],
    }),
    transaction_to: Type.String({
      description: 'The address the transaction was sent to (typically a contract address).',
      examples: ['0x61040E143A77F165Ba44543AF4A079F2C809D14b'],
    }),
  },
  {
    ref: 'OnchainActivityDetectedEvent',
    description:
      'The payload delivered when onchain activity matching your subscription filters is detected. Each event corresponds to a single decoded contract log emitted onchain. The set of keys in `parameters` varies by the contract event being decoded (e.g., `Transfer(address,address,uint256)`).',
    examples: [
      {
        block_number: 46218191,
        contract_address: '0x940181a94A35A4569E4529A3CDfB74e38FD98631',
        event_name: 'Transfer',
        event_signature: 'Transfer(address,address,uint256)',
        log_index: 29,
        network: 'base-mainnet',
        parameters: {
          from: '0xF33a96b5932D9E9B9A0eDA447AbD8C9d48d2e0c8',
          to: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
          value: '474891138228179365',
        },
        timestamp: '2026-05-19T21:22:10Z',
        transaction_from: '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD',
        transaction_hash: '0xa58e4471bcce875b1ea49cc0864a620d3a484b9b7c1b0b4fd18ce83f5b30e5e0',
        transaction_to: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
      },
    ],
  },
)

export type OnchainActivityDetectedEvent = Static<typeof OnchainActivityDetectedEventSchema>

export const OnchainActivityEventDataSchema = Type.Object(
  {
    network: Type.String({
      description: 'The blockchain network where the activity was detected.',
      examples: ['base-mainnet'],
    }),
    blockNumber: Type.Optional(
      Type.String({
        description: 'The block number containing the transaction.',
        examples: ['12345678'],
      }),
    ),
    blockTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the block.',
        examples: ['2025-06-01T11:59:55Z'],
      }),
    ),
    transactionHash: Type.String({
      description: 'The transaction hash of the detected activity.',
      examples: ['0xabc123def456789012345678901234567890abcdef1234567890abcdef123456'],
    }),
    logIndex: Type.Optional(
      Type.String({ description: 'The log index within the transaction.', examples: ['0'] }),
    ),
    contractAddress: Type.Optional(
      Type.String({
        description: 'The contract address that emitted the event.',
        examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
      }),
    ),
    eventName: Type.Optional(
      Type.String({
        description: 'The name of the decoded contract event.',
        examples: ['Transfer'],
      }),
    ),
  },
  {
    ref: 'OnchainActivityEventData',
    description:
      'Decoded blockchain event data for the wallet activity webhook. The exact fields depend on the type of onchain activity detected. Common fields include network, block info, and transaction hash. Additional fields are event-specific (e.g., `from`, `to`, `value` for transfers).',
    examples: [
      {
        network: 'base-mainnet',
        blockNumber: '12345678',
        blockTimestamp: '2025-06-01T11:59:55Z',
        transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
        logIndex: '0',
        contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        eventName: 'Transfer',
      },
    ],
  },
)

export type OnchainActivityEventData = Static<typeof OnchainActivityEventDataSchema>

export const WalletActivityEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'When this event occurred (ISO 8601 format).',
      examples: ['2025-06-01T12:00:00Z'],
    }),
    data: OnchainActivityEventDataSchema,
  },
  {
    ref: 'WalletActivityEventBase',
    description: 'Common fields included in every wallet activity webhook event payload.',
  },
)

export type WalletActivityEventBase = Static<typeof WalletActivityEventBaseSchema>

export const WalletActivityDetectedEventSchema = Type.Intersect(
  [
    WalletActivityEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('wallet.activity.detected', {
        description: 'The type of webhook event.',
        examples: ['wallet.activity.detected'],
      }),
    }),
  ],
  { ref: 'WalletActivityDetectedEvent' },
)

export type WalletActivityDetectedEvent = Static<typeof WalletActivityDetectedEventSchema>

export const WalletActivityMultiEventSchema = Type.Intersect(
  [
    WalletActivityEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('wallet.activity.multi', {
        description: 'The type of webhook event.',
        examples: ['wallet.activity.multi'],
      }),
    }),
  ],
  { ref: 'WalletActivityMultiEvent' },
)

export type WalletActivityMultiEvent = Static<typeof WalletActivityMultiEventSchema>

export const WalletEvmTransactionCreatedPayloadSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was created (ISO 8601 format).',
      examples: ['2025-06-01T10:00:00Z'],
    }),
  },
  {
    ref: 'WalletEvmTransactionCreatedPayload',
    description:
      'Payload for `wallet.transaction.created` on EVM networks. Includes the originating `address`.',
  },
)

export type WalletEvmTransactionCreatedPayload = Static<
  typeof WalletEvmTransactionCreatedPayloadSchema
>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WalletApiKeyEventPayloadSchema = Type.Object(
  {},
  {
    ref: 'WalletApiKeyEventPayload',
    description:
      'Payload for API Key Wallet events. These events carry no end-user payload fields, so neither `user_id` nor `delegation_id` is present.',
  },
)

export type WalletApiKeyEventPayload = Static<typeof WalletApiKeyEventPayloadSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WalletSolanaTransactionCreatedPayloadSchema = Type.Object(
  {
    network: NetworkSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was created (ISO 8601 format).',
      examples: ['2025-06-01T10:00:00Z'],
    }),
  },
  {
    ref: 'WalletSolanaTransactionCreatedPayload',
    description:
      'Payload for `wallet.transaction.created` on Solana. Solana transaction events do not include an `address`.',
  },
)

export type WalletSolanaTransactionCreatedPayload = Static<
  typeof WalletSolanaTransactionCreatedPayloadSchema
>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WalletUserEventPayloadSchema = Type.Object(
  {
    user_id: Type.String({
      description: 'The user ID that owns the User Wallet.',
      examples: ['user_12345'],
    }),
  },
  {
    ref: 'WalletUserEventPayload',
    description:
      'Payload for User Wallet events. The wallet is owned by an end user, identified by `user_id`. User Wallet actions do not include `delegation_id`.',
  },
)

export type WalletUserEventPayload = Static<typeof WalletUserEventPayloadSchema>

export const WalletDelegatedEventPayloadSchema = Type.Object(
  {
    user_id: Type.String({
      description: 'The user ID that owns the User Wallet.',
      examples: ['user_12345'],
    }),
    delegation_id: Type.String({
      description: 'The delegation grant ID used to authorize the action.',
      examples: ['delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
  },
  {
    ref: 'WalletDelegatedEventPayload',
    description:
      'Payload for delegated User Wallet events, where a User Wallet action was authorized via a delegation grant. Includes `user_id` and the `delegation_id` of the active grant.',
  },
)

export type WalletDelegatedEventPayload = Static<typeof WalletDelegatedEventPayloadSchema>

export const WalletTransactionCreatedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmTransactionCreatedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionCreatedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionCreatedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionCreatedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionCreatedPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([
      WalletSolanaTransactionCreatedPayloadSchema,
      WalletDelegatedEventPayloadSchema,
    ]),
  ],
  {
    ref: 'WalletTransactionCreatedEvent',
    description:
      'Delivered when a transaction is created. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletTransactionCreatedEvent = Static<typeof WalletTransactionCreatedEventSchema>

export const WalletEvmSigningPayloadSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    signed_at: Type.String({
      format: 'date-time',
      description: 'When the signing occurred (ISO 8601 format).',
      examples: ['2025-06-01T10:01:00Z'],
    }),
  },
  {
    ref: 'WalletEvmSigningPayload',
    description:
      'Payload for EVM wallet signing events. Carries the EVM signing `address` and timestamp; no network or transaction identifier.',
  },
)

export type WalletEvmSigningPayload = Static<typeof WalletEvmSigningPayloadSchema>

export const WalletSolanaSigningPayloadSchema = Type.Object(
  {
    address: BlockchainAddressSchema,
    signed_at: Type.String({
      format: 'date-time',
      description: 'When the signing occurred (ISO 8601 format).',
      examples: ['2025-06-01T10:01:00Z'],
    }),
  },
  {
    ref: 'WalletSolanaSigningPayload',
    description:
      'Payload for Solana wallet signing events. Carries the Solana signing `address` and timestamp; no network or transaction identifier.',
  },
)

export type WalletSolanaSigningPayload = Static<typeof WalletSolanaSigningPayloadSchema>

export const WalletTransactionSignedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletTransactionSignedEvent',
    description:
      'Delivered when a transaction is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletTransactionSignedEvent = Static<typeof WalletTransactionSignedEventSchema>

export const WalletEvmTransactionBroadcastPayloadSchema = Type.Object(
  {
    transaction_hash: Type.String({
      description: 'The onchain transaction hash.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    broadcast_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was broadcast (ISO 8601 format).',
      examples: ['2025-06-01T10:02:00Z'],
    }),
  },
  {
    ref: 'WalletEvmTransactionBroadcastPayload',
    description:
      'Payload for `wallet.transaction.broadcast` on EVM networks. Includes `transaction_hash` and `address`.',
  },
)

export type WalletEvmTransactionBroadcastPayload = Static<
  typeof WalletEvmTransactionBroadcastPayloadSchema
>

export const WalletSolanaTransactionBroadcastPayloadSchema = Type.Object(
  {
    transaction_signature: Type.String({
      description: 'The Solana transaction signature.',
      examples: [
        '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
      ],
    }),
    network: NetworkSchema,
    broadcast_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was broadcast (ISO 8601 format).',
      examples: ['2025-06-01T10:02:00Z'],
    }),
  },
  {
    ref: 'WalletSolanaTransactionBroadcastPayload',
    description:
      'Payload for `wallet.transaction.broadcast` on Solana. Includes `transaction_signature` and omits `address`.',
  },
)

export type WalletSolanaTransactionBroadcastPayload = Static<
  typeof WalletSolanaTransactionBroadcastPayloadSchema
>

export const WalletTransactionBroadcastEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmTransactionBroadcastPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionBroadcastPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionBroadcastPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionBroadcastPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionBroadcastPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([
      WalletSolanaTransactionBroadcastPayloadSchema,
      WalletDelegatedEventPayloadSchema,
    ]),
  ],
  {
    ref: 'WalletTransactionBroadcastEvent',
    description:
      'Delivered when a transaction is broadcast to the network. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletTransactionBroadcastEvent = Static<typeof WalletTransactionBroadcastEventSchema>

export const WalletTransactionReplacedPayloadSchema = Type.Object(
  {
    transaction_hash: Type.String({
      description: 'The onchain transaction hash of the replaced transaction.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    replaced_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was replaced (ISO 8601 format).',
      examples: ['2025-06-01T10:03:00Z'],
    }),
  },
  {
    ref: 'WalletTransactionReplacedPayload',
    description:
      'Payload for `wallet.transaction.replaced`. EVM-only; Solana transactions are not replaceable.',
  },
)

export type WalletTransactionReplacedPayload = Static<typeof WalletTransactionReplacedPayloadSchema>

export const WalletTransactionReplacedEventSchema = Type.Union(
  [
    Type.Intersect([WalletTransactionReplacedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletTransactionReplacedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletTransactionReplacedPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletTransactionReplacedEvent',
    description:
      'Delivered when a pending transaction is replaced (e.g. a fee bump). EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  },
)

export type WalletTransactionReplacedEvent = Static<typeof WalletTransactionReplacedEventSchema>

export const WalletTransactionPendingPayloadSchema = Type.Object(
  {
    transaction_hash: Type.String({
      description: 'The onchain transaction hash.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    pending_since: Type.String({
      format: 'date-time',
      description: 'When the transaction entered the pending state (ISO 8601 format).',
      examples: ['2025-06-01T10:04:00Z'],
    }),
    max_fee_per_gas: Type.String({
      description: 'EIP-1559 max fee per gas in wei.',
      examples: ['30000000000'],
    }),
    max_priority_fee_per_gas: Type.String({
      description: 'EIP-1559 max priority fee per gas in wei.',
      examples: ['1500000000'],
    }),
  },
  {
    ref: 'WalletTransactionPendingPayload',
    description:
      'Payload for `wallet.transaction.pending`. EVM-only. EIP-1559 fee fields are included.',
  },
)

export type WalletTransactionPendingPayload = Static<typeof WalletTransactionPendingPayloadSchema>

export const WalletTransactionPendingEventSchema = Type.Union(
  [
    Type.Intersect([WalletTransactionPendingPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletTransactionPendingPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletTransactionPendingPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletTransactionPendingEvent',
    description:
      'Delivered when a transaction enters the pending state. EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  },
)

export type WalletTransactionPendingEvent = Static<typeof WalletTransactionPendingEventSchema>

export const WalletEvmTransactionConfirmedPayloadSchema = Type.Object(
  {
    transaction_hash: Type.String({
      description: 'The onchain transaction hash.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    confirmed_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was confirmed (ISO 8601 format).',
      examples: ['2025-06-01T10:05:00Z'],
    }),
  },
  {
    ref: 'WalletEvmTransactionConfirmedPayload',
    description:
      'Payload for `wallet.transaction.confirmed` on EVM networks. Includes `transaction_hash` and `address`.',
  },
)

export type WalletEvmTransactionConfirmedPayload = Static<
  typeof WalletEvmTransactionConfirmedPayloadSchema
>

export const WalletSolanaTransactionConfirmedPayloadSchema = Type.Object(
  {
    transaction_signature: Type.String({
      description: 'The Solana transaction signature.',
      examples: [
        '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
      ],
    }),
    network: NetworkSchema,
    confirmed_at: Type.String({
      format: 'date-time',
      description: 'When the transaction was confirmed (ISO 8601 format).',
      examples: ['2025-06-01T10:05:00Z'],
    }),
  },
  {
    ref: 'WalletSolanaTransactionConfirmedPayload',
    description:
      'Payload for `wallet.transaction.confirmed` on Solana. Includes `transaction_signature` and omits `address`.',
  },
)

export type WalletSolanaTransactionConfirmedPayload = Static<
  typeof WalletSolanaTransactionConfirmedPayloadSchema
>

export const WalletTransactionConfirmedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmTransactionConfirmedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionConfirmedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionConfirmedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionConfirmedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionConfirmedPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([
      WalletSolanaTransactionConfirmedPayloadSchema,
      WalletDelegatedEventPayloadSchema,
    ]),
  ],
  {
    ref: 'WalletTransactionConfirmedEvent',
    description:
      'Delivered when a transaction is confirmed onchain. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletTransactionConfirmedEvent = Static<typeof WalletTransactionConfirmedEventSchema>

export const WalletEvmTransactionFailedPayloadSchema = Type.Object(
  {
    transaction_hash: Type.String({
      description: 'The onchain transaction hash.',
      examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    failed_at: Type.String({
      format: 'date-time',
      description: 'When the transaction failed (ISO 8601 format).',
      examples: ['2025-06-01T10:06:00Z'],
    }),
  },
  {
    ref: 'WalletEvmTransactionFailedPayload',
    description:
      'Payload for `wallet.transaction.failed` on EVM networks. Includes `transaction_hash` and `address`.',
  },
)

export type WalletEvmTransactionFailedPayload = Static<
  typeof WalletEvmTransactionFailedPayloadSchema
>

export const WalletSolanaTransactionFailedPayloadSchema = Type.Object(
  {
    transaction_signature: Type.String({
      description: 'The Solana transaction signature.',
      examples: [
        '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
      ],
    }),
    network: NetworkSchema,
    failed_at: Type.String({
      format: 'date-time',
      description: 'When the transaction failed (ISO 8601 format).',
      examples: ['2025-06-01T10:06:00Z'],
    }),
  },
  {
    ref: 'WalletSolanaTransactionFailedPayload',
    description:
      'Payload for `wallet.transaction.failed` on Solana. Includes `transaction_signature` and omits `address`.',
  },
)

export type WalletSolanaTransactionFailedPayload = Static<
  typeof WalletSolanaTransactionFailedPayloadSchema
>

export const WalletTransactionFailedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmTransactionFailedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionFailedPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionFailedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionFailedPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmTransactionFailedPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([WalletSolanaTransactionFailedPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletTransactionFailedEvent',
    description:
      'Delivered when a transaction fails. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletTransactionFailedEvent = Static<typeof WalletTransactionFailedEventSchema>

export const WalletDelegationCreatedEventSchema = Type.Object(
  {
    delegation_id: Type.String({
      description: 'The unique identifier for the delegation grant.',
      examples: ['delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
    user_id: Type.String({
      description: 'The user ID that owns the delegation.',
      examples: ['user_12345'],
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'When the delegation expires (ISO 8601 format).',
      examples: ['2025-07-01T10:00:00Z'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the delegation was created (ISO 8601 format).',
      examples: ['2025-06-01T10:00:00Z'],
    }),
  },
  {
    ref: 'WalletDelegationCreatedEvent',
    description: 'Delivered when a delegation grant is created for a User Wallet.',
    examples: [
      {
        delegation_id: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        user_id: 'user_12345',
        expires_at: '2025-07-01T10:00:00Z',
        created_at: '2025-06-01T10:00:00Z',
      },
    ],
  },
)

export type WalletDelegationCreatedEvent = Static<typeof WalletDelegationCreatedEventSchema>

export const WalletDelegationRevokedEventSchema = Type.Object(
  {
    delegation_id: Type.String({
      description: 'The unique identifier for the delegation grant.',
      examples: ['delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
    user_id: Type.String({
      description: 'The user ID that owns the delegation.',
      examples: ['user_12345'],
    }),
    revoked_at: Type.String({
      format: 'date-time',
      description: 'When the delegation was revoked (ISO 8601 format).',
      examples: ['2025-06-01T11:00:00Z'],
    }),
  },
  {
    ref: 'WalletDelegationRevokedEvent',
    description: 'Delivered when a delegation grant is revoked.',
    examples: [
      {
        delegation_id: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        user_id: 'user_12345',
        revoked_at: '2025-06-01T11:00:00Z',
      },
    ],
  },
)

export type WalletDelegationRevokedEvent = Static<typeof WalletDelegationRevokedEventSchema>

export const WalletTypedDataSignedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletTypedDataSignedEvent',
    description:
      'Delivered when EIP-712 typed data is signed. EVM-only. Uses the EVM signing payload. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  },
)

export type WalletTypedDataSignedEvent = Static<typeof WalletTypedDataSignedEventSchema>

export const WalletMessageSignedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletMessageSignedEvent',
    description:
      'Delivered when a message is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletMessageSignedEvent = Static<typeof WalletMessageSignedEventSchema>

export const WalletHashSignedEventSchema = Type.Union(
  [
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema]),
    Type.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
    Type.Intersect([WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema]),
  ],
  {
    ref: 'WalletHashSignedEvent',
    description:
      'Delivered when a raw hash is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export type WalletHashSignedEvent = Static<typeof WalletHashSignedEventSchema>

export const PaymentsTransfersEventBaseSchema = Type.Object(
  {
    eventID: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    eventType: Type.String({
      description: 'The type of webhook event.',
      examples: ['payments.transfers.completed'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
      examples: ['2026-01-01T00:05:00Z'],
    }),
    data: TransferSchema,
  },
  {
    ref: 'PaymentsTransfersEventBase',
    description:
      'Common envelope fields included in every payments transfers webhook event payload.',
  },
)

export type PaymentsTransfersEventBase = Static<typeof PaymentsTransfersEventBaseSchema>

export const PaymentsTransfersQuotedEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.quoted', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.quoted'],
      }),
    }),
  ],
  { ref: 'PaymentsTransfersQuotedEvent' },
)

export type PaymentsTransfersQuotedEvent = Static<typeof PaymentsTransfersQuotedEventSchema>

export const PaymentsTransfersProcessingEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.processing', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.processing'],
      }),
    }),
  ],
  { ref: 'PaymentsTransfersProcessingEvent' },
)

export type PaymentsTransfersProcessingEvent = Static<typeof PaymentsTransfersProcessingEventSchema>

export const PaymentsTransfersCompletedEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.completed', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.completed'],
      }),
    }),
  ],
  { ref: 'PaymentsTransfersCompletedEvent' },
)

export type PaymentsTransfersCompletedEvent = Static<typeof PaymentsTransfersCompletedEventSchema>

export const PaymentsTransfersFailedEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.failed', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.failed'],
      }),
    }),
  ],
  {
    ref: 'PaymentsTransfersFailedEvent',
    examples: [
      {
        eventID: '123e4567-e89b-12d3-a456-426614174000',
        eventType: 'payments.transfers.failed',
        timestamp: '2026-01-01T00:05:00Z',
        data: {
          transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
          status: 'failed',
          source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
          target: {
            address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
            network: 'base',
            asset: 'usdc',
          },
          sourceAmount: '103.50',
          sourceAsset: 'usd',
          targetAmount: '100.00',
          targetAsset: 'usdc',
          failureReason: 'Insufficient balance to complete this transfer.',
          createdAt: '2026-01-01T00:00:00Z',
          updatedAt: '2026-01-01T00:05:00Z',
        },
      },
    ],
  },
)

export type PaymentsTransfersFailedEvent = Static<typeof PaymentsTransfersFailedEventSchema>

export const PaymentsTransfersExpiredEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.expired', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.expired'],
      }),
    }),
  ],
  { ref: 'PaymentsTransfersExpiredEvent' },
)

export type PaymentsTransfersExpiredEvent = Static<typeof PaymentsTransfersExpiredEventSchema>

export const PaymentsTransfersTravelRuleIncompleteEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.travel_rule_incomplete', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.travel_rule_incomplete'],
      }),
    }),
  ],
  { ref: 'PaymentsTransfersTravelRuleIncompleteEvent' },
)

export type PaymentsTransfersTravelRuleIncompleteEvent = Static<
  typeof PaymentsTransfersTravelRuleIncompleteEventSchema
>

export const PaymentsTransfersTravelRuleCompletedEventSchema = Type.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.transfers.travel_rule_completed', {
        description: 'The type of webhook event.',
        examples: ['payments.transfers.travel_rule_completed'],
      }),
    }),
  ],
  { ref: 'PaymentsTransfersTravelRuleCompletedEvent' },
)

export type PaymentsTransfersTravelRuleCompletedEvent = Static<
  typeof PaymentsTransfersTravelRuleCompletedEventSchema
>

export const PaymentsDepositDestinationsEventDataSchema = Type.Object(
  { depositDestinationId: DepositDestinationIdSchema },
  {
    ref: 'PaymentsDepositDestinationsEventData',
    additionalProperties: false,
    description:
      'The ID of the deposit destination associated with this event. Use the ID to retrieve the full destination details.',
    examples: [{ depositDestinationId: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' }],
  },
)

export type PaymentsDepositDestinationsEventData = Static<
  typeof PaymentsDepositDestinationsEventDataSchema
>

export const PaymentsDepositDestinationsEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
      examples: ['123e4567-e89b-42d3-a456-426614174000'],
    }),
    eventType: Type.String({
      description: 'The type of webhook event.',
      examples: ['payments.deposit_destinations.initiated'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The UTC ISO 8601 timestamp at which the underlying lifecycle transition occurred, not the time at which this webhook was delivered.',
      examples: ['2026-01-01T00:05:00Z'],
    }),
    data: PaymentsDepositDestinationsEventDataSchema,
  },
  {
    ref: 'PaymentsDepositDestinationsEventBase',
    description:
      'Common envelope fields included in every payments deposit destinations webhook event payload.',
  },
)

export type PaymentsDepositDestinationsEventBase = Static<
  typeof PaymentsDepositDestinationsEventBaseSchema
>

export const PaymentsDepositDestinationsInitiatedEventSchema = Type.Intersect(
  [
    PaymentsDepositDestinationsEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.deposit_destinations.initiated', {
        description: 'The type of webhook event.',
        examples: ['payments.deposit_destinations.initiated'],
      }),
    }),
  ],
  { ref: 'PaymentsDepositDestinationsInitiatedEvent' },
)

export type PaymentsDepositDestinationsInitiatedEvent = Static<
  typeof PaymentsDepositDestinationsInitiatedEventSchema
>

export const PaymentsDepositDestinationsActivatedEventSchema = Type.Intersect(
  [
    PaymentsDepositDestinationsEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.deposit_destinations.activated', {
        description: 'The type of webhook event.',
        examples: ['payments.deposit_destinations.activated'],
      }),
    }),
  ],
  { ref: 'PaymentsDepositDestinationsActivatedEvent' },
)

export type PaymentsDepositDestinationsActivatedEvent = Static<
  typeof PaymentsDepositDestinationsActivatedEventSchema
>

export const PaymentsDepositDestinationsDeactivatedEventSchema = Type.Intersect(
  [
    PaymentsDepositDestinationsEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('payments.deposit_destinations.deactivated', {
        description: 'The type of webhook event.',
        examples: ['payments.deposit_destinations.deactivated'],
      }),
    }),
  ],
  { ref: 'PaymentsDepositDestinationsDeactivatedEvent' },
)

export type PaymentsDepositDestinationsDeactivatedEvent = Static<
  typeof PaymentsDepositDestinationsDeactivatedEventSchema
>

export const MoneyAmountSchema = Type.Object(
  {
    currency: Type.String({
      description: 'Currency code (e.g., "USD", "USDC", "ETH").',
      examples: ['USD'],
    }),
    value: Type.String({ description: 'The amount as a string.', examples: ['100.00'] }),
  },
  {
    ref: 'MoneyAmount',
    description: 'A monetary amount with currency.',
    examples: [{ currency: 'USD', value: '5.00' }],
  },
)

export type MoneyAmount = Static<typeof MoneyAmountSchema>

export const OnrampTransactionPayloadSchema = Type.Object(
  {
    eventType: Type.String({
      description: 'The webhook event type.',
      examples: ['onramp.transaction.updated'],
    }),
    transactionId: Type.String({
      description: 'Unique transaction identifier.',
      examples: ['1f087a54-ff1f-62e8-9f85-aa77ac0499a5'],
    }),
    status: Type.Union(
      [
        Type.Literal('ONRAMP_TRANSACTION_STATUS_UNSPECIFIED'),
        Type.Literal('ONRAMP_TRANSACTION_STATUS_CREATED'),
        Type.Literal('ONRAMP_TRANSACTION_STATUS_IN_PROGRESS'),
        Type.Literal('ONRAMP_TRANSACTION_STATUS_SUCCESS'),
        Type.Literal('ONRAMP_TRANSACTION_STATUS_FAILED'),
        Type.Literal('ONRAMP_TRANSACTION_STATUS_AWAITING_AUTH'),
        Type.Literal('ONRAMP_TRANSACTION_STATUS_AWAITING_PAYMENT'),
      ],
      {
        description: 'Current status of the transaction.',
        examples: ['ONRAMP_TRANSACTION_STATUS_IN_PROGRESS'],
      },
    ),
    purchaseCurrency: Type.Optional(
      Type.String({
        description: 'The crypto currency purchased (e.g., "USDC", "ETH").',
        examples: ['USDC'],
      }),
    ),
    purchaseNetwork: Type.Optional(
      Type.String({
        description: 'The blockchain network for the purchase (e.g., "ethereum", "base").',
        examples: ['ethereum'],
      }),
    ),
    purchaseAmount: Type.Optional(MoneyAmountSchema),
    paymentTotal: Type.Optional(MoneyAmountSchema),
    paymentTotalUsd: Type.Optional(MoneyAmountSchema),
    paymentSubtotal: Type.Optional(MoneyAmountSchema),
    coinbaseFee: Type.Optional(MoneyAmountSchema),
    networkFee: Type.Optional(MoneyAmountSchema),
    exchangeRate: Type.Optional(MoneyAmountSchema),
    txHash: Type.Optional(
      Type.String({
        description: 'The onchain transaction hash of the send (0x-prefixed for EVM).',
        examples: ['0x'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the transaction was created.',
        examples: ['2025-09-02T02:34:13Z'],
      }),
    ),
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the transaction completed (uses send_started_at for early success).',
        examples: ['0001-01-01T00:00:00Z'],
      }),
    ),
    country: Type.Optional(
      Type.String({ description: "The user's country code.", examples: ['US'] }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'Hashed user identifier (entity hash for guest, user ID for authed).',
        examples: ['4132b63ee21128686458155b28570289'],
      }),
    ),
    paymentMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('CARD'),
          Type.Literal('ACH_BANK_ACCOUNT'),
          Type.Literal('APPLE_PAY'),
          Type.Literal('FIAT_WALLET'),
          Type.Literal('CRYPTO_ACCOUNT'),
          Type.Literal('GUEST_CHECKOUT_CARD'),
          Type.Literal('PAYPAL'),
          Type.Literal('RTP'),
          Type.Literal('GUEST_CHECKOUT_APPLE_PAY'),
          Type.Literal('GUEST_CHECKOUT_GOOGLE_PAY'),
        ],
        { description: 'The payment method used.', examples: ['CARD'] },
      ),
    ),
    walletAddress: Type.Optional(
      Type.String({
        description: 'The destination wallet address.',
        examples: ['0xe0512E358C347cc2b1A42d057065CE642068b7Ba'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONRAMP_TRANSACTION_TYPE_UNSPECIFIED'),
          Type.Literal('ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND'),
          Type.Literal('ONRAMP_TRANSACTION_TYPE_SEND'),
        ],
        {
          description: 'The type of onramp transaction.',
          examples: ['ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND'],
        },
      ),
    ),
    userType: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_TYPE_UNSPECIFIED'),
          Type.Literal('USER_TYPE_AUTHED'),
          Type.Literal('USER_TYPE_GUEST'),
        ],
        { description: 'Whether the user is authed or guest.', examples: ['USER_TYPE_GUEST'] },
      ),
    ),
    partnerUserRef: Type.Optional(
      Type.String({
        description: 'The partnerUserId provided when initializing the onramp session.',
        examples: ['example_user_ref'],
      }),
    ),
    contractAddress: Type.Optional(
      Type.String({
        description: 'The token contract address (populated when asset metadata is available).',
        examples: [''],
      }),
    ),
    failureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('FAILURE_REASON_BUY_FAILED'),
          Type.Literal('FAILURE_REASON_SEND_FAILED'),
        ],
        {
          description: 'The reason for failure (if applicable).',
          examples: ['FAILURE_REASON_UNSPECIFIED'],
        },
      ),
    ),
    endPartnerName: Type.Optional(
      Type.String({ description: 'The name of the developer app.', examples: [''] }),
    ),
    errorCode: Type.Optional(
      Type.String({
        description: 'Error code for the transaction failure (if applicable).',
        examples: ['ERROR_CODE_UNSPECIFIED'],
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description:
          'The Onramp-issued identifier of the end partner this transaction was scoped to via the X-Onramp-Partner-Id header on the session that initiated it. Only present for transactions created by an aggregator on behalf of a registered end partner.',
        examples: ['1f1c19e8-d0e9-6443-b706-92a4d033d043'],
      }),
    ),
  },
  {
    ref: 'OnrampTransactionPayload',
    description:
      'Webhook payload for standard onramp transactions (guest checkout and authed flow). Serialized from the OnrampTransaction proto via protojson with eventType appended.',
  },
)

export type OnrampTransactionPayload = Static<typeof OnrampTransactionPayloadSchema>

export const OrderFeeSchema = Type.Object(
  {
    feeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEE_TYPE_UNSPECIFIED'),
          Type.Literal('FEE_TYPE_NETWORK'),
          Type.Literal('FEE_TYPE_EXCHANGE'),
        ],
        { description: 'The type of fee.', examples: ['FEE_TYPE_NETWORK'] },
      ),
    ),
    feeAmount: Type.Optional(
      Type.String({ description: 'The amount of the fee.', examples: ['0.5'] }),
    ),
    feeCurrency: Type.Optional(
      Type.String({ description: 'The currency of the fee.', examples: ['USD'] }),
    ),
  },
  { ref: 'OrderFee', description: 'A fee associated with a Headless Onramp API order.' },
)

export type OrderFee = Static<typeof OrderFeeSchema>

export const OnrampOrderPayloadSchema = Type.Object(
  {
    eventType: Type.String({
      description: 'The webhook event type.',
      examples: ['onramp.transaction.success'],
    }),
    orderId: Type.String({
      format: 'uuid',
      description: 'Unique order identifier.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    paymentTotal: Type.Optional(
      Type.String({ description: 'The total fiat amount paid.', examples: ['100.75'] }),
    ),
    paymentSubtotal: Type.Optional(
      Type.String({
        description: 'The fiat amount converted to crypto (excluding fees).',
        examples: ['100'],
      }),
    ),
    paymentCurrency: Type.Optional(
      Type.String({ description: 'The fiat currency used for payment.', examples: ['USD'] }),
    ),
    paymentMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('CARD'),
          Type.Literal('ACH_BANK_ACCOUNT'),
          Type.Literal('APPLE_PAY'),
          Type.Literal('FIAT_WALLET'),
          Type.Literal('CRYPTO_ACCOUNT'),
          Type.Literal('GUEST_CHECKOUT_CARD'),
          Type.Literal('PAYPAL'),
          Type.Literal('RTP'),
          Type.Literal('GUEST_CHECKOUT_APPLE_PAY'),
          Type.Literal('GUEST_CHECKOUT_GOOGLE_PAY'),
        ],
        { description: 'The payment method used.', examples: ['GUEST_CHECKOUT_APPLE_PAY'] },
      ),
    ),
    purchaseAmount: Type.Optional(
      Type.String({ description: 'The amount of crypto purchased.', examples: ['100.000000'] }),
    ),
    purchaseCurrency: Type.Optional(
      Type.String({ description: 'The crypto currency purchased.', examples: ['USDC'] }),
    ),
    fees: Type.Optional(
      Type.Array(OrderFeeSchema, {
        description: 'Breakdown of fees for the order.',
        examples: [
          [
            { feeType: 'FEE_TYPE_NETWORK', feeAmount: '0.5', feeCurrency: 'USD' },
            { feeType: 'FEE_TYPE_EXCHANGE', feeAmount: '0.25', feeCurrency: 'USD' },
          ],
        ],
      }),
    ),
    exchangeRate: Type.Optional(
      Type.String({ description: 'The exchange rate used for conversion.', examples: ['1'] }),
    ),
    destinationAddress: Type.Optional(
      Type.String({
        description: 'The destination wallet address.',
        examples: ['0x1234567890abcdef1234567890abcdef12345678'],
      }),
    ),
    destinationNetwork: Type.Optional(
      Type.String({ description: 'The blockchain network for delivery.', examples: ['base'] }),
    ),
    status: Type.Union(
      [
        Type.Literal('ONRAMP_ORDER_STATUS_UNSPECIFIED'),
        Type.Literal('ONRAMP_ORDER_STATUS_PENDING_AUTH'),
        Type.Literal('ONRAMP_ORDER_STATUS_PENDING_VERIFICATION'),
        Type.Literal('ONRAMP_ORDER_STATUS_PENDING_PAYMENT'),
        Type.Literal('ONRAMP_ORDER_STATUS_PROCESSING'),
        Type.Literal('ONRAMP_ORDER_STATUS_COMPLETED'),
        Type.Literal('ONRAMP_ORDER_STATUS_FAILED'),
      ],
      { description: 'The status of the order.', examples: ['ONRAMP_ORDER_STATUS_COMPLETED'] },
    ),
    txHash: Type.Optional(
      Type.String({
        description: 'The onchain transaction hash (available once crypto is sent).',
        examples: ['0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the order was created.',
        examples: ['2025-09-10T10:30:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the order was last updated.',
        examples: ['2025-09-10T10:35:00Z'],
      }),
    ),
    partnerUserRef: Type.Optional(
      Type.String({
        description: 'The partner user reference ID.',
        examples: ['example_user_ref'],
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description:
          'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
        examples: ['1f1c19e8-d0e9-6443-b706-92a4d033d043'],
      }),
    ),
  },
  {
    ref: 'OnrampOrderPayload',
    description:
      'Webhook payload for Headless Onramp API orders (Apple Pay / Google Pay). Serialized from the OnrampOrder proto via protojson with eventType appended.',
  },
)

export type OnrampOrderPayload = Static<typeof OnrampOrderPayloadSchema>

export const OnrampTransactionEventSchema = Type.Union(
  [OnrampTransactionPayloadSchema, OnrampOrderPayloadSchema],
  {
    ref: 'OnrampTransactionEvent',
    description:
      'Webhook payload for all onramp transaction events (created, updated, success, failed). Shape depends on transaction type — standard flow (guest checkout / authorized) uses OnrampTransactionPayload, Headless API (Apple Pay / Google Pay) uses OnrampOrderPayload. Distinguish by presence of `orderId` (Headless) vs `transactionId` (standard).',
  },
)

export type OnrampTransactionEvent = Static<typeof OnrampTransactionEventSchema>

export const OnrampTransactionCreatedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionCreatedEvent = Static<typeof OnrampTransactionCreatedEventSchema>

export const OnrampTransactionUpdatedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionUpdatedEvent = Static<typeof OnrampTransactionUpdatedEventSchema>

export const OnrampTransactionSuccessEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionSuccessEvent = Static<typeof OnrampTransactionSuccessEventSchema>

export const OnrampTransactionFailedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionFailedEvent = Static<typeof OnrampTransactionFailedEventSchema>

export const OfframpTransactionPayloadSchema = Type.Object(
  {
    eventType: Type.String({
      description: 'The webhook event type.',
      examples: ['offramp.transaction.updated'],
    }),
    transactionId: Type.String({
      description: 'Unique transaction identifier.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    status: Type.Union(
      [
        Type.Literal('TRANSACTION_STATUS_UNSPECIFIED'),
        Type.Literal('TRANSACTION_STATUS_CREATED'),
        Type.Literal('TRANSACTION_STATUS_EXPIRED'),
        Type.Literal('TRANSACTION_STATUS_STARTED'),
        Type.Literal('TRANSACTION_STATUS_SUCCESS'),
        Type.Literal('TRANSACTION_STATUS_FAILED'),
      ],
      {
        description: 'Current status of the offramp transaction.',
        examples: ['TRANSACTION_STATUS_STARTED'],
      },
    ),
    asset: Type.Optional(
      Type.String({
        description: 'The crypto currency being sold (e.g., "ETH", "USDC").',
        examples: ['ETH'],
      }),
    ),
    network: Type.Optional(
      Type.String({
        description: 'The blockchain network (e.g., "ethereum", "base").',
        examples: ['ethereum'],
      }),
    ),
    sellAmount: Type.Optional(MoneyAmountSchema),
    total: Type.Optional(MoneyAmountSchema),
    minimumTotal: Type.Optional(MoneyAmountSchema),
    subtotal: Type.Optional(MoneyAmountSchema),
    coinbaseFee: Type.Optional(MoneyAmountSchema),
    exchangeRate: Type.Optional(MoneyAmountSchema),
    unitPrice: Type.Optional(MoneyAmountSchema),
    fromAddress: Type.Optional(
      Type.String({
        description: 'The address crypto was received from.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    ),
    toAddress: Type.Optional(
      Type.String({
        description: 'The address crypto was sent to (Coinbase deposit address).',
        examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the transaction was created.',
        examples: ['2025-09-02T02:34:13Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the transaction was last updated.',
        examples: ['2025-09-02T02:40:00Z'],
      }),
    ),
    txHash: Type.Optional(
      Type.String({
        description: 'The onchain transaction hash of the crypto send.',
        examples: ['0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'],
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description: 'The URL the user was redirected to after confirming the offramp.',
        examples: ['https://partner.com/offramp/complete'],
      }),
    ),
    paymentMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('CARD'),
          Type.Literal('ACH_BANK_ACCOUNT'),
          Type.Literal('APPLE_PAY'),
          Type.Literal('FIAT_WALLET'),
          Type.Literal('CRYPTO_ACCOUNT'),
          Type.Literal('GUEST_CHECKOUT_CARD'),
          Type.Literal('PAYPAL'),
          Type.Literal('RTP'),
          Type.Literal('GUEST_CHECKOUT_APPLE_PAY'),
          Type.Literal('GUEST_CHECKOUT_GOOGLE_PAY'),
        ],
        {
          description: 'The payment method type used for cashout.',
          examples: ['ACH_BANK_ACCOUNT'],
        },
      ),
    ),
    partnerUserRef: Type.Optional(
      Type.String({
        description: 'The partnerUserId provided when initializing the offramp session.',
        examples: ['example_user_ref'],
      }),
    ),
  },
  {
    ref: 'OfframpTransactionPayload',
    description:
      'Webhook payload for offramp transactions. Serialized from the OfframpTransaction proto via protojson with eventType appended.',
  },
)

export type OfframpTransactionPayload = Static<typeof OfframpTransactionPayloadSchema>

export const OfframpTransactionCreatedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionCreatedEvent = Static<typeof OfframpTransactionCreatedEventSchema>

export const OfframpTransactionUpdatedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionUpdatedEvent = Static<typeof OfframpTransactionUpdatedEventSchema>

export const OfframpTransactionSuccessEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionSuccessEvent = Static<typeof OfframpTransactionSuccessEventSchema>

export const OfframpTransactionFailedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionFailedEvent = Static<typeof OfframpTransactionFailedEventSchema>

export const PaymentSessionSummarySchema = Type.Object(
  {
    paymentSessionId: PaymentSessionIdSchema,
    entityId: Type.String({
      description: 'The ID of the entity that owns the payment session.',
      examples: ['entity_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
    amount: Type.String({
      description: 'A decimal representation of the payment amount, denominated in `asset`.',
      examples: ['1.00'],
    }),
    asset: AssetSchema,
    source: Type.Optional(PaymentSessionSourceSchema),
    target: PaymentSessionTargetSchema,
    autoCapture: Type.Boolean({
      description:
        'When true, a capture is automatically created after a successful authorization.',
      examples: [false],
    }),
    expiries: PaymentExpiriesSchema,
    status: PaymentSessionStatusSchema,
    balances: PaymentSessionBalancesSchema,
    externalReferenceId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
        examples: ['merchant-order-abc123'],
      }),
    ),
    customerDisplay: Type.Optional(CustomerDisplaySchema),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the payment session was created.',
      examples: ['2025-06-15T12:00:00.000Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp at which the payment session was last updated.',
      examples: ['2025-06-15T12:05:00.000Z'],
    }),
  },
  {
    ref: 'PaymentSessionSummary',
    description:
      'A summary of the payment session included in webhook payloads. Contains the session identity, amount, asset, payer and recipient information, execution behavior, expiry deadlines, current status, running balance totals, and any metadata originally provided when the session was created.',
    examples: [
      {
        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
        entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        amount: '1.00',
        asset: 'usdc',
        source: {
          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
          network: 'base',
          asset: 'usdc',
        },
        target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
        autoCapture: false,
        expiries: {
          authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
          captureExpiresAt: '2026-01-15T23:59:59.000Z',
          refundExpiresAt: '2026-02-15T23:59:59.000Z',
        },
        status: 'authorization_succeeded',
        balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
        externalReferenceId: 'merchant-order-abc123',
        customerDisplay: {
          merchantName: 'Acme Store',
          displayAmount: { amount: '1.37', currency: 'cad' },
        },
        metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
        createdAt: '2025-06-15T12:00:00.000Z',
        updatedAt: '2025-06-15T12:01:00.000Z',
      },
    ],
  },
)

export type PaymentSessionSummary = Static<typeof PaymentSessionSummarySchema>

export const PaymentSessionEventDataSchema = Type.Object(
  {
    paymentSession: PaymentSessionSummarySchema,
    authorization: Type.Optional(
      Type.Object(
        {
          authorizationId: AuthorizationIdSchema,
          status: PaymentActionStatusSchema,
          amount: Type.String({
            description:
              "A decimal representation of the authorized amount, denominated in the session's `asset`.",
            examples: ['1.00'],
          }),
          externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
          customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
          error: Type.Optional(PaymentErrorSchema),
          onchainTransactions: Type.Optional(
            Type.Array(OnchainTransactionSchema, {
              description: 'The onchain transactions associated with this authorization.',
              examples: [
                [
                  {
                    transactionHash:
                      '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                    network: 'base',
                  },
                ],
              ],
            }),
          ),
          metadata: Type.Optional(MetadataSchema),
          source: Type.Optional(PaymentSessionSourceSchema),
          createdAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the authorization was created.',
            examples: ['2025-06-15T12:00:30.000Z'],
          }),
          updatedAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the authorization was last updated.',
            examples: ['2025-06-15T12:01:00.000Z'],
          }),
        },
        {
          description:
            'Present when the event was triggered by an authorization status transition (`pending`, `succeeded`, or `failed`).',
          examples: [
            {
              authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
              status: 'succeeded',
              amount: '1.00',
              source: {
                address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                network: 'base',
                asset: 'usdc',
              },
              onchainTransactions: [
                {
                  transactionHash:
                    '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                  network: 'base',
                },
              ],
              createdAt: '2025-06-15T12:00:30.000Z',
              updatedAt: '2025-06-15T12:01:00.000Z',
            },
          ],
        },
      ),
    ),
    capture: Type.Optional(
      Type.Object(
        {
          captureId: CaptureIdSchema,
          status: PaymentActionStatusSchema,
          amount: Type.String({
            description:
              "A decimal representation of the captured amount, denominated in the session's `asset`.",
            examples: ['1.00'],
          }),
          externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
          customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
          finalCapture: Type.Boolean({
            description:
              'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
            examples: [true],
          }),
          error: Type.Optional(PaymentErrorSchema),
          onchainTransactions: Type.Optional(
            Type.Array(OnchainTransactionSchema, {
              description: 'The onchain transactions associated with this capture.',
              examples: [
                [
                  {
                    transactionHash:
                      '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                    network: 'base',
                  },
                ],
              ],
            }),
          ),
          metadata: Type.Optional(MetadataSchema),
          createdAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the capture was created.',
            examples: ['2025-06-15T12:04:30.000Z'],
          }),
          updatedAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the capture was last updated.',
            examples: ['2025-06-15T12:05:00.000Z'],
          }),
        },
        {
          description:
            'Present when the event was triggered by a capture status transition (`pending`, `succeeded`, or `failed`).',
          examples: [
            {
              captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
              status: 'succeeded',
              amount: '1.00',
              finalCapture: true,
              onchainTransactions: [
                {
                  transactionHash:
                    '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                  network: 'base',
                },
              ],
              createdAt: '2025-06-15T12:04:30.000Z',
              updatedAt: '2025-06-15T12:05:00.000Z',
            },
          ],
        },
      ),
    ),
    void: Type.Optional(
      Type.Object(
        {
          voidId: VoidIdSchema,
          status: PaymentActionStatusSchema,
          amount: Type.String({
            description:
              "A decimal representation of the voided amount, denominated in the session's `asset`.",
            examples: ['1.00'],
          }),
          externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
          customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
          error: Type.Optional(PaymentErrorSchema),
          onchainTransactions: Type.Optional(
            Type.Array(OnchainTransactionSchema, {
              description: 'The onchain transactions associated with this void.',
              examples: [
                [
                  {
                    transactionHash:
                      '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                    network: 'base',
                  },
                ],
              ],
            }),
          ),
          metadata: Type.Optional(MetadataSchema),
          createdAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the void was created.',
            examples: ['2025-06-15T12:09:30.000Z'],
          }),
          updatedAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the void was last updated.',
            examples: ['2025-06-15T12:10:00.000Z'],
          }),
        },
        {
          description:
            'Present when the event was triggered by a void status transition (`pending`, `succeeded`, or `failed`).',
          examples: [
            {
              voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
              status: 'succeeded',
              amount: '1.00',
              onchainTransactions: [
                {
                  transactionHash:
                    '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                  network: 'base',
                },
              ],
              createdAt: '2025-06-15T12:09:30.000Z',
              updatedAt: '2025-06-15T12:10:00.000Z',
            },
          ],
        },
      ),
    ),
    refund: Type.Optional(
      Type.Object(
        {
          refundId: RefundIdSchema,
          status: PaymentActionStatusSchema,
          amount: Type.String({
            description:
              "A decimal representation of the refunded amount, denominated in the session's `asset`.",
            examples: ['0.50'],
          }),
          externalReferenceId: Type.Optional(ExternalReferenceIdSchema),
          customerDisplay: Type.Optional(OperationCustomerDisplaySchema),
          reason: Type.Optional(
            Type.String({
              description: 'The reason for the refund, if provided when the refund was created.',
              examples: ['Customer returned the item.'],
            }),
          ),
          error: Type.Optional(PaymentErrorSchema),
          onchainTransactions: Type.Optional(
            Type.Array(OnchainTransactionSchema, {
              description: 'The onchain transactions associated with this refund.',
              examples: [
                [
                  {
                    transactionHash:
                      '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
                    network: 'base',
                  },
                ],
              ],
            }),
          ),
          metadata: Type.Optional(MetadataSchema),
          createdAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the refund was created.',
            examples: ['2025-06-15T12:14:30.000Z'],
          }),
          updatedAt: Type.String({
            format: 'date-time',
            description: 'The UTC ISO 8601 timestamp at which the refund was last updated.',
            examples: ['2025-06-15T12:15:00.000Z'],
          }),
        },
        {
          description:
            'Present when the event was triggered by a refund status transition (`pending`, `succeeded`, or `failed`).',
          examples: [
            {
              refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
              status: 'succeeded',
              amount: '0.50',
              reason: 'Customer returned the item.',
              onchainTransactions: [
                {
                  transactionHash:
                    '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
                  network: 'base',
                },
              ],
              createdAt: '2025-06-15T12:14:30.000Z',
              updatedAt: '2025-06-15T12:15:00.000Z',
            },
          ],
        },
      ),
    ),
  },
  {
    ref: 'PaymentSessionEventData',
    description:
      "The data payload for a payment session webhook event. Always contains the `paymentSession` summary reflecting the session's current state. When the event was triggered by an action (authorization, capture, void, or refund), the corresponding optional field is present with the action details. For session-level events (created, canceled) no action field is included — the `paymentSession.status` value is sufficient.",
    examples: [
      {
        paymentSession: {
          paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
          entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
          amount: '1.00',
          asset: 'usdc',
          target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
          autoCapture: false,
          expiries: {
            authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
            captureExpiresAt: '2026-01-15T23:59:59.000Z',
            refundExpiresAt: '2026-02-15T23:59:59.000Z',
          },
          status: 'created',
          balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
          externalReferenceId: 'merchant-order-abc123',
          metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
          createdAt: '2025-06-15T12:00:00.000Z',
          updatedAt: '2025-06-15T12:00:00.000Z',
        },
      },
    ],
  },
)

export type PaymentSessionEventData = Static<typeof PaymentSessionEventDataSchema>

export const PaymentSessionEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'When this event occurred (ISO 8601 format).',
      examples: ['2025-06-01T12:00:00Z'],
    }),
    data: PaymentSessionEventDataSchema,
  },
  {
    ref: 'PaymentSessionEventBase',
    description: 'Common fields included in every PaymentSessionEvent payload.',
  },
)

export type PaymentSessionEventBase = Static<typeof PaymentSessionEventBaseSchema>

export const AcceptancePaymentSessionCreatedEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.created', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.created'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionCreatedEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.created',
        eventId: '123e4567-e89b-12d3-a456-426614174000',
        timestamp: '2025-06-15T12:00:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'created',
            balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:00:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionCreatedEvent = Static<
  typeof AcceptancePaymentSessionCreatedEventSchema
>

export const AcceptancePaymentSessionCanceledEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.canceled', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.canceled'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionCanceledEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.canceled',
        eventId: '234f5678-f90c-23e4-b567-537725285111',
        timestamp: '2025-06-15T12:05:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'canceled',
            balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:05:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionCanceledEvent = Static<
  typeof AcceptancePaymentSessionCanceledEventSchema
>

export const AcceptancePaymentSessionAuthorizationPendingEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.authorization_pending', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.authorization_pending'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionAuthorizationPendingEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.authorization_pending',
        eventId: '345g6789-g01d-34f5-c678-648836396222',
        timestamp: '2025-06-15T12:01:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'authorization_pending',
            balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:01:00.000Z',
          },
          authorization: {
            authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'pending',
            amount: '1.00',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            createdAt: '2025-06-15T12:01:00.000Z',
            updatedAt: '2025-06-15T12:01:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionAuthorizationPendingEvent = Static<
  typeof AcceptancePaymentSessionAuthorizationPendingEventSchema
>

export const AcceptancePaymentSessionAuthorizationSucceededEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.authorization_succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.authorization_succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionAuthorizationSucceededEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.authorization_succeeded',
        eventId: '456h7890-h12e-45g6-d789-759947407333',
        timestamp: '2025-06-15T12:02:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'authorization_succeeded',
            balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:02:00.000Z',
          },
          authorization: {
            authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'succeeded',
            amount: '1.00',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            onchainTransactions: [
              {
                transactionHash:
                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:01:00.000Z',
            updatedAt: '2025-06-15T12:02:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionAuthorizationSucceededEvent = Static<
  typeof AcceptancePaymentSessionAuthorizationSucceededEventSchema
>

export const AcceptancePaymentSessionAuthorizationFailedEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.authorization_failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.authorization_failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionAuthorizationFailedEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.authorization_failed',
        eventId: '567i8901-i23f-56h7-e890-860058518444',
        timestamp: '2025-06-15T12:02:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'authorization_failed',
            balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:02:00.000Z',
          },
          authorization: {
            authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'failed',
            amount: '1.00',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            error: {
              code: 'insufficient_funds',
              message: 'The payer does not have sufficient funds.',
              occurredAt: '2025-06-15T12:02:00.000Z',
            },
            createdAt: '2025-06-15T12:01:00.000Z',
            updatedAt: '2025-06-15T12:02:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionAuthorizationFailedEvent = Static<
  typeof AcceptancePaymentSessionAuthorizationFailedEventSchema
>

export const AcceptancePaymentSessionCapturePendingEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.capture_pending', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.capture_pending'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionCapturePendingEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.capture_pending',
        eventId: '678j9012-j34g-67i8-f901-971169629555',
        timestamp: '2025-06-15T12:20:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'capture_pending',
            balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:20:00.000Z',
          },
          capture: {
            captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
            status: 'pending',
            amount: '1.00',
            finalCapture: true,
            createdAt: '2025-06-15T12:20:00.000Z',
            updatedAt: '2025-06-15T12:20:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionCapturePendingEvent = Static<
  typeof AcceptancePaymentSessionCapturePendingEventSchema
>

export const AcceptancePaymentSessionCaptureSucceededEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.capture_succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.capture_succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionCaptureSucceededEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.capture_succeeded',
        eventId: '789k0123-k45h-78j9-g012-082270730666',
        timestamp: '2025-06-15T12:21:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'capture_succeeded',
            balances: { capturable: '0', captured: '1.00', refundable: '1.00', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:21:00.000Z',
          },
          capture: {
            captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
            status: 'succeeded',
            amount: '1.00',
            finalCapture: true,
            onchainTransactions: [
              {
                transactionHash:
                  '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:20:00.000Z',
            updatedAt: '2025-06-15T12:21:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionCaptureSucceededEvent = Static<
  typeof AcceptancePaymentSessionCaptureSucceededEventSchema
>

export const AcceptancePaymentSessionCaptureFailedEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.capture_failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.capture_failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionCaptureFailedEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.capture_failed',
        eventId: '890l1234-l56i-89k0-h123-193381841777',
        timestamp: '2025-06-15T12:21:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'capture_failed',
            balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:21:00.000Z',
          },
          capture: {
            captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
            status: 'failed',
            amount: '1.00',
            finalCapture: true,
            error: {
              code: 'capture_failed',
              message: 'The capture could not be completed.',
              occurredAt: '2025-06-15T12:21:00.000Z',
            },
            createdAt: '2025-06-15T12:20:00.000Z',
            updatedAt: '2025-06-15T12:21:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionCaptureFailedEvent = Static<
  typeof AcceptancePaymentSessionCaptureFailedEventSchema
>

export const AcceptancePaymentSessionRefundPendingEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.refund_pending', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.refund_pending'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionRefundPendingEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.refund_pending',
        eventId: '901m2345-m67j-90l1-i234-204492952888',
        timestamp: '2025-06-15T12:40:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'refund_pending',
            balances: { capturable: '0', captured: '1.00', refundable: '1.00', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:40:00.000Z',
          },
          refund: {
            refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'pending',
            amount: '0.50',
            reason: 'Customer returned the item.',
            createdAt: '2025-06-15T12:40:00.000Z',
            updatedAt: '2025-06-15T12:40:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionRefundPendingEvent = Static<
  typeof AcceptancePaymentSessionRefundPendingEventSchema
>

export const AcceptancePaymentSessionRefundSucceededEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.refund_succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.refund_succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionRefundSucceededEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.refund_succeeded',
        eventId: '012n3456-n78k-01m2-j345-315503063999',
        timestamp: '2025-06-15T12:41:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'refund_succeeded',
            balances: { capturable: '0', captured: '1.00', refundable: '0.50', refunded: '0.50' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:41:00.000Z',
          },
          refund: {
            refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'succeeded',
            amount: '0.50',
            reason: 'Customer returned the item.',
            onchainTransactions: [
              {
                transactionHash:
                  '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:40:00.000Z',
            updatedAt: '2025-06-15T12:41:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionRefundSucceededEvent = Static<
  typeof AcceptancePaymentSessionRefundSucceededEventSchema
>

export const AcceptancePaymentSessionRefundFailedEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.refund_failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.refund_failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionRefundFailedEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.refund_failed',
        eventId: '123o4567-o89l-12n3-k456-426614174000',
        timestamp: '2025-06-15T12:41:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'refund_failed',
            balances: { capturable: '0', captured: '1.00', refundable: '1.00', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:41:00.000Z',
          },
          refund: {
            refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'failed',
            amount: '0.50',
            reason: 'Customer returned the item.',
            error: {
              code: 'refund_failed',
              message: 'The refund could not be completed.',
              occurredAt: '2025-06-15T12:41:00.000Z',
            },
            createdAt: '2025-06-15T12:40:00.000Z',
            updatedAt: '2025-06-15T12:41:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionRefundFailedEvent = Static<
  typeof AcceptancePaymentSessionRefundFailedEventSchema
>

export const AcceptancePaymentSessionVoidPendingEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.void_pending', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.void_pending'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionVoidPendingEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.void_pending',
        eventId: '234p5678-p90m-23o4-l567-537725285111',
        timestamp: '2025-06-15T12:30:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'void_pending',
            balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:30:00.000Z',
          },
          void: {
            voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'pending',
            amount: '1.00',
            createdAt: '2025-06-15T12:30:00.000Z',
            updatedAt: '2025-06-15T12:30:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionVoidPendingEvent = Static<
  typeof AcceptancePaymentSessionVoidPendingEventSchema
>

export const AcceptancePaymentSessionVoidSucceededEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.void_succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.void_succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionVoidSucceededEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.void_succeeded',
        eventId: '345q6789-q01n-34p5-m678-648836396222',
        timestamp: '2025-06-15T12:31:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'void_succeeded',
            balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:31:00.000Z',
          },
          void: {
            voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'succeeded',
            amount: '1.00',
            onchainTransactions: [
              {
                transactionHash:
                  '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:30:00.000Z',
            updatedAt: '2025-06-15T12:31:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionVoidSucceededEvent = Static<
  typeof AcceptancePaymentSessionVoidSucceededEventSchema
>

export const AcceptancePaymentSessionVoidFailedEventSchema = Type.Intersect(
  [
    PaymentSessionEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.payment_session.void_failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.payment_session.void_failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptancePaymentSessionVoidFailedEvent',
    examples: [
      {
        eventType: 'acceptance.payment_session.void_failed',
        eventId: '456r7890-r12o-45q6-n789-759947407333',
        timestamp: '2025-06-15T12:31:00Z',
        data: {
          paymentSession: {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            amount: '1.00',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            status: 'void_failed',
            balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:31:00.000Z',
          },
          void: {
            voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'failed',
            amount: '1.00',
            error: {
              code: 'void_failed',
              message: 'The void could not be completed.',
              occurredAt: '2025-06-15T12:31:00.000Z',
            },
            createdAt: '2025-06-15T12:30:00.000Z',
            updatedAt: '2025-06-15T12:31:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptancePaymentSessionVoidFailedEvent = Static<
  typeof AcceptancePaymentSessionVoidFailedEventSchema
>

export const MandateEventDataSchema = Type.Object(
  {
    mandate: MandateSchema,
    approval: Type.Optional(ApprovalSchema),
    revocation: Type.Optional(RevocationSchema),
  },
  {
    ref: 'MandateEventData',
    description:
      'The `data` payload for every mandate webhook event. Always contains the full `mandate`. Action events also carry the relevant sub-resource: `approval` on the three `approval_*` events, `revocation` on the three `revocation_*` events. The `created` and `canceled` events carry only the `mandate`.\n\n`mandate.status` reflects only the latest action. Read `mandate.canceledAt` and `mandate.revokedAt` to know what has durably happened: the on-chain spending allowance is gone precisely when `revokedAt` is set, and canceling alone does not remove it.',
    examples: [
      {
        mandate: {
          mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
          asset: 'usdc',
          source: {
            address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
            network: 'base',
            asset: 'usdc',
          },
          policy: {
            maxPerAuthorization: '50.00',
            maxPerPeriod: { amount: '500.00', period: 'month' },
          },
          status: 'approval_succeeded',
          expiresAt: '2027-06-15T12:00:00.000Z',
          revocationUrl:
            'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
          createdAt: '2025-06-15T12:00:00.000Z',
          updatedAt: '2025-06-15T12:05:00.000Z',
        },
      },
    ],
  },
)

export type MandateEventData = Static<typeof MandateEventDataSchema>

export const MandateEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'When this event occurred (ISO 8601 format).',
      examples: ['2025-06-01T12:00:00Z'],
    }),
    data: MandateEventDataSchema,
  },
  {
    ref: 'MandateEventBase',
    description: 'Common fields included in every mandate webhook event payload.',
  },
)

export type MandateEventBase = Static<typeof MandateEventBaseSchema>

export const AcceptanceMandateCreatedEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.created', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.created'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateCreatedEvent',
    description: 'The `acceptance.mandate.created` event. `data` carries the full `mandate`.',
    examples: [
      {
        eventId: '123e4567-e89b-12d3-a456-426614174000',
        timestamp: '2025-06-15T12:00:00Z',
        eventType: 'acceptance.mandate.created',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'created',
            expiresAt: '2027-06-15T12:00:00.000Z',
            url: 'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:00:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateCreatedEvent = Static<typeof AcceptanceMandateCreatedEventSchema>

export const AcceptanceMandateCanceledEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.canceled', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.canceled'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateCanceledEvent',
    description:
      'The `acceptance.mandate.canceled` event. `data` carries the full `mandate`, now in `canceled` status with `canceledAt` set. The on-chain spending allowance is unaffected; it is gone only if `mandate.revokedAt` is set.',
    examples: [
      {
        eventId: '823e4567-e89b-12d3-a456-426614174007',
        timestamp: '2026-08-21T14:02:00Z',
        eventType: 'acceptance.mandate.canceled',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'canceled',
            expiresAt: '2027-06-15T12:00:00.000Z',
            revocationUrl:
              'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
            approvedAt: '2025-06-15T12:05:00.000Z',
            canceledAt: '2026-08-21T14:02:00.000Z',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2026-08-21T14:02:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateCanceledEvent = Static<typeof AcceptanceMandateCanceledEventSchema>

export const AcceptanceMandateApprovalInitiatedEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.approval_initiated', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.approval_initiated'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateApprovalInitiatedEvent',
    description:
      'The `acceptance.mandate.approval_initiated` event. `data` carries the full `mandate` and the `approval`.',
    examples: [
      {
        eventId: '323e4567-e89b-12d3-a456-426614174002',
        timestamp: '2025-06-15T12:04:00Z',
        eventType: 'acceptance.mandate.approval_initiated',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'approval_pending',
            expiresAt: '2027-06-15T12:00:00.000Z',
            url: 'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:04:00.000Z',
          },
          approval: {
            approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
            status: 'pending',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            createdAt: '2025-06-15T12:04:00.000Z',
            updatedAt: '2025-06-15T12:04:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateApprovalInitiatedEvent = Static<
  typeof AcceptanceMandateApprovalInitiatedEventSchema
>

export const AcceptanceMandateApprovalSucceededEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.approval_succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.approval_succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateApprovalSucceededEvent',
    description:
      'The `acceptance.mandate.approval_succeeded` event. `data` carries the full `mandate` and the `approval`.',
    examples: [
      {
        eventId: '423e4567-e89b-12d3-a456-426614174003',
        timestamp: '2025-06-15T12:05:00Z',
        eventType: 'acceptance.mandate.approval_succeeded',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'approval_succeeded',
            expiresAt: '2027-06-15T12:00:00.000Z',
            revocationUrl:
              'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
            approvedAt: '2025-06-15T12:05:00.000Z',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:05:00.000Z',
          },
          approval: {
            approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
            status: 'succeeded',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            onchainTransactions: [
              {
                transactionHash:
                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:04:00.000Z',
            updatedAt: '2025-06-15T12:05:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateApprovalSucceededEvent = Static<
  typeof AcceptanceMandateApprovalSucceededEventSchema
>

export const AcceptanceMandateApprovalFailedEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.approval_failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.approval_failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateApprovalFailedEvent',
    description:
      'The `acceptance.mandate.approval_failed` event. `data` carries the full `mandate` and the failed `approval`.',
    examples: [
      {
        eventId: '223e4567-e89b-12d3-a456-426614174001',
        timestamp: '2025-06-15T12:04:00Z',
        eventType: 'acceptance.mandate.approval_failed',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'approval_failed',
            expiresAt: '2027-06-15T12:00:00.000Z',
            url: 'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:04:00.000Z',
          },
          approval: {
            approvalId: 'approval_1a2b3c4d-5e6f-7890-abcd-ef1234567890',
            status: 'failed',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            error: {
              code: 'invalid_signature',
              message: 'The submitted signature was invalid.',
              occurredAt: '2025-06-15T12:04:00.000Z',
            },
            createdAt: '2025-06-15T12:03:00.000Z',
            updatedAt: '2025-06-15T12:04:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateApprovalFailedEvent = Static<
  typeof AcceptanceMandateApprovalFailedEventSchema
>

export const AcceptanceMandateRevocationInitiatedEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.revocation_initiated', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.revocation_initiated'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateRevocationInitiatedEvent',
    description:
      'The `acceptance.mandate.revocation_initiated` event. `data` carries the full `mandate` and the `revocation`. Emitted when a wallet revocation is submitted to the network.',
    examples: [
      {
        eventId: '523e4567-e89b-12d3-a456-426614174004',
        timestamp: '2026-08-21T14:10:00Z',
        eventType: 'acceptance.mandate.revocation_initiated',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'revocation_pending',
            expiresAt: '2027-06-15T12:00:00.000Z',
            revocationUrl:
              'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
            approvedAt: '2025-06-15T12:05:00.000Z',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2026-08-21T14:10:00.000Z',
          },
          revocation: {
            revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'pending',
            createdAt: '2026-08-21T14:10:00.000Z',
            updatedAt: '2026-08-21T14:10:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateRevocationInitiatedEvent = Static<
  typeof AcceptanceMandateRevocationInitiatedEventSchema
>

export const AcceptanceMandateRevocationSucceededEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.revocation_succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.revocation_succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateRevocationSucceededEvent',
    description:
      'The `acceptance.mandate.revocation_succeeded` event. `data` carries the full `mandate` and the `revocation`. The spending allowance has been removed on-chain, `mandate.revokedAt` is set, and `mandate.status` becomes `revocation_succeeded`. This is terminal. It applies regardless of whether the mandate was previously canceled (`canceledAt` remains set).',
    examples: [
      {
        eventId: '623e4567-e89b-12d3-a456-426614174005',
        timestamp: '2026-08-21T14:12:00Z',
        eventType: 'acceptance.mandate.revocation_succeeded',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'revocation_succeeded',
            expiresAt: '2027-06-15T12:00:00.000Z',
            revocationUrl:
              'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
            approvedAt: '2025-06-15T12:05:00.000Z',
            revokedAt: '2026-08-21T14:12:00.000Z',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2026-08-21T14:12:00.000Z',
          },
          revocation: {
            revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'succeeded',
            onchainTransactions: [
              {
                transactionHash:
                  '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                network: 'base',
              },
            ],
            createdAt: '2026-08-21T14:10:00.000Z',
            updatedAt: '2026-08-21T14:12:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateRevocationSucceededEvent = Static<
  typeof AcceptanceMandateRevocationSucceededEventSchema
>

export const AcceptanceMandateRevocationFailedEventSchema = Type.Intersect(
  [
    MandateEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.mandate.revocation_failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.mandate.revocation_failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceMandateRevocationFailedEvent',
    description:
      'The `acceptance.mandate.revocation_failed` event. `data` carries the full `mandate` and the failed `revocation`, including its `error`. `mandate.status` becomes `revocation_failed`; the allowance was not removed (`revokedAt` stays unset), so the mandate stays usable if it was usable before. Retry with a new wallet revocation.',
    examples: [
      {
        eventId: '723e4567-e89b-12d3-a456-426614174006',
        timestamp: '2026-08-21T14:15:00Z',
        eventType: 'acceptance.mandate.revocation_failed',
        data: {
          mandate: {
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            asset: 'usdc',
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            policy: {
              maxPerAuthorization: '50.00',
              maxPerPeriod: { amount: '500.00', period: 'month' },
            },
            status: 'revocation_failed',
            expiresAt: '2027-06-15T12:00:00.000Z',
            revocationUrl:
              'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
            approvedAt: '2025-06-15T12:05:00.000Z',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2026-08-21T14:15:00.000Z',
          },
          revocation: {
            revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'failed',
            error: {
              code: 'transaction_reverted',
              message: 'The revocation transaction reverted on-chain.',
              occurredAt: '2026-08-21T14:15:00.000Z',
            },
            createdAt: '2026-08-21T14:10:00.000Z',
            updatedAt: '2026-08-21T14:15:00.000Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceMandateRevocationFailedEvent = Static<
  typeof AcceptanceMandateRevocationFailedEventSchema
>

export const DisbursementEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description:
        'The unique identifier for this webhook event. Use it to deduplicate deliveries.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 timestamp when the event occurred.',
      examples: ['2025-06-01T12:00:00Z'],
    }),
    data: DisbursementSchema,
  },
  { ref: 'DisbursementEventBase', description: 'Fields shared by disbursement webhook events.' },
)

export type DisbursementEventBase = Static<typeof DisbursementEventBaseSchema>

export const AcceptanceDisbursementPendingEventSchema = Type.Intersect(
  [
    DisbursementEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.disbursement.pending', {
        description: 'The type of webhook event.',
        examples: ['acceptance.disbursement.pending'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceDisbursementPendingEvent',
    examples: [
      {
        eventType: 'acceptance.disbursement.pending',
        eventId: '123e4567-e89b-12d3-a456-426614174000',
        timestamp: '2026-04-17T17:00:00Z',
        data: {
          disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
          source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
          target: { coinbaseUserId: 'coinbase_user_abc123' },
          amount: '25.00',
          asset: 'usdc',
          status: 'pending',
          reason: 'Goodwill disbursement for delayed shipment.',
          externalReferenceId: 'disbursement-2026-04-1234',
          customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
          createdAt: '2026-04-17T17:00:00.000Z',
          updatedAt: '2026-04-17T17:00:00.000Z',
        },
      },
    ],
  },
)

export type AcceptanceDisbursementPendingEvent = Static<
  typeof AcceptanceDisbursementPendingEventSchema
>

export const AcceptanceDisbursementSucceededEventSchema = Type.Intersect(
  [
    DisbursementEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.disbursement.succeeded', {
        description: 'The type of webhook event.',
        examples: ['acceptance.disbursement.succeeded'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceDisbursementSucceededEvent',
    examples: [
      {
        eventType: 'acceptance.disbursement.succeeded',
        eventId: '234f5678-f90c-23e4-b567-537725285111',
        timestamp: '2026-04-17T17:05:00Z',
        data: {
          disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
          source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
          target: { coinbaseUserId: 'coinbase_user_abc123' },
          amount: '25.00',
          asset: 'usdc',
          status: 'succeeded',
          reason: 'Goodwill disbursement for delayed shipment.',
          externalReferenceId: 'disbursement-2026-04-1234',
          customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
          onchainTransactions: [
            {
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
          createdAt: '2026-04-17T17:00:00.000Z',
          updatedAt: '2026-04-17T17:05:00.000Z',
        },
      },
    ],
  },
)

export type AcceptanceDisbursementSucceededEvent = Static<
  typeof AcceptanceDisbursementSucceededEventSchema
>

export const AcceptanceDisbursementFailedEventSchema = Type.Intersect(
  [
    DisbursementEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.disbursement.failed', {
        description: 'The type of webhook event.',
        examples: ['acceptance.disbursement.failed'],
      }),
    }),
  ],
  {
    ref: 'AcceptanceDisbursementFailedEvent',
    examples: [
      {
        eventType: 'acceptance.disbursement.failed',
        eventId: '345e6789-a01d-44f5-8678-648836396222',
        timestamp: '2026-04-17T17:01:00Z',
        data: {
          disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
          source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
          target: { coinbaseUserId: 'coinbase_user_abc123' },
          amount: '25.00',
          asset: 'usdc',
          status: 'failed',
          reason: 'Goodwill disbursement for delayed shipment.',
          externalReferenceId: 'disbursement-2026-04-1234',
          customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
          error: {
            code: 'insufficient_funds',
            message: 'The source account does not have sufficient funds.',
            occurredAt: '2026-04-17T17:01:00.000Z',
          },
          createdAt: '2026-04-17T17:00:00.000Z',
          updatedAt: '2026-04-17T17:01:00.000Z',
        },
      },
    ],
  },
)

export type AcceptanceDisbursementFailedEvent = Static<
  typeof AcceptanceDisbursementFailedEventSchema
>

export const TopUpLinkEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'When this event occurred (ISO 8601 format).',
      examples: ['2026-09-11T20:00:00Z'],
    }),
  },
  {
    ref: 'TopUpLinkEventBase',
    description: 'Common fields included in every Top-Up Link webhook event payload.',
  },
)

export type TopUpLinkEventBase = Static<typeof TopUpLinkEventBaseSchema>

export const TopUpLinkCreatedEventDataSchema = Type.Object(
  { topUpLink: TopUpLinkSchema },
  {
    ref: 'TopUpLinkCreatedEventData',
    description:
      'The `data` payload for the `acceptance.top_up_link.created` event. Carries the complete immutable `topUpLink` resource as created, including the resolved `customerDisplay.merchantName`. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.',
    examples: [
      {
        topUpLink: {
          topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
          topUpAmount: '100.00',
          asset: 'usdc',
          orderTotalAmount: '130.45',
          redirectUrl:
            'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
          customerDisplay: { merchantName: 'Example Merchant' },
          topUpUrl:
            'https://pay.coinbase.com/top-up/topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
          expiresAt: '2026-09-12T20:00:00Z',
          createdAt: '2026-09-11T20:00:00Z',
        },
      },
    ],
  },
)

export type TopUpLinkCreatedEventData = Static<typeof TopUpLinkCreatedEventDataSchema>

export const AcceptanceTopUpLinkCreatedEventSchema = Type.Intersect(
  [
    TopUpLinkEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.top_up_link.created', {
        description: 'The type of webhook event.',
        examples: ['acceptance.top_up_link.created'],
      }),
      data: TopUpLinkCreatedEventDataSchema,
    }),
  ],
  {
    ref: 'AcceptanceTopUpLinkCreatedEvent',
    description:
      "The `acceptance.top_up_link.created` event. Emitted when a Top-Up Link is created. `data.topUpLink` carries the complete immutable resource. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback.",
    examples: [
      {
        eventType: 'acceptance.top_up_link.created',
        eventId: '123e4567-e89b-12d3-a456-426614174000',
        timestamp: '2026-09-11T20:00:00Z',
        data: {
          topUpLink: {
            topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
            topUpAmount: '100.00',
            asset: 'usdc',
            orderTotalAmount: '130.45',
            redirectUrl:
              'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
            customerDisplay: { merchantName: 'Example Merchant' },
            topUpUrl:
              'https://pay.coinbase.com/top-up/topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
            expiresAt: '2026-09-12T20:00:00Z',
            createdAt: '2026-09-11T20:00:00Z',
          },
        },
      },
    ],
  },
)

export type AcceptanceTopUpLinkCreatedEvent = Static<typeof AcceptanceTopUpLinkCreatedEventSchema>

export const TopUpLinkFundsAddedEventDataSchema = Type.Object(
  {
    topUpLinkId: TopUpLinkIdSchema,
    toppedUpAmount: TopUpLinkAmountSchema,
    asset: TopUpLinkAssetSchema,
  },
  {
    ref: 'TopUpLinkFundsAddedEventData',
    description:
      'The `data` payload for the `acceptance.top_up_link.funds_added` event. The event reports the purchase that spent the link. `eventId` (from `TopUpLinkEventBase`) uniquely identifies and deduplicates this event; `topUpLinkId` associates it with the link the purchase spent.',
    examples: [
      {
        topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
        toppedUpAmount: '100.00',
        asset: 'usdc',
      },
    ],
  },
)

export type TopUpLinkFundsAddedEventData = Static<typeof TopUpLinkFundsAddedEventDataSchema>

export const AcceptanceTopUpLinkFundsAddedEventSchema = Type.Intersect(
  [
    TopUpLinkEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('acceptance.top_up_link.funds_added', {
        description: 'The type of webhook event.',
        examples: ['acceptance.top_up_link.funds_added'],
      }),
      data: TopUpLinkFundsAddedEventDataSchema,
    }),
  ],
  {
    ref: 'AcceptanceTopUpLinkFundsAddedEvent',
    description:
      "The `acceptance.top_up_link.funds_added` event. Emitted when a purchase credits funds through a link, which spends it. A link funds a single purchase, so it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts. `topUpLinkId` associates the event with the link the purchase spent.",
    examples: [
      {
        eventType: 'acceptance.top_up_link.funds_added',
        eventId: '223e4567-e89b-12d3-a456-426614174001',
        timestamp: '2026-09-11T20:08:42Z',
        data: {
          topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
          toppedUpAmount: '100.00',
          asset: 'usdc',
        },
      },
    ],
  },
)

export type AcceptanceTopUpLinkFundsAddedEvent = Static<
  typeof AcceptanceTopUpLinkFundsAddedEventSchema
>

export const HealthOperationSchema = Type.Union(
  [
    Type.Literal('payment_session_authorize_wallet'),
    Type.Literal('payment_session_authorize_coinbase'),
    Type.Literal('payment_session_authorize_x402'),
    Type.Literal('payment_session_capture'),
    Type.Literal('payment_session_void'),
    Type.Literal('payment_session_refund'),
    Type.Literal('disbursement'),
    Type.Literal('account_linking'),
  ],
  {
    ref: 'HealthOperation',
    description:
      'A finer-grained operation within a service. Optional — omitted when a health status or maintenance window applies to the service as a whole.',
    examples: ['payment_session_capture'],
  },
)

export type HealthOperation = Static<typeof HealthOperationSchema>

export const HealthStatusValueSchema = Type.Union(
  [
    Type.Literal('operational'),
    Type.Literal('degraded_performance'),
    Type.Literal('partial_outage'),
    Type.Literal('major_outage'),
    Type.Literal('under_maintenance'),
  ],
  {
    ref: 'HealthStatusValue',
    description:
      'The operational status of a service or operation. `operational`, `degraded_performance`, `partial_outage`, and `major_outage` form a severity ladder that can move up or down between adjacent levels as an organic issue develops or recovers.',
    examples: ['major_outage'],
  },
)

export type HealthStatusValue = Static<typeof HealthStatusValueSchema>

export const HealthStatusSchema = Type.Object(
  {
    service: HealthServiceSchema,
    operation: Type.Optional(HealthOperationSchema),
    status: HealthStatusValueSchema,
    startedAt: Type.String({
      format: 'date-time',
      description: 'The time this status took effect.',
      examples: ['2026-04-21T14:30:00.000Z'],
    }),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable description of the status.',
        examples: ['Elevated error rates observed.'],
      }),
    ),
  },
  {
    ref: 'HealthStatus',
    description:
      "The health status of a service or operation. See `HealthStatusValue` for the severity ladder this moves along, and `under_maintenance`'s special computed-status behavior.",
    examples: [
      {
        service: 'payments_acceptance',
        operation: 'payment_session_capture',
        status: 'major_outage',
        startedAt: '2026-04-21T14:30:00.000Z',
        message: 'Elevated error rates observed.',
      },
    ],
  },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const HealthStatusUpdatedEventSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description:
        'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
      examples: ['9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
      examples: ['2026-04-21T14:32:00.000Z'],
    }),
    eventType: Type.Literal('health.status.updated', {
      description: 'The type of webhook event.',
      examples: ['health.status.updated'],
    }),
    data: HealthStatusSchema,
  },
  {
    ref: 'HealthStatusUpdatedEvent',
    examples: [
      {
        eventType: 'health.status.updated',
        eventId: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
        timestamp: '2026-04-21T14:32:00.000Z',
        data: {
          service: 'payments_acceptance',
          operation: 'payment_session_capture',
          status: 'major_outage',
          startedAt: '2026-04-21T14:30:00.000Z',
          message: 'Elevated error rates observed.',
        },
      },
    ],
  },
)

export type HealthStatusUpdatedEvent = Static<typeof HealthStatusUpdatedEventSchema>

export const MaintenanceEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description:
        'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
      examples: ['9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
      examples: ['2026-04-21T14:32:00.000Z'],
    }),
  },
  {
    ref: 'MaintenanceEventBase',
    description: 'Common fields included in every maintenance event payload.',
  },
)

export type MaintenanceEventBase = Static<typeof MaintenanceEventBaseSchema>

export const MaintenanceStatusSchema = Type.Union(
  [
    Type.Literal('scheduled'),
    Type.Literal('started'),
    Type.Literal('completed'),
    Type.Literal('canceled'),
  ],
  {
    ref: 'MaintenanceStatus',
    description:
      'The lifecycle status of a maintenance window: `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. `completed` and `canceled` are terminal.',
    examples: ['scheduled'],
  },
)

export type MaintenanceStatus = Static<typeof MaintenanceStatusSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    service: HealthServiceSchema,
    operation: Type.Optional(HealthOperationSchema),
    startsAt: Type.String({
      format: 'date-time',
      description:
        'The start time of the maintenance window: in the future for a `scheduled` window, in the past for one that has already `started`.',
      examples: ['2026-04-22T02:00:00.000Z'],
    }),
    expectedDurationSeconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The expected duration of the maintenance window, in seconds.',
        examples: [7200],
      }),
    ),
    status: MaintenanceStatusSchema,
    message: Type.Optional(
      Type.String({
        description: 'A human-readable description of the maintenance window.',
        examples: ['Scheduled maintenance window.'],
      }),
    ),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      "A maintenance window for a service or operation, moving through `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. While `started`, it moves the affected service or operation's effective `HealthStatus` to `under_maintenance`.",
    examples: [
      {
        service: 'payments_acceptance',
        operation: 'account_linking',
        startsAt: '2026-04-22T02:00:00.000Z',
        expectedDurationSeconds: 7200,
        status: 'scheduled',
        message: 'Scheduled maintenance window.',
      },
    ],
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const HealthMaintenanceScheduledEventSchema = Type.Intersect(
  [
    MaintenanceEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('health.maintenance.scheduled', {
        description: 'The type of webhook event.',
        examples: ['health.maintenance.scheduled'],
      }),
      data: Type.Intersect(
        [
          MaintenanceWindowSchema,
          Type.Object({ status: Type.Optional(Type.Literal('scheduled')) }),
        ],
        {
          description:
            "Announces a future maintenance window. Does not change the affected service's or operation's current recorded status.",
        },
      ),
    }),
  ],
  {
    ref: 'HealthMaintenanceScheduledEvent',
    examples: [
      {
        eventType: 'health.maintenance.scheduled',
        eventId: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
        timestamp: '2026-04-21T14:32:00.000Z',
        data: {
          service: 'payments_acceptance',
          operation: 'account_linking',
          startsAt: '2026-04-22T02:00:00.000Z',
          expectedDurationSeconds: 7200,
          status: 'scheduled',
          message: 'Scheduled maintenance window.',
        },
      },
    ],
  },
)

export type HealthMaintenanceScheduledEvent = Static<typeof HealthMaintenanceScheduledEventSchema>

export const HealthMaintenanceStartedEventSchema = Type.Intersect(
  [
    MaintenanceEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('health.maintenance.started', {
        description: 'The type of webhook event.',
        examples: ['health.maintenance.started'],
      }),
      data: Type.Intersect(
        [MaintenanceWindowSchema, Type.Object({ status: Type.Optional(Type.Literal('started')) })],
        {
          description:
            "Fired when a previously scheduled maintenance window begins. The affected service's or operation's effective health status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority.",
        },
      ),
    }),
  ],
  {
    ref: 'HealthMaintenanceStartedEvent',
    examples: [
      {
        eventType: 'health.maintenance.started',
        eventId: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
        timestamp: '2026-04-22T02:00:00.000Z',
        data: {
          service: 'payments_acceptance',
          operation: 'account_linking',
          startsAt: '2026-04-22T02:00:00.000Z',
          expectedDurationSeconds: 7200,
          status: 'started',
          message: 'Maintenance window has begun.',
        },
      },
    ],
  },
)

export type HealthMaintenanceStartedEvent = Static<typeof HealthMaintenanceStartedEventSchema>

export const HealthMaintenanceCompletedEventSchema = Type.Intersect(
  [
    MaintenanceEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('health.maintenance.completed', {
        description: 'The type of webhook event.',
        examples: ['health.maintenance.completed'],
      }),
      data: Type.Intersect(
        [
          MaintenanceWindowSchema,
          Type.Object({ status: Type.Optional(Type.Literal('completed')) }),
        ],
        {
          description:
            "Fired when a maintenance window ends normally. The affected service's or operation's effective health status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
        },
      ),
    }),
  ],
  {
    ref: 'HealthMaintenanceCompletedEvent',
    examples: [
      {
        eventType: 'health.maintenance.completed',
        eventId: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
        timestamp: '2026-04-22T04:00:00.000Z',
        data: {
          service: 'payments_acceptance',
          operation: 'account_linking',
          startsAt: '2026-04-22T02:00:00.000Z',
          status: 'completed',
          message: 'Maintenance window has completed.',
        },
      },
    ],
  },
)

export type HealthMaintenanceCompletedEvent = Static<typeof HealthMaintenanceCompletedEventSchema>

export const HealthMaintenanceCanceledEventSchema = Type.Intersect(
  [
    MaintenanceEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('health.maintenance.canceled', {
        description: 'The type of webhook event.',
        examples: ['health.maintenance.canceled'],
      }),
      data: Type.Intersect(
        [MaintenanceWindowSchema, Type.Object({ status: Type.Optional(Type.Literal('canceled')) })],
        {
          description:
            'Fired when a previously scheduled maintenance window is canceled before it starts.',
        },
      ),
    }),
  ],
  {
    ref: 'HealthMaintenanceCanceledEvent',
    examples: [
      {
        eventType: 'health.maintenance.canceled',
        eventId: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
        timestamp: '2026-04-21T18:00:00.000Z',
        data: {
          service: 'payments_acceptance',
          operation: 'account_linking',
          startsAt: '2026-04-22T02:00:00.000Z',
          status: 'canceled',
          message: 'Maintenance window canceled ahead of schedule.',
        },
      },
    ],
  },
)

export type HealthMaintenanceCanceledEvent = Static<typeof HealthMaintenanceCanceledEventSchema>

export const CustomersEventBaseSchema = Type.Object(
  {
    eventId: Type.String({
      format: 'uuid',
      description:
        'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
      examples: ['3a7f8b2e-1c4d-4e9a-b5f6-d8a2c0e7f194'],
    }),
    eventType: Type.String({
      description: 'The type of webhook event.',
      examples: ['customers.customer.deleted'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
      examples: ['2026-04-01T12:00:02Z'],
    }),
  },
  {
    ref: 'CustomersEventBase',
    description: 'Common envelope fields included in every Customers webhook event payload.',
  },
)

export type CustomersEventBase = Static<typeof CustomersEventBaseSchema>

export const CustomersCapabilityChangedEventSchema = Type.Intersect(
  [
    CustomersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('customers.capability.changed', {
        description: 'The type of webhook event.',
        examples: ['customers.capability.changed'],
      }),
      data: Type.Object(
        {
          customerId: CustomerIdSchema,
          capabilities: Type.Array(
            Type.Object(
              { code: CapabilityNameSchema, status: CapabilityStatusSchema },
              {
                description:
                  'A single capability whose status changed. Carries only `{code, status}`.',
                examples: [{ code: 'custodyFiat', status: 'active' }],
              },
            ),
            {
              minItems: 1,
              description: 'The set of capabilities whose status changed in this event.',
              examples: [
                [
                  { code: 'custodyFiat', status: 'inactive' },
                  { code: 'custodyStablecoin', status: 'inactive' },
                  { code: 'transferFiat', status: 'inactive' },
                ],
              ],
            },
          ),
        },
        {
          description:
            'Payload body for the `customers.capability.changed` event. Emitted when the status of a capability changes. Several capabilities may change in a single event, with each change represented by a distinct entry in the `capabilities` array.',
          examples: [
            {
              customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb',
              capabilities: [{ code: 'custodyFiat', status: 'active' }],
            },
          ],
        },
      ),
    }),
  ],
  { ref: 'CustomersCapabilityChangedEvent' },
)

export type CustomersCapabilityChangedEvent = Static<typeof CustomersCapabilityChangedEventSchema>

export const CustomersCustomerDeletedEventSchema = Type.Intersect(
  [
    CustomersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('customers.customer.deleted', {
        description: 'The type of webhook event.',
        examples: ['customers.customer.deleted'],
      }),
      data: Type.Object(
        { customerId: CustomerIdSchema },
        {
          description:
            'Payload body for the `customers.customer.deleted` event. Emitted when the Customer record is deleted; this transition is terminal.',
          examples: [{ customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb' }],
        },
      ),
    }),
  ],
  { ref: 'CustomersCustomerDeletedEvent' },
)

export type CustomersCustomerDeletedEvent = Static<typeof CustomersCustomerDeletedEventSchema>

export const RequirementFieldNameSchema = Type.Union(
  [
    Type.Literal('firstName'),
    Type.Literal('lastName'),
    Type.Literal('dateOfBirth'),
    Type.Literal('ssnLast4'),
    Type.Literal('fullSsn'),
    Type.Literal('addressLine1'),
    Type.Literal('addressLine2'),
    Type.Literal('addressCity'),
    Type.Literal('addressSubdivision'),
    Type.Literal('addressPostalCode'),
    Type.Literal('addressCountryCode'),
    Type.Literal('email'),
    Type.Literal('phoneNumber'),
    Type.Literal('citizenship'),
    Type.Literal('purposeOfAccount'),
    Type.Literal('sourceOfFunds'),
    Type.Literal('employmentStatus'),
    Type.Literal('occupation'),
    Type.Literal('expectedVolume'),
    Type.Literal('tos'),
    Type.Literal('taxAttestation'),
  ],
  {
    ref: 'RequirementFieldName',
    description:
      'Flat camelCase field name of a customer data requirement\n(e.g., `ssnLast4`, `addressCity`).\n',
    examples: ['ssnLast4'],
  },
)

export type RequirementFieldName = Static<typeof RequirementFieldNameSchema>

export const CustomersRequirementChangedEventSchema = Type.Intersect(
  [
    CustomersEventBaseSchema,
    Type.Object({
      eventType: Type.Literal('customers.requirement.changed', {
        description: 'The type of webhook event.',
        examples: ['customers.requirement.changed'],
      }),
      data: Type.Object(
        {
          customerId: CustomerIdSchema,
          requirements: Type.Array(
            Type.Object(
              {
                field: RequirementFieldNameSchema,
                status: Type.Union(
                  [
                    Type.Literal('due'),
                    Type.Literal('past_due'),
                    Type.Literal('pending'),
                    Type.Literal('rejected'),
                    Type.Literal('cleared'),
                  ],
                  {
                    description:
                      'The new status of the requirement after the change. `due`, `past_due`, `pending`, and `rejected` match `RequirementStatus`. `cleared` means verification passed and the requirement no longer appears on `GET /v2/customers/{customerId}`. When `status` is `rejected`, resubmit that field on the Customer.',
                    examples: ['rejected'],
                  },
                ),
                impact: Type.Optional(
                  Type.Array(CapabilityNameSchema, {
                    description:
                      'Capability codes gated by this requirement, sorted alphabetically. Matches `impact` on the corresponding `GET /v2/customers/{customerId}` requirement entry. Omit when `status` is `cleared`.',
                    examples: [['tradeCrypto']],
                  }),
                ),
              },
              {
                description:
                  'A single requirement whose status changed. Carries `{field, status}` and, when the requirement still gates capabilities, `impact`.',
                examples: [{ field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] }],
              },
            ),
            {
              minItems: 1,
              description: 'The set of requirements whose status changed in this event.',
              examples: [
                [
                  { field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] },
                  { field: 'ssnLast4', status: 'cleared' },
                ],
              ],
            },
          ),
        },
        {
          description:
            'Payload body for the `customers.requirement.changed` event. Emitted when the status of one or more requirements changes. Several requirements may change in a single event, with each change represented by a distinct entry in the `requirements` array.',
          examples: [
            {
              customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb',
              requirements: [
                { field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] },
                { field: 'ssnLast4', status: 'cleared' },
              ],
            },
          ],
        },
      ),
    }),
  ],
  { ref: 'CustomersRequirementChangedEvent' },
)

export type CustomersRequirementChangedEvent = Static<typeof CustomersRequirementChangedEventSchema>

export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, maxLength: 128 })),
)
export const XWalletAuthParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndUserUserIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' })),
)
export const ProjectIDOptionalParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
    }),
  ),
)
export const XWalletAuthOptionalParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XDeveloperAuthParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PolicyGroupTypeParamsSchema = resolver(toStandardSchemaV1(PolicyGroupTypeSchema))
export const OnrampPartnerIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
    }),
  ),
)
export const WebhookSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const Hook0SignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeyAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'A JWT signed using your CDP API Key Secret, encoded in base64. Refer to the [Generate Bearer Token](https://docs.cdp.coinbase.com/api-reference/v2/authentication#2-generate-bearer-token) section of our Authentication docs for information on how to generate your Bearer Token.',
}
export const EndUserAuthSecurityScheme = {
  'x-audience': 'public',
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    "A JWT signed using the developer's own JWT private key (in the case of JWT authentication), or an end user JWT signed by CDP, encoded in base64. This is used for End User Account APIs.",
}
export const UnauthenticatedSecurityScheme = {
  'x-audience': 'public',
  type: 'http',
  scheme: 'none',
  description:
    'This security scheme is used for APIs that do not require authentication, such as End User Auth flows used to initiate authentication or public, read-only endpoints.',
}
export const WebhookSignatureSecurityScheme = {
  'x-audience': 'public',
  type: 'apiKey',
  in: 'header',
  name: 'X-Webhook-Signature',
  description:
    'HMAC-SHA256 signature supplied on every webhook delivery. The signature is computed from the raw request body using the webhook secret supplied during creation of the webhook subscription.\n\nWebhook receivers can cryptographically verify this header before processing the event to ensure the authenticity of the webhook delivery.\n\nRefer to [the verify signatures documentation](https://docs.cdp.coinbase.com/webhooks/verify-signatures) to learn details about the full payload and the exact verification algorithm.\n\n`X-Hook0-Signature` is deprecated and will eventually be removed. Use `X-Webhook-Signature` going forward. Both headers are sent with identical values and use the same verification algorithm and webhook secret.\n\nThis scheme applies to webhook delivery (outbound POSTs from CDP to your endpoint), not to inbound CDP API requests.',
}

export const IdempotencyErrorResponse = {
  description: 'Idempotency key conflict.',
  'x-error-types': ['idempotency_error'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { idempotency_error: { $ref: '#/components/examples/IdempotencyError' } },
    },
  },
}
export const EndpointUnavailableErrorResponse = {
  description:
    'The endpoint cannot serve the request right now, either because the API is in an unintended outage (`service_unavailable` — dependency failure, deploy issue) or because an operator has intentionally disabled this specific endpoint via a kill switch (`endpoint_unavailable`). Clients should dispatch on `errorType`: `service_unavailable` is typically transient and safe to retry, while `endpoint_unavailable` may persist until an operator re-enables the endpoint.',
  'x-error-types': ['service_unavailable', 'endpoint_unavailable'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        service_unavailable: {
          $ref: '#/components/examples/EndpointUnavailableServiceUnavailable',
        },
        endpoint_unavailable: { $ref: '#/components/examples/EndpointUnavailable' },
      },
    },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Unauthorized.',
  'x-error-types': ['unauthorized'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { unauthorized: { $ref: '#/components/examples/Unauthorized' } },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'User forbidden from performing the action.',
  'x-error-types': ['forbidden'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { forbidden: { $ref: '#/components/examples/Forbidden' } },
    },
  },
}
export const RateLimitExceededResponse = {
  description: 'Rate limit exceeded.',
  'x-error-types': ['rate_limit_exceeded'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { rate_limit_exceeded: { $ref: '#/components/examples/RateLimitExceeded' } },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal server error.',
  'x-error-types': ['internal_server_error'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { internal_server_error: { $ref: '#/components/examples/InternalServerError' } },
    },
  },
}
export const BadGatewayErrorResponse = {
  description: 'Bad gateway.',
  'x-error-types': ['bad_gateway'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { bad_gateway: { $ref: '#/components/examples/BadGateway' } },
    },
  },
}
export const ServiceUnavailableErrorResponse = {
  description: 'Service unavailable.',
  'x-error-types': ['service_unavailable'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { service_unavailable: { $ref: '#/components/examples/ServiceUnavailable' } },
    },
  },
}
export const PaymentRequiredResponse = {
  description: 'Payment is required to complete this operation.',
  headers: {
    'PAYMENT-REQUIRED': {
      description:
        'Base64-encoded (RFC 4648), x402-compliant, description of the networks, assets, and amounts that will be accepted for payment.',
      schema: resolver(toStandardSchemaV1(Type.String())),
      example:
        'eyJ4NDAyVmVyc2lvbiI6MiwiZXJyb3IiOiJQQVlNRU5ULVNJR05BVFVSRSBoZWFkZXIgaXMgcmVxdWlyZWQiLCJyZXNvdXJjZSI6eyJ1cmwiOiJodHRwczovL2FwaS5leGFtcGxlLmNvbS9wcmVtaXVtLWRhdGEiLCJkZXNjcmlwdGlvbiI6IkFjY2VzcyB0byBwcmVtaXVtIG1hcmtldCBkYXRhIiwibWltZVR5cGUiOiJhcHBsaWNhdGlvbi9qc29uIn0sImFjY2VwdHMiOlt7InNjaGVtZSI6ImV4YWN0IiwibmV0d29yayI6ImVpcDE1NTo4NDUzMiIsImFtb3VudCI6IjEwMDAwIiwiYXNzZXQiOiIweDAzNkNiRDUzODQyYzU0MjY2MzRlNzkyOTU0MWVDMjMxOGYzZENGN2UiLCJwYXlUbyI6IjB4MjA5NjkzQmM2YWZjMEM1MzI4YkEzNkZhRjAzQzUxNEVGMzEyMjg3QyIsIm1heFRpbWVvdXRTZWNvbmRzIjo2MCwiZXh0cmEiOnsibmFtZSI6IlVTREMiLCJ2ZXJzaW9uIjoiMiJ9fV19',
    },
  },
  'x-error-types': ['payment_required'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { payment_required: { $ref: '#/components/examples/PaymentRequired' } },
    },
  },
}
export const AlreadyExistsErrorResponse = {
  description: 'The resource already exists.',
  'x-error-types': ['already_exists'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        idempotency_key_already_exists: {
          $ref: '#/components/examples/IdempotencyKeyAlreadyExists',
        },
      },
    },
  },
}
export const PaymentMethodRequiredErrorResponse = {
  description: 'A payment method is required to complete this operation.',
  'x-error-types': ['payment_method_required'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        payment_method_required: { $ref: '#/components/examples/PaymentMethodRequired' },
      },
    },
  },
}
export const DelegationForbiddenErrorResponse = {
  description:
    'The request was rejected due to a delegation issue. The errorType field indicates the specific reason.',
  'x-error-types': [
    'forbidden',
    'delegation_not_found',
    'delegation_expired',
    'delegation_revoked',
    'delegation_not_authorized',
    'delegation_not_enabled',
  ],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        forbidden: { $ref: '#/components/examples/DelegationForbiddenForbidden' },
        delegation_not_found: { $ref: '#/components/examples/DelegationNotFound' },
        delegation_expired: { $ref: '#/components/examples/DelegationExpired' },
        delegation_revoked: { $ref: '#/components/examples/DelegationRevoked' },
        delegation_not_authorized: { $ref: '#/components/examples/DelegationNotAuthorized' },
        delegation_not_enabled: { $ref: '#/components/examples/DelegationNotEnabled' },
      },
    },
  },
}
export const TimedOutErrorResponse = {
  description: 'The request timed out.',
  'x-error-types': ['timed_out'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { timed_out: { $ref: '#/components/examples/TimedOut' } },
    },
  },
}
export const InvalidSQLQueryErrorResponse = {
  description: 'The underlying SQL string is invalid.',
  'x-error-types': ['invalid_sql_query'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        unsupported_query: { $ref: '#/components/examples/UnsupportedQuery' },
        invalid_sql: { $ref: '#/components/examples/InvalidSql' },
        query_too_long: { $ref: '#/components/examples/QueryTooLong' },
      },
    },
  },
}
export const ClientClosedRequestErrorResponse = {
  description: 'The client closed the connection before the server could send a response.',
  'x-error-types': ['client_closed_request'],
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: { client_closed_request: { $ref: '#/components/examples/ClientClosedRequest' } },
    },
  },
}
export const X402VerifyResponseResponse = {
  description: 'Successfully verified payment on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            isValid: Type.Boolean({
              description: 'Indicates whether the payment is valid.',
              examples: [false],
            }),
            invalidReason: Type.Optional(X402VerifyInvalidReasonSchema),
            invalidMessage: Type.Optional(
              Type.String({
                description: 'The message describing the invalid reason.',
                examples: ['Insufficient funds'],
              }),
            ),
            payer: BlockchainAddressSchema,
            extra: Type.Optional(
              Type.Any({
                description:
                  'Optional scheme-specific verify metadata returned by the facilitator.',
                examples: [{}],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const X402VerifyInvalidErrorResponse = {
  description: 'Invalid payment verification on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(X402VerifyPaymentRejectionSchema)),
      examples: {
        invalid_verification: {
          value: {
            isValid: false,
            invalidReason: 'insufficient_funds',
            invalidMessage: 'Insufficient funds',
            payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          },
        },
      },
    },
  },
}
export const X402SettleResponseResponse = {
  description: 'Successfully settled payment on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            success: Type.Boolean({
              description: 'Indicates whether the payment settlement is successful.',
              examples: [false],
            }),
            errorReason: Type.Optional(X402SettleErrorReasonSchema),
            errorMessage: Type.Optional(
              Type.String({
                description: 'The message describing the error reason.',
                examples: ['Insufficient funds'],
              }),
            ),
            payer: BlockchainAddressSchema,
            transaction: Type.String({
              pattern: '^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$',
              description:
                'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
              examples: ['0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9'],
            }),
            network: Type.String({
              description: 'The network where the settlement occurred.',
              examples: ['base'],
            }),
            amount: Type.Optional(
              Type.String({
                description: 'The amount that was settled, in atomic units.',
                examples: ['1000000'],
              }),
            ),
            extra: Type.Optional(
              Type.Any({
                description:
                  'Optional scheme-specific success metadata returned by the facilitator.',
                examples: [
                  {
                    chargedAmount: '1000000',
                    channelState: {
                      channelId:
                        '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
                      balance: '9000000',
                      totalClaimed: '1000000',
                      withdrawRequestedAt: 0,
                      refundNonce: '0',
                    },
                    voucherState: {
                      signedMaxClaimable: '1000000',
                      signature:
                        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
                    },
                  },
                ],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const X402SettleErrorResponse = {
  description: 'Unsuccessful payment settlement on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(X402SettlePaymentRejectionSchema)),
      examples: {
        unsuccessful_settlement: {
          value: {
            success: false,
            errorReason: 'insufficient_funds',
            errorMessage: 'Insufficient funds',
            payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          },
        },
      },
    },
  },
}
export const X402SupportedPaymentKindsResponseResponse = {
  description: 'Successfully retrieved supported payment kinds for the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            kinds: Type.Array(X402SupportedPaymentKindSchema, {
              description: 'The list of supported payment kinds.',
              examples: [
                [
                  { x402Version: 2, scheme: 'exact', network: 'eip155:8453' },
                  { x402Version: 2, scheme: 'exact', network: 'eip155:84532' },
                  { x402Version: 2, scheme: 'exact', network: 'eip155:137' },
                  { x402Version: 2, scheme: 'exact', network: 'eip155:42161' },
                  { x402Version: 2, scheme: 'exact', network: 'eip155:480' },
                  { x402Version: 2, scheme: 'exact', network: 'eip155:143' },
                  {
                    x402Version: 2,
                    scheme: 'exact',
                    network: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
                    extra: {
                      feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                      transactionVersions: [0],
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'exact',
                    network: 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
                    extra: {
                      feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                      transactionVersions: [0],
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'upto',
                    network: 'eip155:8453',
                    extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                  },
                  {
                    x402Version: 2,
                    scheme: 'upto',
                    network: 'eip155:84532',
                    extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                  },
                  {
                    x402Version: 2,
                    scheme: 'upto',
                    network: 'eip155:137',
                    extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                  },
                  {
                    x402Version: 2,
                    scheme: 'upto',
                    network: 'eip155:42161',
                    extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                  },
                  {
                    x402Version: 2,
                    scheme: 'upto',
                    network: 'eip155:480',
                    extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                  },
                  {
                    x402Version: 2,
                    scheme: 'upto',
                    network: 'eip155:143',
                    extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                  },
                  {
                    x402Version: 2,
                    scheme: 'batch-settlement',
                    network: 'eip155:8453',
                    extra: {
                      receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                      delegatedRefund: true,
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'batch-settlement',
                    network: 'eip155:84532',
                    extra: {
                      receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                      delegatedRefund: true,
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'batch-settlement',
                    network: 'eip155:137',
                    extra: {
                      receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                      delegatedRefund: true,
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'batch-settlement',
                    network: 'eip155:42161',
                    extra: {
                      receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                      delegatedRefund: true,
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'batch-settlement',
                    network: 'eip155:480',
                    extra: {
                      receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                      delegatedRefund: true,
                    },
                  },
                  {
                    x402Version: 2,
                    scheme: 'batch-settlement',
                    network: 'eip155:143',
                    extra: {
                      receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                      delegatedRefund: true,
                    },
                  },
                  { x402Version: 1, scheme: 'exact', network: 'base' },
                  { x402Version: 1, scheme: 'exact', network: 'base-sepolia' },
                  {
                    x402Version: 1,
                    scheme: 'exact',
                    network: 'solana',
                    extra: {
                      feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                      transactionVersions: [0],
                    },
                  },
                  {
                    x402Version: 1,
                    scheme: 'exact',
                    network: 'solana-devnet',
                    extra: {
                      feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                      transactionVersions: [0],
                    },
                  },
                ],
              ],
            }),
            extensions: Type.Array(Type.String(), {
              description: 'The list of supported x402 extensions.',
              examples: [['bazaar', 'builder-code', 'eip2612GasSponsoring']],
            }),
            signers: Type.Record(Type.String(), Type.Array(Type.String()), {
              description:
                'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
              examples: [
                {
                  'eip155:*': [
                    '0x8F5cB67B49555E614892b7233CFdDEBFB746E531',
                    '0x67B9CE703d9ce658d7C4ac3c289cEa112fE662Af',
                    '0x68A96F41ff1e9F2E7b591A931A4AD224e7C07863',
                    '0x97AcCe27D5069544480BDe0F04D9F47d7422a016',
                    '0xa32cCda98ba7529705a059Bd2d213Da8de10d101',
                  ],
                  'solana:*': [
                    'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                    'BFK9TLC3edb13K6v4YyH3DwPb5DSUpkWvb7XnqCL9b4F',
                    'D6ZhtNQ5nT9ZnTHUbqXZsTx5MH2rPFiBBggX4hY1WePM',
                    'GVJJ7rdGiXr5xaYbRwRbjfaJL7fmwRygFi1H6aGqDveb',
                    'Hc3sdEAsCGQcpgfivywog9uwtk8gUBUZgsxdME1EJy88',
                  ],
                },
              ],
            }),
          }),
        ),
      ),
    },
  },
}

export const IdempotencyErrorExample = {
  value: {
    errorType: 'idempotency_error',
    errorMessage:
      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
  },
}
export const EndpointUnavailableServiceUnavailableExample = {
  summary: 'API-wide outage',
  value: {
    errorType: 'service_unavailable',
    errorMessage: 'Service unavailable. Please try again later.',
  },
}
export const EndpointUnavailableExample = {
  summary: 'Endpoint disabled by operator',
  value: {
    errorType: 'endpoint_unavailable',
    errorMessage: 'This endpoint is temporarily unavailable. Please try again later.',
  },
}
export const UnauthorizedExample = {
  value: { errorType: 'unauthorized', errorMessage: 'The request is not properly authenticated.' },
}
export const ForbiddenExample = {
  value: { errorType: 'forbidden', errorMessage: 'User forbidden from performing the action.' },
}
export const RateLimitExceededExample = {
  value: { errorType: 'rate_limit_exceeded', errorMessage: 'Rate limit exceeded.' },
}
export const InternalServerErrorExample = {
  value: {
    errorType: 'internal_server_error',
    errorMessage: 'An internal server error occurred. Please try again later.',
  },
}
export const BadGatewayExample = {
  value: { errorType: 'bad_gateway', errorMessage: 'Bad gateway. Please try again later.' },
}
export const ServiceUnavailableExample = {
  value: {
    errorType: 'service_unavailable',
    errorMessage: 'Service unavailable. Please try again later.',
  },
}
export const ListTransfersResponseExample = {
  summary: 'Page containing a regular and an FX (completed) transfer',
  value: {
    transfers: [
      {
        transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        status: 'quoted',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
        target: {
          address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          network: 'base',
          asset: 'usdc',
        },
        sourceAmount: '103.50',
        sourceAsset: 'usd',
        targetAmount: '100.00',
        targetAsset: 'usdc',
        exchangeRate: { sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' },
        fees: [
          { type: 'bank', amount: '2.50', asset: 'usd' },
          { type: 'conversion', amount: '1.00', asset: 'usd' },
        ],
        expiresAt: '2023-10-08T14:45:00Z',
        createdAt: '2023-10-08T14:30:00Z',
        updatedAt: '2023-10-08T14:30:00Z',
        metadata: { invoiceId: '12345', reference: 'Payment for invoice #12345' },
      },
      {
        transferId: 'transfer_bf3948c1-ab57-5gf8-cde3-ddd33e046225',
        status: 'completed',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        target: { accountId: 'account_bf3948c1-ab57-5af8-cde3-ddd33e046225', asset: 'eur' },
        sourceAmount: '100.00',
        sourceAsset: 'usdc',
        targetAmount: '85.02',
        targetAsset: 'eur',
        exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.8502' },
        fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
        estimate: {
          exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
          targetAmount: '85.00',
          targetAsset: 'eur',
          fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
          estimatedAt: '2023-10-08T14:30:00Z',
        },
        completedAt: '2023-10-08T14:31:05Z',
        createdAt: '2023-10-08T14:30:00Z',
        updatedAt: '2023-10-08T14:31:05Z',
      },
    ],
  },
}
export const RegularTransferQuotedExample = {
  summary: 'Regular transfer in quoted state (USD → USDC at 1:1)',
  value: {
    transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
    status: 'quoted',
    source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
    target: {
      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
      network: 'base',
      asset: 'usdc',
    },
    sourceAmount: '103.50',
    sourceAsset: 'usd',
    targetAmount: '100.00',
    targetAsset: 'usdc',
    exchangeRate: { sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' },
    fees: [
      { type: 'bank', amount: '2.50', asset: 'usd' },
      { type: 'conversion', amount: '1.00', asset: 'usd' },
    ],
    expiresAt: '2023-10-08T14:45:00Z',
    createdAt: '2023-10-08T14:30:00Z',
    updatedAt: '2023-10-08T14:30:00Z',
    metadata: { invoiceId: '12345', reference: 'Payment for invoice #12345' },
  },
}
export const FxTransferQuotedExample = {
  summary: 'Trade-backed FX transfer in quoted state (USDC → EUR)',
  value: {
    transferId: 'transfer_bf3948c1-ab57-5gf8-cde3-ddd33e046225',
    status: 'quoted',
    source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
    target: { accountId: 'account_bf3948c1-ab57-5af8-cde3-ddd33e046225', asset: 'eur' },
    sourceAmount: '100.00',
    sourceAsset: 'usdc',
    estimate: {
      exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
      targetAmount: '85.00',
      targetAsset: 'eur',
      fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
      estimatedAt: '2023-10-08T14:30:00Z',
    },
    expiresAt: '2023-10-08T14:30:10Z',
    createdAt: '2023-10-08T14:30:00Z',
    updatedAt: '2023-10-08T14:30:00Z',
  },
}
export const FxTransferCompletedExample = {
  summary:
    'Trade-backed FX transfer in completed state (top-level actuals + immutable estimate snapshot)',
  value: {
    transferId: 'transfer_bf3948c1-ab57-5gf8-cde3-ddd33e046225',
    status: 'completed',
    source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
    target: { accountId: 'account_bf3948c1-ab57-5af8-cde3-ddd33e046225', asset: 'eur' },
    sourceAmount: '100.00',
    sourceAsset: 'usdc',
    targetAmount: '85.02',
    targetAsset: 'eur',
    exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.8502' },
    fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
    estimate: {
      exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
      targetAmount: '85.00',
      targetAsset: 'eur',
      fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
      estimatedAt: '2023-10-08T14:30:00Z',
    },
    completedAt: '2023-10-08T14:31:05Z',
    createdAt: '2023-10-08T14:30:00Z',
    updatedAt: '2023-10-08T14:31:05Z',
  },
}
export const PaymentRequiredExample = {
  value: {
    errorType: 'payment_required',
    errorMessage: 'An x402 payment is required to access the requested resource.',
  },
}
export const IdempotencyKeyAlreadyExistsExample = {
  value: {
    errorType: 'already_exists',
    errorMessage: 'Another request with the same idempotency key is currently processing.',
  },
}
export const PaymentMethodRequiredExample = {
  value: {
    errorType: 'payment_method_required',
    errorMessage:
      'A valid payment method is required to complete this operation. Please add a payment method to your account at https://portal.cdp.coinbase.com.',
  },
}
export const DelegationForbiddenForbiddenExample = {
  value: {
    errorType: 'forbidden',
    errorMessage: 'Unable to complete the requested signing or sending operation for this address.',
  },
}
export const DelegationNotFoundExample = {
  value: {
    errorType: 'delegation_not_found',
    errorMessage:
      'Unable to complete this operation. No active delegation grant was found. Create a delegation for this operation and try again.',
  },
}
export const DelegationExpiredExample = {
  value: {
    errorType: 'delegation_expired',
    errorMessage:
      'The delegation grant has expired. Create a new delegation grant and retry the request.',
  },
}
export const DelegationRevokedExample = {
  value: {
    errorType: 'delegation_revoked',
    errorMessage: 'The delegation grant has been revoked. Please create a new delegation.',
  },
}
export const DelegationNotAuthorizedExample = {
  value: {
    errorType: 'delegation_not_authorized',
    errorMessage: 'The delegation grant does not authorize this operation.',
  },
}
export const DelegationNotEnabledExample = {
  value: {
    errorType: 'delegation_not_enabled',
    errorMessage: 'Delegated signing is not enabled for this project.',
  },
}
export const TimedOutExample = {
  value: {
    errorType: 'timed_out',
    errorMessage: 'The request timed out because the server did not respond in time.',
  },
}
export const UnsupportedQueryExample = {
  value: { errorType: 'invalid_sql_query', errorMessage: 'INSERTs are not supported.' },
}
export const InvalidSqlExample = {
  value: {
    errorType: 'invalid_sql_query',
    errorMessage: "SQL syntax error: Invalid table name 'invalid_table'.",
  },
}
export const QueryTooLongExample = {
  value: {
    errorType: 'invalid_sql_query',
    errorMessage: 'Query exceeds maximum length of 10,000 characters.',
  },
}
export const ClientClosedRequestExample = {
  value: {
    errorType: 'client_closed_request',
    errorMessage: 'The client closed the request before the server could send a response.',
  },
}
