import { t } from 'elysia'

export const AccountTypeSchema = t.UnionEnum(['prime', 'business', 'cdp'], {
  example: 'prime',
  description:
    'The type of the Account.\n\n- `prime`: a linked Coinbase Prime account.\n- `business`: a linked Coinbase Business account.\n- `cdp`: a CDP-native account created via this API. Used for accounts created on\n  behalf of an Entity and for Customer-owned accounts.',
  default: undefined,
})

export const AccountIdSchema = t.String({
  pattern: '^account_[a-f0-9\\-]{36}$',
  example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
  description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
})

export const OwnerSchema = t.String({
  pattern: '^(entity|customer)_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  example: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
  description:
    'The Owner ID of the Account.\n\nOwner IDs are UUIDs prefixed with the Owner Type as follows:\n\n* **Entity**: `entity_` - If the Owner is your Entity, e.g. `entity_af2937b0-9846-4fe7-bfe9-ccc22d935114`.\n\n* **Customer**: `customer_` - If the Owner is one of your Customers,\n  e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`. Customer ownership requires the\n  Customer to have the `custodyCrypto`, `custodyFiat`, and `custodyStablecoin`\n  capabilities enabled.',
})

export const AccountNameSchema = t.String({
  pattern: '^[a-zA-Z0-9 -]{1,64}$',
  maxLength: 64,
  example: 'My Business Account',
  description:
    'An optional name for the account. Must be 1-64 characters and can only contain alphanumeric characters, hyphens, and spaces.',
})

export const AccountSchema = t.Object({
  accountId: AccountIdSchema,
  type: AccountTypeSchema,
  owner: OwnerSchema,
  name: t.Optional(AccountNameSchema),
  createdAt: t.Date({
    example: '2023-10-08T14:30:00Z',
    description: 'The timestamp when the account was created.',
  }),
  updatedAt: t.Date({
    example: '2023-10-08T14:30:00Z',
    description: 'The timestamp when the account was last updated.',
  }),
})

export const ListResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      example: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      description: 'The token for the next page of items, if any.',
    }),
  ),
})

export const ErrorTypeSchema = t.UnionEnum(
  [
    'already_exists',
    'authorization_expired',
    'bad_gateway',
    'capture_expired',
    'client_closed_request',
    'customer_not_authorized',
    'endpoint_unavailable',
    'faucet_limit_exceeded',
    'forbidden',
    'idempotency_error',
    'incompatible_event_types',
    'internal_server_error',
    'invalid_request',
    'invalid_webhook_headers',
    'invalid_webhook_url',
    'invalid_sql_query',
    'invalid_signature',
    'malformed_transaction',
    'not_found',
    'operation_in_progress',
    'payment_method_required',
    'payment_required',
    'settlement_failed',
    'rate_limit_exceeded',
    'request_canceled',
    'service_unavailable',
    'subscription_limit_exceeded',
    'timed_out',
    'unauthorized',
    'unsupported_tos_language',
    'policy_violation',
    'policy_in_use',
    'account_limit_exceeded',
    'network_not_tradable',
    'guest_permission_denied',
    'guest_region_forbidden',
    'guest_transaction_limit',
    'guest_transaction_count',
    'phone_number_verification_expired',
    'otp_verification_code_invalid',
    'otp_verification_destination_mismatch',
    'otp_verification_expired',
    'otp_verification_invalid',
    'otp_verification_not_found',
    'otp_verification_required',
    'document_verification_failed',
    'recipient_allowlist_violation',
    'recipient_allowlist_pending',
    'refund_expired',
    'travel_rules_recipient_violation',
    'source_account_invalid',
    'target_account_invalid',
    'source_account_not_found',
    'target_account_not_found',
    'source_asset_not_supported',
    'target_asset_not_supported',
    'target_email_invalid',
    'target_onchain_address_invalid',
    'transfer_amount_invalid',
    'transfer_asset_not_supported',
    'transfer_quote_expired',
    'insufficient_balance',
    'metadata_too_many_entries',
    'metadata_key_too_long',
    'metadata_value_too_long',
    'travel_rules_field_missing',
    'asset_mismatch',
    'mfa_already_enrolled',
    'mfa_invalid_code',
    'mfa_challenge_not_found',
    'mfa_flow_expired',
    'mfa_required',
    'mfa_not_enrolled',
    'order_quote_expired',
    'order_already_filled',
    'order_already_canceled',
    'account_not_ready',
    'insufficient_liquidity',
    'insufficient_allowance',
    'transaction_simulation_failed',
    'delegation_not_found',
    'delegation_expired',
    'delegation_revoked',
    'delegation_not_authorized',
    'delegation_not_enabled',
    'network_mismatch',
    'already_enabled',
    'payment_session_already_canceled',
    'payment_session_already_authorized',
    'payment_session_action_pending',
    'no_capturable_balance',
    'no_voidable_balance',
    'no_refundable_balance',
    'entity_not_configured_for_payment_acceptance',
    'entity_not_configured_for_top_up',
    'daily_transaction_limit_exceeded',
    'daily_amount_limit_exceeded',
    'stale_attestation',
    'moderation_rejected',
    'mandate_action_pending',
    'mandate_policy_violation',
    'mandate_expired',
    'mandate_canceled',
    'mandate_revoked',
    'mandate_invalid_status',
    'policy_not_applicable',
  ],
  {
    example: 'invalid_request',
    description:
      'The code that indicates the type of error that occurred. These error codes can be used to determine how to handle the error.',
    default: undefined,
  },
)

export const UrlSchema = t.String({
  format: 'uri',
  pattern: '^https?://.*$',
  minLength: 11,
  maxLength: 2048,
  example: 'https://example.com',
  description: 'A valid HTTP or HTTPS URL.',
})

export const CapabilityNameSchema = t.UnionEnum(
  [
    'custodyCrypto',
    'custodyFiat',
    'custodyStablecoin',
    'tradeCrypto',
    'tradeStablecoin',
    'transferCrypto',
    'transferFiat',
    'transferStablecoin',
  ],
  {
    example: 'custodyCrypto',
    description:
      'The name of a capability. Capabilities represent granular functional permissions\nthat determine what actions a customer can perform. Each capability must be\nexplicitly requested before use.\n',
    default: undefined,
  },
)

export const ErrorSchema = t.Object(
  {
    errorType: ErrorTypeSchema,
    errorMessage: t.String({
      example: 'Unable to create EVM account',
      description: 'The error message.',
    }),
    correlationId: t.Optional(
      t.String({
        example: '41deb8d59a9dc9a7-IAD',
        description:
          'A unique identifier for the request that generated the error. This can be used to help debug issues with the API.',
      }),
    ),
    errorLink: t.Optional(UrlSchema),
    unauthorizedCapabilities: t.Optional(
      t.Array(CapabilityNameSchema, {
        description:
          "The capability code(s) that were not authorized for the customer on\nthis request. Present only when `errorType` is\n`customer_not_authorized`; absent for every other error type.\n\nUse this list to render onboarding UX for the listed capabilities, or\nfetch `GET /v2/customers/{customerId}` and inspect each entry's\n`status` / `requirements` to discover what (if anything) can be\nsubmitted to resolve the block.\n",
      }),
    ),
  },
  {
    example: {
      errorType: 'invalid_request',
      errorMessage: 'Invalid request.',
      correlationId: '41deb8d59a9dc9a7-IAD',
      errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
    },
    description:
      'An error response including the code for the type of error and a human-readable message describing the error.',
  },
)

export const ComplianceSchema = t.Object(
  {
    requesterIpAddress: t.Optional(
      t.String({
        example: '203.0.113.42',
        description:
          'IPv4 or IPv6 address of the individual (i.e., end-customer) that\ninitiated this request. NOT the IP of the partner server making the\nAPI call.\n',
        writeOnly: true,
      }),
    ),
  },
  {
    example: { requesterIpAddress: '203.0.113.42' },
    description:
      'Compliance context for a request. Carries per-request compliance signals,\nsuch as the IP address of the individual (i.e., end-customer) that\ninitiated the request.\n\nThis object is request-only — it is never echoed back in responses.\nInner fields are write-only.\n',
  },
)

export const CreateAccountRequestSchema = t.Object({
  owner: t.Optional(OwnerSchema),
  name: t.Optional(AccountNameSchema),
  compliance: t.Optional(ComplianceSchema),
})

export const AccountPolicyIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '123e4567-e89b-12d3-a456-426614174000',
  description: 'The ID of an account-scoped policy.',
})

export const AppliedAccountPolicySchema = t.Object(
  { accountId: AccountIdSchema, accountPolicyId: t.Optional(AccountPolicyIdSchema) },
  {
    description:
      'The policy applied to an account, if any. `accountPolicyId` is omitted when no policy is applied.',
  },
)

export const UpdateAccountPolicyRequestSchema = t.Object(
  { accountPolicyId: AccountPolicyIdSchema },
  { description: 'The request body to apply a policy to an account.' },
)

export const AccountPolicySchema = t.Object(
  { accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema },
  { description: 'The policy applied to an account.' },
)

export const AssetSchema = t.String({
  minLength: 1,
  maxLength: 42,
  example: 'usd',
  description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
})

export const AssetTypeSchema = t.UnionEnum(['fiat', 'crypto'], {
  example: 'crypto',
  description: 'The type of the asset.',
  default: undefined,
})

export const BalancesAssetSchema = t.Object(
  {
    symbol: AssetSchema,
    type: AssetTypeSchema,
    name: t.String({ description: 'The name of the asset.' }),
    decimals: t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of decimals (i.e. significant digits to the right of the decimal point) supported for the asset.',
    }),
  },
  {
    example: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
    description: 'An asset, e.g. fiat or crypto.',
  },
)

export const AmountDetailSchema = t.Object(
  {
    available: t.String({
      example: '2.5',
      description: 'The amount that is currently available to be used.',
    }),
    total: t.String({
      example: '3.0',
      description: 'The total amount, including the amount that is currently on hold.',
    }),
  },
  { description: 'Available and total amounts for a specific currency.' },
)

export const BalanceSchema = t.Object(
  {
    asset: BalancesAssetSchema,
    amount: t.Record(t.String(), AmountDetailSchema, {
      description:
        'Amount details denominated in different assets. \n- The keys represent the asset symbols (e.g., "btc", "usd"), - Each value contains available and total amounts. - There will always be an entry for the asset specified in the `asset` field.',
    }),
  },
  {
    example: {
      asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
      amount: {
        btc: { available: '2.5', total: '3.0' },
        usd: { available: '252705.4', total: '303246.48' },
      },
    },
    description: 'A balance of an asset.',
  },
)

export const BalancesSchema = t.Object(
  {
    balances: t.Array(BalanceSchema, {
      example: [
        {
          asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
          amount: {
            btc: { available: '2.5', total: '3.0' },
            usd: { available: '252705.4', total: '303246.48' },
          },
        },
      ],
      description: 'The list of balances.',
    }),
  },
  {
    example: {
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
    description: 'A list of balances for an account.',
  },
)

export const CustomerIdSchema = t.String({
  pattern: '^customer_[a-f0-9\\-]{36}$',
  example: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
  description: 'The ID of the Customer, which is a UUID prefixed by `customer_`.',
})

export const CustomerTypeSchema = t.Literal('individual', {
  example: 'individual',
  description: 'The type of the customer. Required on create; accepted but ignored on update.\n',
})

export const CapabilityStatusSchema = t.UnionEnum(
  ['unrequested', 'pending', 'active', 'inactive'],
  {
    example: 'active',
    description:
      'The status of a capability. Based on recoverability:\n- `unrequested`: Capability has not been requested by the customer\n- `pending`: Customer can take action to resolve (requirements `due` or `rejected`)\n- `active`: Capability is enabled and can be used\n- `inactive`: Permanently blocked - no customer action possible\n',
    default: undefined,
  },
)

export const CapabilitySchema = t.Object(
  {
    requested: t.Boolean({
      example: true,
      description: 'Whether the customer has explicitly requested this capability.',
    }),
    status: CapabilityStatusSchema,
  },
  {
    description:
      'The current state of a capability for a customer. The `status` field is always\npresent. When `requested` is `false`, the status will be `unrequested`.\n',
  },
)

export const CapabilitiesMapSchema = t.Object(
  {
    custodyCrypto: t.Optional(CapabilitySchema),
    custodyFiat: t.Optional(CapabilitySchema),
    custodyStablecoin: t.Optional(CapabilitySchema),
    tradeCrypto: t.Optional(CapabilitySchema),
    tradeStablecoin: t.Optional(CapabilitySchema),
    transferCrypto: t.Optional(CapabilitySchema),
    transferFiat: t.Optional(CapabilitySchema),
    transferStablecoin: t.Optional(CapabilitySchema),
  },
  {
    example: {
      custodyCrypto: { requested: true, status: 'active' },
      custodyFiat: { requested: false, status: 'unrequested' },
      custodyStablecoin: { requested: false, status: 'unrequested' },
      tradeCrypto: { requested: false, status: 'unrequested' },
      tradeStablecoin: { requested: false, status: 'unrequested' },
      transferCrypto: { requested: true, status: 'active' },
      transferFiat: { requested: false, status: 'unrequested' },
      transferStablecoin: { requested: false, status: 'unrequested' },
    },
    description:
      'The current state of each capability for a Customer. Each capability shows\nwhether it has been requested and its current status.\n',
  },
)

export const RequirementStatusSchema = t.UnionEnum(['due', 'past_due', 'pending', 'rejected'], {
  example: 'due',
  description:
    'The current status of a requirement:\n- `due`: Must be submitted and no set deadline has passed\n- `past_due`: Must be submitted and a set deadline has passed\n- `pending`: Submitted, awaiting verification\n- `rejected`: Verification failed - customer must resubmit\n\nFor a Terms of Service requirement, `past_due` applies if any unaccepted\nversion has a deadline set in the past. Otherwise the status is `due`,\nincluding when a version has no deadline and requires immediate acceptance,\nor when every set deadline is in the future and acceptance is in grace.\n\nWhen verification passes, the requirement disappears from the response entirely.\n',
  default: undefined,
})

export const TosVersionIdSchema = t.String({
  minLength: 1,
  maxLength: 64,
  example: 'us_individual_2026-05-29',
  description:
    'Stable, opaque identifier for a specific Terms of Service version\n(for example, `us_individual_2026-05-29`). The same identifier is\nsurfaced on `Customer.requirements.tos.tosVersions[].versionId` (the\nversions a Customer still needs to accept) and on\n`Customer.tosAcceptances[].versionId` (the versions the Customer has\naccepted). Treat the value as opaque and submit it verbatim; the\nidentifier format is stable across API versions, but the set of\nvalid values grows over time as new Terms of Service versions are\npublished.\n',
})

export const TermsOfServiceSchema = t.Object(
  {
    versionId: TosVersionIdSchema,
    deadline: t.Optional(
      t.Date({
        example: '2026-06-30T23:59:59Z',
        description:
          'Optional deadline by which the Customer must accept this Terms of\nService version, in ISO 8601 / RFC 3339 format. A future deadline is\nnon-blocking grace with requirement status `due`; an elapsed deadline\nproduces `past_due`. When omitted, acceptance is required immediately\nand the requirement status remains `due`.\n',
      }),
    ),
    languages: t.Array(t.String({ example: 'en' }), {
      minItems: 1,
      example: ['en'],
      description:
        'BCP 47 language tags this Terms of Service document can be viewed\nand accepted in. The list is non-empty (every published document\ncarries at least one language). Append the chosen tag to `url` as\n`?lang=<tag>` to fetch the localized document, and submit the same\ntag as `language` on the corresponding `TosAcceptance` to record\nwhich translation the Customer reviewed.\n',
    }),
    url: UrlSchema,
  },
  {
    example: {
      versionId: 'us_individual_2026-05-29',
      languages: ['en'],
      url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
    },
    description:
      'Metadata for one Terms of Service document a Customer may need to\naccept. Each entry represents one logical document (identified by\n`versionId`) that may be published in multiple languages —\n`languages` lists the BCP 47 language tags the document is available\nto view and accept in. An optional `deadline` records the end of a grace\nperiod: a future deadline is non-blocking `due`, an elapsed deadline is\n`past_due`, and no deadline means acceptance is required immediately with\nstatus `due`. `url` is the canonical, language-agnostic document URL;\npartners append `?lang=<tag>` (where `<tag>` is one of `languages`) to\nretrieve a specific translation, and omit the parameter to let the\ndocumentation site choose a default. This API does not serve Terms of\nService body content; this schema describes metadata only.\n',
  },
)

export const TaxFormSchema = t.Literal('us_w9', {
  example: 'us_w9',
  description:
    'Identifier for a tax attestation form a Customer may need to\ncomplete. The same identifier is surfaced on\n`Customer.requirements.taxAttestation.taxForms[]` (the forms a\nCustomer still needs to attest to) and submitted back as `form` on\n`Customer.taxAttestations[]` to record the attestation.\n',
})

export const RequirementSchema = t.Object(
  {
    status: RequirementStatusSchema,
    deadline: t.Optional(
      t.Date({
        description:
          "Optional aggregate deadline by which this requirement must be satisfied.\n\nFor the `tos` requirement, this is the earliest set deadline among the\nunaccepted required Terms of Service versions listed in `tosVersions`.\nIt is omitted only when none of the unaccepted versions has a deadline.\nDo not infer `past_due` or whether the requirement blocks from this\naggregate field alone; inspect each version's deadline.\n",
      }),
    ),
    impact: t.Optional(
      t.Array(CapabilityNameSchema, {
        example: ['custodyCrypto', 'transferCrypto'],
        description:
          'List of capabilities affected by this requirement, sorted alphabetically.\nOnly present for `due`, `past_due`, `pending`, or `rejected` statuses.\n',
      }),
    ),
    tosVersions: t.Optional(
      t.Array(TermsOfServiceSchema, {
        example: [
          {
            versionId: 'us_individual_2026-05-29',
            languages: ['en'],
            url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
          },
        ],
        description:
          'Required Terms of Service versions the Customer has not yet\naccepted, with the metadata needed to render an acceptance UI\n(each entry carries a stable `versionId`, the BCP 47\n`languages` the version is published in, an optional per-version\n`deadline`, and a language-agnostic `url`). A missing deadline means\nacceptance is required immediately while the requirement status remains\n`due`; only a set deadline in the past produces `past_due`. This field\nappears only under the requirement key `tos`; do not infer meaning from\n`tosVersions` on other requirement keys. Only populated for the `tos`\nrequirement; omitted on every other requirement key. Submit each\n`versionId` back via `tosAcceptances[].versionId` on `Update Customer`\n(or `Create Customer`) together with `language` and `acceptedAt` to\nclear the requirement.\n',
      }),
    ),
    taxForms: t.Optional(
      t.Array(TaxFormSchema, {
        example: ['us_w9'],
        description:
          'Required tax attestation forms the Customer has not yet completed.\nThis field appears only under the requirement key `taxAttestation`.\nSubmit each `form` back via `taxAttestations[].form` on\n`Update Customer` (or `Create Customer`) together with the other\nfields required for that form to clear the requirement.\n\nA recorded form stays valid while the name and taxpayer identification\nnumber it certified stay the same. Changing `firstName`, `lastName`,\nor `fullSsn` afterwards voids it: this requirement returns as `due`\nwith the form listed again and the capabilities in `impact[]` move\nback to `pending` until a new attestation for that form is recorded.\nSending the new attestation in the same update as the change keeps\nthe capabilities active.\n',
      }),
    ),
  },
  {
    example: { status: 'due', impact: ['custodyCrypto', 'transferCrypto'] },
    description:
      'A single requirement that a customer must submit to enable capabilities.\nRequirements are only shown for requested capabilities.\n',
  },
)

export const RequirementsMapSchema = t.Record(t.String(), RequirementSchema, {
  example: {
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
  description:
    'Map of requirements to be submitted. Each key is the field name\n(e.g., "ssnLast4"), with values to describe its state. Requirements\nare only shown for requested capabilities. When a requirement is\nverified, it disappears from this map.\n\nFor the `tos` key, each entry in `tosVersions[]` has its own optional\ndeadline. The requirement-level `deadline` is an aggregate of those rows:\nthe earliest set deadline among unaccepted versions, not a separate clock.\nA version with no deadline requires immediate acceptance but keeps the\naggregate status `due`. A future deadline is also `due` and represents\nnon-blocking grace. The aggregate status is `past_due` only when at least\none unaccepted version has a deadline set in the past. Do not infer status\nor blocking behavior from omission of the aggregate deadline.\n',
})

export const EmailSchema = t.String({
  format: 'email',
  pattern: "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}/-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
  maxLength: 254,
  example: 'user@example.com',
  description:
    'An email address. Maximum length 254 characters per [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).',
})

export const IndividualSchema = t.Object(
  {
    firstName: t.Optional(t.String({ example: 'Jane', description: 'First name (given name).' })),
    lastName: t.Optional(
      t.String({ example: 'Doe', description: 'Last name (family name/surname).' }),
    ),
    email: t.Optional(EmailSchema),
  },
  {
    example: { firstName: 'Jane', lastName: 'Doe', email: 'jane.doe@example.com' },
    description:
      'Individual customer data returned on read — the `individual` object on\nGet / Create / Update Customer responses. Only contact-identity fields are\nechoed back; every other field accepted on the `IndividualInput` object\n(`address`, `ssnLast4`, `dateOfBirth`, `fullSsn`, `citizenship`,\n`phoneNumber`, and the CDD fields) is ingestion-only and never returned.\n',
  },
)

export const ProjectIdSchema = t.String({
  format: 'uuid',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  example: 'af2937b0-9846-4fe7-bfe9-ccc22d935114',
  description: 'The ID of the Project, a UUID v4.',
})

export const TosAcceptanceSchema = t.Object(
  {
    versionId: TosVersionIdSchema,
    language: t.String({
      example: 'en',
      description:
        'BCP 47 language tag of the Terms of Service translation the\nCustomer reviewed. At write time the server rejects values that\nare not listed under `languages` on the matching required\ndocument for this Customer (same `versionId` as listed in\n`Customer.requirements.tos.tosVersions[]`).\n',
    }),
    acceptedAt: t.Date({
      example: '2026-04-10T12:00:00Z',
      description:
        'Timestamp at which the Customer accepted the Terms of Service,\nin ISO 8601 / RFC 3339 format. The server may validate or reject\nobviously non-credible timestamps; when enforcement tightens,\nthe authoritative acceptance time may be recorded server-side\ninstead of trusting client-supplied values alone.\n',
    }),
  },
  {
    additionalProperties: false,
    example: {
      versionId: 'us_individual_2026-05-29',
      language: 'en',
      acceptedAt: '2026-04-10T12:00:00Z',
    },
    description:
      'A single Terms of Service acceptance recorded for a Customer. Submit\none entry per required document listed in\n`Customer.requirements.tos.tosVersions[]` (returned on `Get Customer`,\n`Create Customer`, and `Update Customer`). `language` records the\nsingle translation the Customer actually reviewed.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `Customer.requirements.tos.tosVersions[]`;\nsubmit acceptances for only those new version(s).\n',
  },
)

export const CustomerSchema = t.Object(
  {
    customerId: CustomerIdSchema,
    type: CustomerTypeSchema,
    capabilities: t.Readonly(CapabilitiesMapSchema),
    requirements: t.Readonly(RequirementsMapSchema),
    createdAt: t.ReadonlyOptional(
      t.Date({
        example: '2026-01-10T14:25:00Z',
        description: 'Timestamp when the customer was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.ReadonlyOptional(
      t.Date({
        example: '2026-01-10T14:30:00Z',
        description: 'Timestamp when the customer was last updated.',
        readOnly: true,
      }),
    ),
    individual: t.Optional(IndividualSchema),
    projectIds: t.Optional(
      t.Array(ProjectIdSchema, {
        example: [],
        description: 'The project IDs that this customer is associated with.',
      }),
    ),
    tosAcceptances: t.Optional(
      t.Array(TosAcceptanceSchema, {
        example: [
          {
            versionId: 'us_individual_2026-05-29',
            language: 'en',
            acceptedAt: '2026-04-10T12:00:00Z',
          },
        ],
        description: 'Terms of Service acceptances recorded for the customer.\n',
      }),
    ),
  },
  { description: 'A customer record returned on read (Get / Create / Update Customer).' },
)

export const CapabilityInputSchema = t.Object(
  { requested: t.Boolean({ example: true, description: 'Whether to request this capability.' }) },
  { additionalProperties: false, description: 'Request to enable or disable a capability.' },
)

export const CapabilitiesMapInputSchema = t.Object(
  {
    custodyCrypto: t.Optional(CapabilityInputSchema),
    custodyFiat: t.Optional(CapabilityInputSchema),
    custodyStablecoin: t.Optional(CapabilityInputSchema),
    tradeCrypto: t.Optional(CapabilityInputSchema),
    tradeStablecoin: t.Optional(CapabilityInputSchema),
    transferCrypto: t.Optional(CapabilityInputSchema),
    transferFiat: t.Optional(CapabilityInputSchema),
    transferStablecoin: t.Optional(CapabilityInputSchema),
  },
  {
    additionalProperties: false,
    example: { custodyCrypto: { requested: true }, transferCrypto: { requested: true } },
    description:
      'The capabilities to request for a Customer. Each capability can be\nindividually requested. The requirements to enable each capability\nwill be returned in the response.\n',
  },
)

export const PhysicalAddressSchema = t.Object(
  {
    line1: t.Optional(
      t.String({ example: '123 Market St', description: 'Primary street address.' }),
    ),
    line2: t.Optional(
      t.String({ example: 'Suite 400', description: 'Secondary address information.' }),
    ),
    city: t.Optional(t.String({ example: 'San Francisco', description: 'City or locality.' })),
    state: t.Optional(t.String({ example: 'CA', description: 'State, province, or region.' })),
    postCode: t.Optional(t.String({ example: '94105', description: 'Postal or ZIP code.' })),
    countryCode: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'US',
        description:
          'ISO 3166-1 alpha-2 country code (2 characters). See https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes.',
      }),
    ),
  },
  {
    description:
      'A physical address with standard address components including street, city, state/province, postal code, and country.',
  },
)

export const CustomerAddressSchema = t.Intersect(
  [
    PhysicalAddressSchema,
    t.Object({
      line1: t.Optional(t.Unknown()),
      line2: t.Optional(t.Unknown()),
      city: t.Optional(t.Unknown()),
      postCode: t.Optional(t.Unknown()),
      countryCode: t.Optional(
        t.Literal('US', {
          description:
            'ISO 3166-1 alpha-2 country code. Only US addresses\nare currently supported.\n',
        }),
      ),
      state: t.Optional(t.Unknown()),
    }),
  ],
  {
    description:
      'A US customer address. `line1` and `line2` are each at most 35\ncharacters, `city` is at most 40 characters, and `postCode` is at\nmost 16 characters. `state` is a two-letter US state or territory\ncode. Non-US `countryCode` values are rejected with a 400. A value\nover the maximum is rejected, not truncated.\nShorten a long street the way IRS Publication 4164 shortens\nelectronic `AddressLine1Txt` (35 characters). Use a postal suffix\n(`Street` as `St`, `Avenue` as `Ave`, `Boulevard` as `Blvd`, `Road`\nas `Rd`), write a half as `1/2` with no spaces, replace each period\nwith a single space, and do not use two spaces in a row. Do not\nprefix a house, apartment, route, or PO Box number with `No.`,\n`Num`, `#`, or `Number` (`859 Adams Avenue No 7` fits as\n`859 Adams Ave 7`). Keep the apartment, suite, or box number, and\nput it on `line2` when it does not fit on `line1`.\n',
  },
)

export const DateOfBirthLenientSchema = t.Object(
  {
    day: t.Optional(
      t.String({
        pattern: '^(?:0?[1-9]|[12][0-9]|3[01])$',
        minLength: 1,
        maxLength: 2,
        example: '15',
        description:
          'Day of birth (1-31). Both single-digit ("7") and zero-padded ("07") formats are accepted.',
      }),
    ),
    month: t.Optional(
      t.String({
        pattern: '^(?:0?[1-9]|1[0-2])$',
        minLength: 1,
        maxLength: 2,
        example: '08',
        description:
          'Month of birth (1-12). Both single-digit ("4") and zero-padded ("04") formats are accepted.',
      }),
    ),
    year: t.Optional(
      t.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        example: '1990',
        description: 'Year of birth (four digits).',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { day: '15', month: '08', year: '1990' },
    description:
      'Date of birth with lenient formatting. Accepts both zero-padded ("04", "07")\nand single-digit ("4", "7") values for day and month.\n',
  },
)

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
  example: 'US',
  description: 'An ISO 3166-1 alpha-2 country code.',
})

export const PhoneNumberSchema = t.String({
  pattern: '^\\+[1-9]\\d{1,14}$',
  example: '+12055555555',
  description: 'A phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
})

export const IndividualInputSchema = t.Object(
  {
    firstName: t.Optional(
      t.String({
        maxLength: 60,
        example: 'Jane',
        description: 'First name (given name). At most 60 characters.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        maxLength: 60,
        example: 'Doe',
        description: 'Last name (family name/surname). At most 60 characters.',
      }),
    ),
    address: t.Optional(CustomerAddressSchema),
    ssnLast4: t.Optional(
      t.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        example: '6789',
        description:
          'Last 4 digits of the Social Security Number (US only).\nUsed for identity verification.\n',
      }),
    ),
    dateOfBirth: t.Optional(DateOfBirthLenientSchema),
    fullSsn: t.Optional(
      t.String({
        pattern: '^([0-9]{3}-[0-9]{2}-[0-9]{4}|\\*\\*\\*-\\*\\*-[0-9]{4})$',
        example: '***-**-6789',
        description: 'Full Social Security Number (US only).\n',
      }),
    ),
    citizenship: t.Optional(CountryCodeSchema),
    email: t.Optional(EmailSchema),
    phoneNumber: t.Optional(PhoneNumberSchema),
    purposeOfAccount: t.Optional(
      t.UnionEnum(
        [
          'investing',
          'long_term_investment',
          'short_term_investment',
          'trading',
          'trading_on_coinbase',
          'trading_on_other_exchanges',
          'day_trading',
          'arbitrage_trading',
          'online_purchases',
          'online_payments',
          'payments_or_gifts',
          'payments_to_friends',
          'transfer_crypto',
          'investing_on_other_exchanges',
          'business',
          'other',
        ],
        {
          example: 'investing',
          description: 'Primary purpose for using Coinbase services.\n',
          default: undefined,
        },
      ),
    ),
    sourceOfFunds: t.Optional(
      t.UnionEnum(
        [
          'salary',
          'employment_business_income',
          'investments',
          'savings',
          'pension',
          'business_earnings',
          'crypto_assets',
          'inheritance',
          'sale_of_assets',
          'sale_of_company_shares_or_dividends',
          'sale_of_property',
          'sale_of_other_assets',
          'credit_or_loan',
          'government_benefits_or_credits',
          'legal_settlement',
          'family_or_third_party',
          'lottery_or_gambling',
          'crypto_mining',
          'other',
        ],
        {
          example: 'salary',
          description: 'Primary source of funds for the account.\n',
          default: undefined,
        },
      ),
    ),
    employmentStatus: t.Optional(
      t.UnionEnum(
        [
          'employed_fulltime',
          'employed_parttime',
          'self_employed',
          'employed_government_official',
          'employed_company_officer_or_board_member',
          'employed_crypto_related_business',
          'personal_trader_or_angel_investor',
          'crypto_miner',
          'student',
          'retired',
          'homemaker',
          'unemployed',
          'dependent',
        ],
        {
          example: 'employed_fulltime',
          description: 'Current employment status.\n',
          default: undefined,
        },
      ),
    ),
    occupation: t.Optional(
      t.UnionEnum(
        [
          'agriculture',
          'arts_and_media',
          'casinos_and_gaming',
          'construction',
          'cryptocurrency',
          'defense',
          'education',
          'energy_oil_and_gas',
          'energy_other',
          'entertainment',
          'finance',
          'financial_services_non_crypto',
          'fintech_non_crypto_software_development',
          'fintech_non_crypto_internet_only_financial_institution',
          'fintech_non_crypto_other',
          'food_and_hospitality',
          'government',
          'health_and_fitness',
          'healthcare',
          'healthcare_other',
          'healthcare_pharmaceuticals',
          'mining',
          'mining_crypto',
          'non_profit_and_charity',
          'pharma_industry',
          'politics',
          'professional_services',
          'property_and_construction_building_work',
          'property_and_construction_commercial_and_management',
          'property_and_construction_design',
          'real_estate',
          'retail_fashion',
          'retail_food_and_beverage',
          'retail_jewelry_and_antiques',
          'retail_other',
          'retail_pharmacy',
          'technology',
          'technology_and_it',
          'transportation',
          'all_other_industries_and_services',
          'dependent_student_unemployed',
          'other',
        ],
        { example: 'technology', description: 'Industry or occupation.\n', default: undefined },
      ),
    ),
    expectedVolume: t.Optional(
      t.UnionEnum(
        [
          'under_1k',
          '1k_to_10k',
          '10k_to_100k',
          '100k_to_250k',
          '250k_to_750k',
          '750k_to_1_5m',
          '1_5m_plus',
        ],
        {
          example: 'under_1k',
          description:
            'Expected annual volume of activity on the account, expressed as a\ndollar range. Use the dollar-honest ids below:\n\n- `under_1k`: $0 – $1,000\n- `1k_to_10k`: $1,000 – $10,000\n- `10k_to_100k`: $10,000 – $100,000\n- `100k_to_250k`: $100,000 – $250,000\n- `250k_to_750k`: $250,000 – $750,000\n- `750k_to_1_5m`: $750,000 – $1.5M\n- `1_5m_plus`: $1.5M+\n',
          default: undefined,
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description:
      'Individual customer data submitted on create / update requests. Fields are\norganized by the capabilities they unlock; not all are required for all\ncustomers (the requirements depend on which capabilities are requested).\nRead responses return the narrower `Individual` object (only `firstName`,\n`lastName`, and `email`), not this full request shape.\n',
  },
)

export const UsW9AttestationSchema = t.Object(
  {
    form: t.Literal('us_w9', {
      example: 'us_w9',
      description:
        'The tax form being attested to, as listed in\n`Customer.requirements.taxAttestation.taxForms[]`. Must be `us_w9`\nfor this variant.\n',
    }),
    edeliveryConsent: t.Boolean({
      example: true,
      description:
        'Whether the Customer consents to electronic delivery (e-delivery) of\ntax documents. Both `true` and `false` are recorded as submitted.\n',
    }),
    acceptedAt: t.Date({
      example: '2026-04-17T20:00:00Z',
      description:
        'Timestamp at which the Customer completed the tax attestation, in\nISO 8601 / RFC 3339 format. The server may reject obviously\nnon-credible timestamps.\n',
    }),
    isExemptBackupWithholding: t.Boolean({
      example: true,
      description:
        'Whether the Customer is exempt from backup withholding, as certified\non IRS Form W-9.\n',
    }),
  },
  {
    additionalProperties: false,
    example: {
      form: 'us_w9',
      isExemptBackupWithholding: true,
      edeliveryConsent: true,
      acceptedAt: '2026-04-17T20:00:00Z',
    },
    title: 'IRS Form W-9',
    description:
      'Tax attestation for IRS Form W-9, used for US persons. Carries the\nW-9-specific backup withholding certification alongside the fields common\nto every form (`edeliveryConsent`, `acceptedAt`).\n',
  },
)

export const TaxAttestationSchema = UsW9AttestationSchema

export const CustomerWriteBaseSchema = t.Object(
  {
    type: t.Optional(CustomerTypeSchema),
    capabilities: t.Optional(CapabilitiesMapInputSchema),
    individual: t.Optional(IndividualInputSchema),
    projectIds: t.Optional(
      t.Array(ProjectIdSchema, {
        example: [],
        description: 'The project IDs that this customer is associated with.',
      }),
    ),
    tosAcceptances: t.Optional(
      t.Array(TosAcceptanceSchema, {
        example: [
          {
            versionId: 'us_individual_2026-05-29',
            language: 'en',
            acceptedAt: '2026-04-10T12:00:00Z',
          },
        ],
        description:
          'Terms of Service acceptances to record on the customer. Submit one\nentry per required version surfaced inline on\n`requirements.tos.tosVersions[]` (returned by `Get Customer`,\n`Create Customer`, and `Update Customer` whenever a `tos` requirement\nis unsatisfied). The server rejects each acceptance whose `language`\nis not listed under `languages` on the matching required version with\n`errorType: "unsupported_tos_language"`.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `requirements.tos.tosVersions[]`; submit\nacceptances for only those new version(s).\n\nOmit `tosAcceptances` on a partial update to leave previously recorded\nacceptances unchanged. Sending `tosAcceptances: []` is invalid\n(`errorType: "invalid_request"`) because it would clear all acceptances\nwithout replacing them; omit the field entirely when you are not\nupdating Terms of Service acceptances.\n',
      }),
    ),
    taxAttestations: t.Optional(
      t.Array(TaxAttestationSchema, {
        example: [
          {
            form: 'us_w9',
            isExemptBackupWithholding: true,
            edeliveryConsent: true,
            acceptedAt: '2026-04-17T20:00:00Z',
          },
        ],
        description:
          'Tax attestations to record on the customer. Submit one entry per\nrequired form surfaced inline on\n`requirements.taxAttestation.taxForms[]` (returned by `Get Customer`,\n`Create Customer`, and `Update Customer` whenever a `taxAttestation`\nrequirement is unsatisfied). The required fields per entry depend on\n`form`; see `TaxAttestation`. This field is ingestion-only and is\nnever returned on read.\n\nOmit `taxAttestations` on a partial update to leave previously\nrecorded attestations unchanged. Sending `taxAttestations: []` is\ninvalid (`errorType: "invalid_request"`) because it would clear all\nattestations without replacing them; omit the field entirely when you\nare not updating tax attestations.\n',
        writeOnly: true,
      }),
    ),
    compliance: t.Optional(ComplianceSchema),
  },
  {
    additionalProperties: false,
    description:
      'Fields accepted on customer create and update requests. Shared by\n`CreateCustomerRequest` and `UpdateCustomerRequest`; excludes the\nserver-managed response-only fields that appear on `Customer`.\n',
  },
)

export const CreateCustomerRequestSchema = t.Intersect([CustomerWriteBaseSchema, t.Object({})])

export const UpdateCustomerRequestSchema = CustomerWriteBaseSchema

export const DepositDestinationTypeSchema = t.Union(
  [t.Literal('crypto', { title: 'Crypto' }), t.Literal('fiat', { title: 'Fiat' })],
  { example: 'crypto', description: 'The type of deposit destination.' },
)

export const DepositDestinationStatusSchema = t.UnionEnum(['active', 'inactive', 'pending'], {
  example: 'active',
  description: 'The status of the deposit destination.',
  default: undefined,
})

export const DepositDestinationIdSchema = t.String({
  pattern: '^depositDestination_[a-f0-9\\-]{36}$',
  example: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114',
  description:
    'The ID of the Deposit Destination, which is a UUID prefixed by the string `depositDestination_`.',
})

export const PaymentNetworkSchema = t.UnionEnum(
  [
    'base',
    'ethereum',
    'solana',
    'arbitrum',
    'optimism',
    'polygon',
    'monad',
    'sui',
    'avacchain',
    'tempo',
  ],
  {
    example: 'base',
    description: 'The blockchain network for crypto payments, transfers, and deposit destinations.',
    default: undefined,
  },
)

export const BlockchainAddressSchema = t.String({
  minLength: 1,
  maxLength: 128,
  example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
  description:
    'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
})

export const DepositDestinationCryptoSchema = t.Object(
  { network: PaymentNetworkSchema, address: BlockchainAddressSchema },
  {
    example: { network: 'base', address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' },
    description:
      'Crypto-specific deposit destination details. In responses, this object is always present. Contains the network and address for the deposit destination.',
  },
)

export const DepositDestinationTargetAccountSchema = t.Object(
  { accountId: t.Optional(AccountIdSchema), asset: AssetSchema },
  {
    additionalProperties: false,
    example: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
    title: 'Target Account',
    description: 'The account and asset where incoming deposits should be credited.',
  },
)

export const DestinationTagSchema = t.String({
  example: '1234567890',
  description:
    'The destination tag of the onchain address. Destination tags are used by certain networks\n(primarily XRP/Ripple) to identify specific recipients when multiple users share a single address.\nThe tag ensures funds are credited to the correct account within the shared address.\n\nExamples by network:\n- XRP/Ripple: Numeric values like "1234567890" or "123456"\n- Stellar (XLM): Memos which can be text, ID, or hash format\n\nNote: Most networks (Ethereum, Bitcoin, Solana) do not use destination tags.\n',
})

export const OnchainAddressSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    network: PaymentNetworkSchema,
    destinationTag: t.Optional(DestinationTagSchema),
    asset: AssetSchema,
  },
  {
    example: {
      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
      network: 'base',
      asset: 'usdc',
    },
    title: 'Onchain Address',
    description: 'The target of the payment is an onchain address.',
  },
)

export const DepositDestinationTargetOnchainAddressSchema = OnchainAddressSchema

export const DepositDestinationTargetSchema = t.Union(
  [DepositDestinationTargetAccountSchema, DepositDestinationTargetOnchainAddressSchema],
  { description: 'The intended target for deposited funds.' },
)

export const MetadataSchema = t.Record(t.String(), t.String({ minLength: 0, maxLength: 500 }), {
  maxProperties: 10,
  example: { customer_id: 'cust_12345', order_reference: 'order-67890' },
  description:
    'Optional metadata as key-value pairs. Use this to store additional structured information on a resource, such as customer IDs, order references, or any application-specific data. Up to 10 key/value pairs may be provided. Keys and values are both strings. Keys must be ≤ 40 characters; values must be ≤ 500 characters.',
})

export const CryptoDepositDestinationSchema = t.Object(
  {
    depositDestinationId: DepositDestinationIdSchema,
    accountId: AccountIdSchema,
    type: t.Literal('crypto', {
      example: 'crypto',
      description: 'The type of deposit destination.',
    }),
    crypto: DepositDestinationCryptoSchema,
    target: t.Optional(DepositDestinationTargetSchema),
    status: DepositDestinationStatusSchema,
    metadata: t.Optional(MetadataSchema),
    createdAt: t.Date({
      example: '2023-10-08T14:30:00Z',
      description: 'The timestamp when the deposit destination was created.',
    }),
    updatedAt: t.Date({
      example: '2023-10-08T14:30:00Z',
      description: 'The timestamp when the deposit destination was last updated.',
    }),
  },
  {
    example: {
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
    title: 'Crypto',
    description: 'A cryptocurrency deposit destination.',
  },
)

export const FiatAccountNumberSchema = t.String({
  pattern: '^[0-9]{4,17}$',
  example: '123456789',
  description: 'The bank account number.',
})

export const DepositDestinationPaymentRailSchema = t.UnionEnum(['ach', 'fedwire'], {
  example: 'ach',
  description: 'A payment rail supported by a fiat deposit destination.',
  default: undefined,
})

export const BankAccountUSSchema = t.Object(
  {
    accountType: t.Literal('us_bank', {
      example: 'us_bank',
      description:
        'The type of bank account, based on the account identification scheme (e.g., `us_bank`).',
    }),
    currency: t.Literal('usd', {
      example: 'usd',
      description: 'The fiat currency for the deposit destination.',
    }),
    bankName: t.String({
      example: 'Citibank N.A.',
      description: 'The name of the bank holding the account.',
    }),
    beneficiaryName: t.String({
      example: 'John Smith',
      description: 'The name of the account beneficiary.',
    }),
    routingNumber: t.String({
      pattern: '^[0-9]{9}$',
      example: '987654321',
      description: 'The ABA routing number of the bank.',
    }),
    accountNumber: FiatAccountNumberSchema,
    bankAddress: t.Optional(
      t.String({
        example: '399 Park Avenue, New York, NY 10022',
        description: 'The address of the bank. Present when required by the receiving institution.',
      }),
    ),
    referenceCode: t.Optional(
      t.String({
        example: 'CBAUSD1A2B3C4D',
        description:
          'A reference code that must be included in the payment memo or reference field so the receiving institution can route the deposit to the correct account. Only present when required by the receiving institution.',
      }),
    ),
    supportedRails: t.Array(DepositDestinationPaymentRailSchema, {
      example: ['ach', 'fedwire'],
      description: 'The payment rails this account can receive deposits on.',
    }),
  },
  {
    example: {
      accountType: 'us_bank',
      currency: 'usd',
      bankName: 'Citibank N.A.',
      beneficiaryName: 'John Smith',
      routingNumber: '987654321',
      accountNumber: '123456789',
      bankAddress: '399 Park Avenue, New York, NY 10022',
      supportedRails: ['ach', 'fedwire'],
    },
    description: 'A US bank account identified by ABA routing number and account number.',
  },
)

export const DepositDestinationFiatSchema = BankAccountUSSchema

export const FiatDepositDestinationSchema = t.Object(
  {
    depositDestinationId: DepositDestinationIdSchema,
    accountId: AccountIdSchema,
    type: t.Literal('fiat', { example: 'fiat', description: 'The type of deposit destination.' }),
    fiat: DepositDestinationFiatSchema,
    target: t.Optional(DepositDestinationTargetSchema),
    status: DepositDestinationStatusSchema,
    metadata: t.Optional(MetadataSchema),
    createdAt: t.Date({
      example: '2025-06-01T00:00:00Z',
      description: 'The timestamp when the deposit destination was created.',
    }),
    updatedAt: t.Date({
      example: '2025-06-01T00:00:00Z',
      description: 'The timestamp when the deposit destination was last updated.',
    }),
  },
  {
    example: {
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
    title: 'Fiat',
    description:
      'A fiat deposit destination. Represents a single bank account provisioned at a single banking partner. Each deposit destination has one status and one lifecycle. The `fiat` object contains the bank account details, keyed by account type.',
  },
)

export const DepositDestinationSchema = t.Union(
  [CryptoDepositDestinationSchema, FiatDepositDestinationSchema],
  { description: 'A deposit destination for receiving funds to an account.' },
)

export const CreateDepositDestinationRequestBaseSchema = t.Object(
  {
    accountId: AccountIdSchema,
    type: DepositDestinationTypeSchema,
    target: t.Optional(DepositDestinationTargetSchema),
    metadata: t.Optional(MetadataSchema),
    compliance: t.Optional(ComplianceSchema),
  },
  {
    example: {
      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      type: 'crypto',
      target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
    },
    description: 'Common fields for creating a deposit destination.',
  },
)

export const CreateDepositDestinationCryptoSchema = t.Object(
  { network: PaymentNetworkSchema },
  {
    example: { network: 'base' },
    description: 'Crypto-specific details for creating a deposit destination.',
  },
)

export const CreateCryptoDepositDestinationRequestSchema = t.Intersect(
  [
    CreateDepositDestinationRequestBaseSchema,
    t.Object({
      type: t.Optional(t.Literal('crypto')),
      crypto: CreateDepositDestinationCryptoSchema,
    }),
  ],
  {
    example: {
      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      type: 'crypto',
      crypto: { network: 'base' },
      target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
      metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
    },
    title: 'Crypto',
    description:
      'Request to create a new crypto deposit destination. Provide the crypto-specific details.',
  },
)

export const CreateDepositDestinationFiatSchema = t.Object(
  {
    currency: t.Literal('usd', {
      example: 'usd',
      description: 'The fiat currency for the deposit destination.',
    }),
    paymentRail: t.Optional(DepositDestinationPaymentRailSchema),
  },
  {
    example: { currency: 'usd' },
    description:
      "Fiat-specific request fields for creating a deposit destination. The server determines the account type and provisioning method based on the account's eligibility. Optionally specify a `paymentRail` to target a specific payment rail, which may influence banking partner selection.",
  },
)

export const CreateFiatDepositDestinationRequestSchema = t.Intersect(
  [
    CreateDepositDestinationRequestBaseSchema,
    t.Object({ type: t.Optional(t.Literal('fiat')), fiat: CreateDepositDestinationFiatSchema }),
  ],
  {
    example: {
      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      type: 'fiat',
      fiat: { currency: 'usd' },
      target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
      metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
    },
    title: 'Fiat',
  },
)

export const CreateDepositDestinationRequestSchema = t.Union(
  [CreateCryptoDepositDestinationRequestSchema, CreateFiatDepositDestinationRequestSchema],
  {
    description:
      'Request to create a new deposit destination. Provide the type-specific details matching the chosen `type`.',
  },
)

export const TransferStatusSchema = t.UnionEnum(['quoted', 'processing', 'completed', 'failed'], {
  example: 'quoted',
  description:
    'The current status of the transfer, indicating what action you need to take next. Required when validateOnly is false.',
  default: undefined,
})

export const TransfersAccountSchema = t.Object(
  { accountId: AccountIdSchema, asset: AssetSchema },
  {
    example: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
    title: 'Account',
    description: 'The Account specific details for the transfer.',
  },
)

export const PaymentMethodIdSchema = t.String({
  pattern: '^paymentMethod_[a-f0-9\\-]{36}$',
  example: 'paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324',
  description:
    'The ID of the Payment Method, which is a UUID prefixed by the string `paymentMethod_`.',
})

export const PaymentMethodSchema = t.Object(
  { paymentMethodId: PaymentMethodIdSchema, asset: AssetSchema },
  {
    example: {
      paymentMethodId: 'paymentMethod_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      asset: 'usd',
    },
    title: 'Payment Method',
    description: 'The Payment Method specific details for the transfer.',
  },
)

export const AchDepositSourceSchema = t.Object(
  {
    currency: AssetSchema,
    companyName: t.String({
      maxLength: 16,
      example: 'Acme Corp',
      description: 'The company name from the ACH batch header record. Masked on webhook payloads.',
    }),
    companyEntryDescription: t.String({
      maxLength: 10,
      example: 'PAYROLL',
      description: 'The company entry description from the ACH batch header record.',
    }),
    individualIdentificationNumber: t.Optional(
      t.String({
        maxLength: 15,
        example: 'JANE DOE',
        description:
          'The individual identification number from the ACH entry detail record. For Person-to-Person WEB credit Entries, this field is required and contains the name of the consumer Originator. Masked on webhook payloads.',
      }),
    ),
  },
  {
    example: {
      currency: 'usd',
      companyName: 'Acme Corp',
      companyEntryDescription: 'PAYROLL',
      individualIdentificationNumber: 'JANE DOE',
    },
    title: 'ACH Deposit Source',
    description:
      'The originating ACH deposit details for the transfer source. Present when funds were deposited via ACH into a deposit destination.',
  },
)

export const FedwireDepositSourceSchema = t.Object(
  {
    currency: AssetSchema,
    omad: t.String({
      maxLength: 22,
      example: '20240101MMQFMP2P000001',
      description:
        'The Output Message Accountability Data (OMAD), a unique identifier assigned by the Fedwire network to the wire transfer message. Returned empty for entity Fedwire deposits.',
    }),
    accountNumber: t.String({
      minLength: 4,
      maxLength: 17,
      example: '89770098',
      description:
        "The originator's bank account number. Masked on webhook payloads. Returned empty for entity Fedwire deposits.",
    }),
    originatorName: t.String({
      maxLength: 35,
      example: 'Acme Corp',
      description:
        'The name of the originator. Masked on webhook payloads. Returned empty for entity Fedwire deposits.',
    }),
    originatorToBeneficiary: t.Optional(
      t.Array(t.String({ maxLength: 35 }), {
        maxItems: 4,
        example: ['Invoice 1234', 'Payment for services rendered'],
        description:
          'The Originator to Beneficiary Information (OBI) lines from the Fedwire message. Up to 4 lines, each up to 35 characters. Free-form and may contain identifying information about the originator. Masked on webhook payloads. May be absent for entity Fedwire deposits.',
      }),
    ),
  },
  {
    example: {
      currency: 'usd',
      omad: '20240101MMQFMP2P000001',
      accountNumber: '89770098',
      originatorName: 'Acme Corp',
      originatorToBeneficiary: ['Invoice 1234', 'Payment for services rendered'],
    },
    title: 'Fedwire Deposit Source',
    description:
      'The originating Fedwire deposit details for the transfer source. Present when funds were deposited via Fedwire into a deposit destination. Sender details (`omad`, `accountNumber`, `originatorName`, and `originatorToBeneficiary`) are not captured for entity-owned Fedwire deposits: the first three are returned empty and `originatorToBeneficiary` may be absent. Match those deposits by deposit destination and reference code rather than by sender.',
  },
)

export const TransferSourceSchema = t.Union(
  [
    TransfersAccountSchema,
    PaymentMethodSchema,
    OnchainAddressSchema,
    AchDepositSourceSchema,
    FedwireDepositSourceSchema,
  ],
  { example: {}, description: 'The source of the transfer.' },
)

export const EmailAddressSchema = t.Object(
  { email: EmailSchema },
  {
    example: { email: 'recipient@example.com' },
    title: 'Email Address',
    description: 'The target of the payment is an email address.',
  },
)

export const EmailInstrumentSchema = t.Intersect(
  [EmailAddressSchema, t.Object({ asset: AssetSchema })],
  {
    example: { email: 'recipient@example.com', asset: 'usd' },
    title: 'Email Instrument',
    description: 'The target of the payment is an email address.',
  },
)

export const TransferTargetSchema = t.Union(
  [TransfersAccountSchema, PaymentMethodSchema, OnchainAddressSchema, EmailInstrumentSchema],
  { example: {}, description: 'The target of the transfer.' },
)

export const TransferExchangeRateSchema = t.Object(
  {
    sourceAsset: AssetSchema,
    targetAsset: AssetSchema,
    rate: t.String({
      example: '1',
      description:
        'The exchange rate value as a decimal string. Indicates how many units of the target asset equal one unit of the source asset.',
    }),
  },
  {
    example: { sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' },
    description:
      'Exchange rate information for currency conversion. The rate indicates how much of the target asset is equivalent to one unit of the source asset.',
  },
)

export const TransferFeeSchema = t.Object(
  {
    type: t.UnionEnum(['bank', 'conversion', 'network', 'other'], {
      example: 'network',
      description: 'The type of the fee, indicating its purpose.',
      default: undefined,
    }),
    amount: t.String({
      example: '1500000',
      description: 'The amount of the fee in units of the asset specified by `asset`.',
    }),
    asset: AssetSchema,
  },
  { description: 'A single fee for a transfer.' },
)

export const TransferFeesSchema = t.Array(TransferFeeSchema, {
  example: [
    { type: 'bank', amount: '20', asset: 'usd' },
    { type: 'conversion', amount: '1.00', asset: 'usdc' },
    { type: 'network', amount: '0.01', asset: 'usdc' },
  ],
  description:
    'The fees associated with this transfer. Different transfer types have different fee structures.\n\n**NOTE:** These examples are not exhaustive.\n\nCommon examples:\n* **Crypto transfers**: Network fees (gas) paid in the native token\n* **Fiat conversions**: Processing fees + exchange fees in USD\n* **Wire transfers**: Wire fees ($15) + processing fees ($5) in USD\n* **Crypto conversions**: Spread fees paid in the source asset.',
})

export const TransferEstimateSchema = t.Object(
  {
    exchangeRate: t.Optional(TransferExchangeRateSchema),
    targetAmount: t.Optional(
      t.String({
        example: '85.00',
        description:
          'Estimated amount of the target asset that will be received, as a decimal string in standard unit denomination.',
      }),
    ),
    targetAsset: t.Optional(AssetSchema),
    fees: t.Optional(TransferFeesSchema),
    estimatedAt: t.Date({
      example: '2023-10-08T14:30:00Z',
      description: 'The date and time when this estimate was captured.',
    }),
  },
  {
    example: {
      exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
      targetAmount: '85.00',
      targetAsset: 'eur',
      fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
      estimatedAt: '2023-10-08T14:30:00Z',
    },
    description:
      "Captures estimated values for transfers where amounts can't be guaranteed (e.g., USDC -> EURC).\n\nThe values in `estimate` are not modified after a transfer is executed. They are preserved as an immutable record of the original pre-execution snapshot.\n\nThe actual executed values are populated in the `transfer` resource post-execution.",
  },
)

export const TransferFailureCodeSchema = t.UnionEnum(
  [
    'risk_review_rejected',
    'insufficient_balance',
    'quote_validation_failed',
    'validation_failed',
    'timeout',
    'reversed',
    'provider_error',
    'internal_error',
    'capability_rejected',
    'generic_failure',
  ],
  {
    example: 'insufficient_balance',
    description:
      'A stable, machine-readable code indicating why the transfer reached the terminal `failed` state. New values may be added over time, so clients should tolerate an unrecognized value by falling back to `failureMessage`. See the [failures reference](https://docs.cdp.coinbase.com/api-reference/v2/failures#transfers) for per-code detail, including retry guidance.',
    default: undefined,
  },
)

export const TransferFailureDetailsSchema = t.Object(
  {
    failureCode: TransferFailureCodeSchema,
    failureMessage: t.String({
      example: 'Insufficient balance to complete this transfer.',
      description: 'A human-readable description of why the transfer failed.',
    }),
    failureLink: UrlSchema,
  },
  {
    example: {
      failureCode: 'insufficient_balance',
      failureMessage: 'Insufficient balance to complete this transfer.',
      failureLink: 'https://docs.cdp.coinbase.com/api-reference/v2/failures#insufficient_balance',
    },
    description:
      'Structured, machine-readable information about why a transfer failed. Always present when `status` is `failed` (a `generic_failure` code is used when no more specific code applies), and omitted otherwise.',
  },
)

export const DepositDestinationReferenceSchema = t.Object(
  { id: DepositDestinationIdSchema },
  {
    example: { id: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' },
    description: 'A reference to the deposit destination associated with the transfer.',
  },
)

export const TravelRuleStatusSchema = t.UnionEnum(['incomplete', 'completed'], {
  example: 'incomplete',
  description: 'The status of a travel rule submission.',
  default: undefined,
})

export const TransferDetailsSchema = t.Object(
  {
    depositDestination: t.Optional(DepositDestinationReferenceSchema),
    onchainTransactions: t.Optional(
      t.Array(
        t.Object(
          {
            transactionHash: t.String({
              example: '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
              description: 'The transaction hash.',
            }),
            network: PaymentNetworkSchema,
          },
          { description: 'An onchain transaction associated with the transfer.' },
        ),
        {
          example: [
            {
              transactionHash: '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
              network: 'base',
            },
          ],
          description: 'The onchain transactions associated with the transfer.',
        },
      ),
    ),
    travelRule: t.Optional(
      t.Object(
        {
          status: t.Optional(TravelRuleStatusSchema),
          statusMessage: t.Optional(
            t.String({
              example: 'Originator date of birth is required.',
              description:
                'Additional details about the current travel rule status. For example, when status is `incomplete`, this may indicate the specific missing information required to proceed.',
            }),
          ),
        },
        {
          example: { status: 'incomplete', statusMessage: 'Originator date of birth is required.' },
          description:
            'Travel rule compliance status for deposit transfers. Present when the transfer requires travel rule information.',
        },
      ),
    ),
  },
  {
    example: {
      depositDestination: { id: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' },
      onchainTransactions: [
        {
          transactionHash: '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
          network: 'base',
        },
      ],
    },
    description:
      'Additional details about the transfer. For example, if the transfer was sent to a deposit destination, the information about that destination will be included in this field.',
  },
)

export const TransferSchema = t.Object(
  {
    transferId: t.Optional(
      t.String({
        example: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The ID of the transfer. Required when validateOnly is false.',
      }),
    ),
    status: t.Optional(TransferStatusSchema),
    source: TransferSourceSchema,
    target: TransferTargetSchema,
    sourceAmount: t.Optional(
      t.String({
        example: '103.50',
        description:
          'The amount of the source asset that will be transferred out, as a decimal string in standard unit denomination.',
      }),
    ),
    sourceAsset: t.Optional(AssetSchema),
    targetAmount: t.Optional(
      t.String({
        example: '100.00',
        description:
          'The amount of the target asset received, as a decimal string in standard unit denomination. May be omitted in the `quoted` state if the value cannot be guaranteed; see `estimate.targetAmount` for the expected value. Populated with the actual executed amount once the transfer completes.',
      }),
    ),
    targetAsset: t.Optional(AssetSchema),
    exchangeRate: t.Optional(TransferExchangeRateSchema),
    fees: t.Optional(TransferFeesSchema),
    estimate: t.Optional(TransferEstimateSchema),
    completedAt: t.Optional(
      t.Date({
        example: '2025-01-01T00:05:00Z',
        description: 'The date and time the transfer was completed.',
      }),
    ),
    failureReason: t.Optional(
      t.String({
        example: 'Insufficient balance to complete this transfer.',
        description:
          'The reason for failure, if the transfer failed. Only present when status is `failed`.',
      }),
    ),
    failureDetails: t.Optional(TransferFailureDetailsSchema),
    expiresAt: t.Optional(
      t.Date({
        example: '2025-01-01T00:15:00Z',
        description:
          'The date and time when this transfer will expire if not executed. Only present for `quoted` status. A new transfer must be created to obtain an updated quote after expiration. Required when validateOnly is false.',
      }),
    ),
    executedAt: t.Optional(
      t.Date({
        example: '2025-01-01T00:01:30Z',
        description:
          'The date and time the transfer was executed and moved to processing. Only present when status has progressed beyond `quoted`.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2025-01-01T00:00:00Z',
        description:
          'The date and time the transfer was created. Required when validateOnly is false.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-01-01T00:00:00Z',
        description:
          'The date and time the transfer was last updated. Required when validateOnly is false.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    details: t.Optional(TransferDetailsSchema),
  },
  {
    example: {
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
    description:
      'A Transfer represents all the information needed to execute a transfer and tracks the lifecycle of a transfer from initiation through completion or failure.',
  },
)

export const CreateTransferSourceSchema = TransfersAccountSchema

export const PositiveDecimalSchema = t.String({
  pattern: '^\\+?(?:(?:0*[1-9]\\d*)(?:\\.\\d*)?|0*\\.\\d*[1-9]\\d*)$',
  example: '100.00',
  description: 'A positive decimal string without scientific notation or whitespace.',
})

export const IsIntermediarySchema = t.Boolean({
  example: true,
  description:
    "Indicates whether **Coinbase is acting as the intermediary Virtual Asset Service Provider (VASP)**, and your organization is acting as an originating VASP on behalf of your own end customer.\n\n**Background:**\n\nThe Travel Rule (FATF Recommendation 16) requires VASPs to collect and share certain information about virtual asset transfers. If your organization is a VASP, and you are acting on behalf of your end customer, you must provide additional Travel Rule data to satisfy compliance requirements.\n\n**Set to `true` when** your organization is itself a VASP acting on behalf of your own end customer (the true originator).\n\n**Set to `false` (or omit) when** your organization is not itself a VASP acting on behalf of an end customer — for example, if the virtual assets involved are your organization's own funds.\n\n**Impact on required fields:**\n\nWhen `isIntermediary` is `true`, you must provide the `originator` object with the following details:\n- The originator's (i.e. your end customer's) name\n- The originator's address\n- The originating institution (`financialServiceProvider` object with `name`, `address`, and `identifier`)\n- The originator's `accountNumber` at that institution when the originator is not directly custodied; omit otherwise\n\nIn certain jurisdictions, `personalId` and `dateOfBirth` must also reflect the **original sender's** identity — not your organization's. These fields will not be auto-populated from any internal KYC data when `isIntermediary` is `true`.\n",
})

export const FinancialServiceProviderIdentifierSchema = t.Object(
  {
    type: t.UnionEnum(['registry_id', 'lei'], {
      description:
        'The identifier scheme used by `value`. Accepted schemes depend on the party; see the `financialServiceProvider` property on each party.',
      default: undefined,
    }),
    value: t.String({
      example: '5493001KJTIIGC8Y1R17',
      description:
        'The identifier value, in the scheme declared by `type`: a UUID for `registry_id`, or a 20-character ISO 17442 LEI for `lei`.',
    }),
  },
  {
    example: { type: 'lei', value: '5493001KJTIIGC8Y1R17' },
    description:
      'Identifier for a financial service provider. The scheme in `type` determines how `value` is interpreted and validated.',
  },
)

export const FinancialServiceProviderSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Fidelity Digital Asset Services, LLC',
        description: 'Display name of the financial service provider.',
      }),
    ),
    identifier: t.Optional(FinancialServiceProviderIdentifierSchema),
    address: t.Optional(PhysicalAddressSchema),
  },
  {
    example: {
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
    description:
      "A financial service provider associated with a travel rule party: the institution that holds the party's account and moves funds on their behalf. Use this instead of the deprecated `financialInstitution` and `virtualAssetServiceProvider` inputs.",
  },
)

export const TravelRulePartySchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'John Doe', description: 'Full name of the party.' })),
    address: t.Optional(PhysicalAddressSchema),
    financialInstitution: t.Optional(
      t.String({
        example: 'PayPal, Inc.',
        description:
          'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with a typed `identifier` — `registry_id` on\n> the beneficiary, `registry_id` or `lei` on the intermediary send originator.\n> Do not send both fields for the same party.',
        deprecated: true,
      }),
    ),
    financialServiceProvider: t.Optional(FinancialServiceProviderSchema),
  },
  {
    example: {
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
    description:
      'Information about a party (originator or beneficiary) for travel rule compliance.',
  },
)

export const DateOfBirthSchema = t.Object(
  {
    day: t.Optional(
      t.String({
        pattern: '^[0-9]{2}$',
        minLength: 2,
        maxLength: 2,
        example: '15',
        description: 'Day of birth (01-31).',
      }),
    ),
    month: t.Optional(
      t.String({
        pattern: '^[0-9]{2}$',
        minLength: 2,
        maxLength: 2,
        example: '08',
        description: 'Month of birth (01-12).',
      }),
    ),
    year: t.Optional(
      t.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        example: '1990',
        description: 'Year of birth (four digits).',
      }),
    ),
  },
  { example: { day: '15', month: '08', year: '1990' }, description: 'Date of birth.' },
)

export const TravelRuleOriginatorSchema = t.Intersect(
  [
    TravelRulePartySchema,
    t.Object({
      accountNumber: t.Optional(
        t.String({
          example: '123456789',
          description:
            "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
        }),
      ),
      virtualAssetServiceProvider: t.Optional(
        t.Object(
          {
            identifier: t.Optional(
              t.String({
                example: '5493001KJTIIGC8Y1R17',
                description:
                  'Identifier of the originating Virtual Asset Service Provider (VASP), passed through as provided.',
              }),
            ),
            name: t.Optional(
              t.String({
                example: 'Fidelity Digital Asset Services, LLC',
                description: 'The name of the originating Virtual Asset Service Provider (VASP).',
              }),
            ),
            address: t.Optional(PhysicalAddressSchema),
          },
          {
            description:
              'Information about the originating Virtual Asset Service Provider (VASP) that\nhandles cryptocurrency or other virtual assets on behalf of customers.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider` with the same `name` and `address` and a typed\n> `identifier`. This party, the intermediary send originator, accepts\n> `identifier.type` of `registry_id` (a UUID) or `lei`. The legacy `identifier`\n> string is passed through unchanged and is not converted into a typed\n> identifier. Do not send this field and `financialServiceProvider` for the\n> same party.',
            deprecated: true,
          },
        ),
      ),
      personalId: t.Optional(
        t.String({
          example: '123-45-6789',
          description:
            "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
        }),
      ),
      dateOfBirth: t.Optional(DateOfBirthSchema),
    }),
  ],
  { description: 'Originator (sender) party.' },
)

export const TravelRuleBeneficiarySchema = t.Intersect(
  [
    TravelRulePartySchema,
    t.Object({
      walletType: t.Optional(
        t.UnionEnum(['custodial', 'self_custody'], {
          example: 'custodial',
          description: "The type of the beneficiary's wallet.",
          default: undefined,
        }),
      ),
    }),
  ],
  { description: 'Beneficiary (receiver) party.' },
)

export const TravelRuleSchema = t.Object(
  {
    isSelf: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether the user attests that the receiving wallet belongs to them.',
      }),
    ),
    isIntermediary: t.Optional(IsIntermediarySchema),
    attestVerifiedWalletOwnership: t.Optional(
      t.Boolean({
        example: true,
        description:
          "When `true`, you attest that the beneficiary's wallet ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this transfer.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the beneficiary's wallet ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
      }),
    ),
    originator: t.Optional(TravelRuleOriginatorSchema),
    beneficiary: t.Optional(TravelRuleBeneficiarySchema),
  },
  {
    example: {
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
    description:
      'Required Travel Rule fields differ by region. These requirements are determined based on which Coinbase entity the customer has signed the service agreement for.',
  },
)

export const TransferRequestSchema = t.Object(
  {
    source: CreateTransferSourceSchema,
    target: TransferTargetSchema,
    amount: PositiveDecimalSchema,
    asset: AssetSchema,
    amountType: t.Optional(
      t.UnionEnum(['target', 'source'], {
        example: 'source',
        description:
          'Specifies whether the given amount is to be received by the target or taken from the source.\n\n- `target`: The transfer `target` receives the exact value specified in `amount`. Fees are added to the amount taken from the transfer `source`.\n- `source`: The transfer `target` receives the value specified in `amount`, minus any fees.\n',
        default: 'source',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If true, validates the transfer without initiating it.  If the request is valid, a 2xx will be returned. If the request is invalid, a 4xx error will be returned. The response will include an errorType, for e.g. invalid_target if the specified target cannot receive funds.',
        default: false,
      }),
    ),
    execute: t.Boolean({
      example: true,
      description:
        'Whether to immediately execute the transfer. If false, the transfer will be created in quoted status and must be executed manually via the /execute endpoint.',
    }),
    metadata: t.Optional(MetadataSchema),
    travelRule: t.Optional(TravelRuleSchema),
  },
  { description: 'A request to create a transfer.' },
)

export const DepositTravelRuleVaspSchema = t.Object(
  {
    identifier: t.Optional(
      t.String({
        example: '5493001KJTIIGC8Y1R17',
        description:
          'Identifier of the Virtual Asset Service Provider (VASP), passed through as provided.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Fidelity Digital Asset Services, LLC',
        description: 'The name of the Virtual Asset Service Provider (VASP).',
      }),
    ),
  },
  {
    example: { identifier: '5493001KJTIIGC8Y1R17', name: 'Fidelity Digital Asset Services, LLC' },
    description:
      'Information about the Virtual Asset Service Provider (VASP) for a deposit\ntravel rule submission.\n\n> **Deprecation Notice:** Superseded by\n> `DepositTravelRuleOriginator.financialServiceProvider`. Accepted for backward\n> compatibility; no removal date has been announced. The deposit originator\n> accepts `identifier.type: registry_id` only, as a UUID; `lei` is rejected. The\n> legacy `identifier` string is passed through unchanged and is not a substitute\n> for a registry ID. Do not send this field and `financialServiceProvider` for the\n> same party.',
    deprecated: true,
  },
)

export const DepositTravelRuleOriginatorSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.String({
        example: '123456789',
        description:
          "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
      }),
    ),
    name: t.Optional(
      t.String({ example: 'John Doe', description: 'Full name of the originator.' }),
    ),
    address: t.Optional(PhysicalAddressSchema),
    financialInstitution: t.Optional(
      t.String({
        example: 'PayPal, Inc.',
        description:
          'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with `identifier.type: registry_id`. Do not\n> send both fields for the same party.',
        deprecated: true,
      }),
    ),
    virtualAssetServiceProvider: t.Optional(DepositTravelRuleVaspSchema),
    financialServiceProvider: t.Optional(FinancialServiceProviderSchema),
    personalId: t.Optional(
      t.String({
        example: '123-45-6789',
        description:
          "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
      }),
    ),
    dateOfBirth: t.Optional(DateOfBirthSchema),
    walletType: t.Optional(
      t.UnionEnum(['custodial', 'self_custody'], {
        example: 'custodial',
        description: "The type of the originator's wallet.",
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
    description: 'Originator information for a deposit travel rule submission.',
  },
)

export const DepositTravelRuleBeneficiarySchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Jane Smith', description: 'Full name of the beneficiary.' }),
    ),
  },
  {
    example: { name: 'Jane Smith' },
    description: 'Beneficiary information for a deposit travel rule submission.',
  },
)

export const DepositTravelRuleRequestSchema = t.Object(
  {
    isSelf: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates whether the user attests that the originating wallet belongs to them.',
      }),
    ),
    isIntermediary: t.Optional(IsIntermediarySchema),
    attestVerifiedWalletOwnership: t.Optional(
      t.Boolean({
        example: true,
        description:
          "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
      }),
    ),
    originator: t.Optional(DepositTravelRuleOriginatorSchema),
    beneficiary: t.Optional(DepositTravelRuleBeneficiarySchema),
  },
  {
    example: {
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
    description:
      'Request body for submitting travel rule information for a deposit transfer. Required fields vary by jurisdiction.',
  },
)

export const DepositTravelRuleResponseSchema = t.Object(
  {
    status: TravelRuleStatusSchema,
    missingFields: t.Optional(
      t.Array(t.String({ example: 'originator.name' }), {
        example: ['originator.address.countryCode'],
        description:
          'List of field paths that are still required to complete travel rule compliance. Each entry is a dot-separated path (e.g., "originator.name", "originator.address.countryCode"). Empty when status is "completed".',
      }),
    ),
    reason: t.Optional(
      t.String({
        example: 'Originator date of birth is required.',
        description:
          'Additional context about the current status. Present when status is `incomplete` to explain what needs to be fixed before the transfer can proceed.',
      }),
    ),
  },
  {
    example: { status: 'incomplete', missingFields: ['originator.address.countryCode'] },
    description: 'Response from submitting travel rule information for a deposit transfer.',
  },
)

export const PaymentSessionIdSchema = t.String({
  pattern: '^paymentSession_[a-f0-9\\-]{36}$',
  example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
})

export const PaymentTargetNetworkSchema = t.UnionEnum(['base', 'base-sepolia'], {
  example: 'base',
  description:
    'The blockchain network supported for payment session targets. Testnet networks are only available in sandbox environments.',
  default: undefined,
})

export const PaymentTargetWalletSchema = t.Object(
  { address: BlockchainAddressSchema, network: t.Optional(PaymentTargetNetworkSchema) },
  {
    example: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
    title: 'Payment Target Wallet',
    description: 'A blockchain wallet address used as a payment target (merchant recipient).',
  },
)

export const PaymentSessionTargetSchema = t.Union(
  [PaymentTargetWalletSchema, TransfersAccountSchema],
  { description: 'The target of the payment.' },
)

export const PaymentExpiriesSchema = t.Object(
  {
    authorizationExpiresAt: t.Optional(
      t.Date({
        example: '2025-12-31T23:59:59.000Z',
        description:
          'The UTC ISO 8601 timestamp after which authorization attempts are rejected. Defaults to now + 1 day if omitted. The session remains in its current pre-authorization status; the merchant must explicitly cancel the session.',
      }),
    ),
    captureExpiresAt: t.Optional(
      t.Date({
        example: '2026-01-15T23:59:59.000Z',
        description:
          'The UTC ISO 8601 timestamp after which capture attempts are rejected. Defaults to now + 7 days if omitted. The session remains in its current status; the merchant must explicitly void to release uncaptured funds.',
      }),
    ),
    refundExpiresAt: t.Optional(
      t.Date({
        example: '2026-02-15T23:59:59.000Z',
        description:
          'The UTC ISO 8601 timestamp after which refund attempts are rejected. Defaults to now + 30 days if omitted. The session remains in its current status; the refund window is simply closed.',
      }),
    ),
  },
  {
    example: {
      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
      captureExpiresAt: '2026-01-15T23:59:59.000Z',
      refundExpiresAt: '2026-02-15T23:59:59.000Z',
    },
    description:
      'Deadlines for each stage of the payment session lifecycle. All fields are optional; when omitted from a create request, the following defaults apply: `authorizationExpiresAt` = now + 1 day, `captureExpiresAt` = now + 7 days, `refundExpiresAt` = now + 30 days.\n\nExpiries must satisfy `authorizationExpiresAt` ≤ `captureExpiresAt` ≤ `refundExpiresAt`. The API returns a 400 error if this constraint is violated.\n\nEach deadline acts as a guard — after it passes, the corresponding action is rejected, but the session remains in its current status. No automatic state transitions occur; the merchant must take explicit action (e.g., cancel or void) to move the session to a terminal state.',
  },
)

export const PaymentSourceNetworkSchema = t.UnionEnum(
  [
    'arbitrum',
    'arbitrum-sepolia',
    'avalanche',
    'base',
    'base-sepolia',
    'ethereum',
    'ethereum-sepolia',
    'optimism',
    'optimism-sepolia',
    'polygon',
    'polygon-amoy',
    'solana',
    'solana-devnet',
  ],
  {
    example: 'base',
    description:
      'The blockchain network supported for payment session sources. Testnet networks are only available in sandbox environments.',
    default: undefined,
  },
)

export const PaymentSourceWalletSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    network: t.Optional(PaymentSourceNetworkSchema),
    asset: t.Optional(AssetSchema),
  },
  {
    example: {
      address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
      network: 'base',
      asset: 'usdc',
    },
    title: 'Payment Source Wallet',
    description: 'A blockchain wallet address used as a payment source.',
  },
)

export const PaymentSourceCoinbaseSchema = t.Object(
  {
    coinbaseUserId: t.String({
      example: 'coinbase_user_abc123',
      description: 'The unique identifier of the payer within Coinbase.',
    }),
  },
  {
    title: 'Payment Source Coinbase',
    description: 'A Coinbase account authenticated via OAuth, used as a payment source.',
  },
)

export const PaymentSessionSourceSchema = t.Union(
  [PaymentSourceWalletSchema, PaymentSourceCoinbaseSchema],
  {
    example: {
      address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
      network: 'base',
      asset: 'usdc',
    },
    description:
      'The source of the payment. Can be either an onchain wallet address or a Coinbase account authenticated via OAuth.',
  },
)

export const PaymentSessionStatusSchema = t.UnionEnum(
  [
    'created',
    'canceled',
    'authorization_pending',
    'authorization_succeeded',
    'authorization_failed',
    'capture_pending',
    'capture_succeeded',
    'capture_failed',
    'void_pending',
    'void_succeeded',
    'void_failed',
    'refund_pending',
    'refund_succeeded',
    'refund_failed',
  ],
  {
    example: 'created',
    description:
      'The most recent meaningful event on the payment session.\nFor session-level milestones the value is one of `created` or `canceled`. For action outcomes the value follows the pattern `{action}_{result}` — e.g. `authorization_succeeded`, `capture_pending`, `refund_failed`.',
    default: undefined,
  },
)

export const PaymentSessionBalancesSchema = t.Object(
  {
    capturable: t.Optional(
      t.String({
        example: '1.00',
        description:
          'Authorized funds not yet captured or voided. Decreases with each capture or void.',
      }),
    ),
    captured: t.Optional(
      t.String({ example: '0', description: 'Total funds captured across all captures.' }),
    ),
    refundable: t.Optional(
      t.String({
        example: '0',
        description: 'Captured funds not yet refunded. Equals `captured` minus `refunded`.',
      }),
    ),
    refunded: t.Optional(
      t.String({ example: '0', description: 'Total funds refunded across all refunds.' }),
    ),
  },
  {
    example: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
    description:
      "Running totals tracking how funds move through the session. All amounts are decimal representations denominated in the session's `asset`.",
  },
)

export const AuthorizationIdSchema = t.String({
  pattern: '^authorization_[a-f0-9\\-]{36}$',
  example: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the authorization, a UUID prefixed by `authorization_`.',
})

export const PaymentActionStatusSchema = t.UnionEnum(['pending', 'succeeded', 'failed'], {
  example: 'pending',
  description: 'The current status of a payment action (authorization, capture, void, or refund).',
  default: undefined,
})

export const PaymentErrorSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: 'insufficient_funds', description: 'A machine-readable error code.' }),
    ),
    message: t.Optional(
      t.String({
        example: 'The payer does not have sufficient funds.',
        description: 'A human-readable description of the error.',
      }),
    ),
    occurredAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:00:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the error occurred.',
      }),
    ),
  },
  {
    example: {
      code: 'insufficient_funds',
      message: 'The payer does not have sufficient funds.',
      occurredAt: '2025-06-15T12:00:00.000Z',
    },
    description: 'An error that occurred during a payment operation.',
  },
)

export const ExternalReferenceIdSchema = t.String({
  maxLength: 256,
  example: 'merchant-reference-abc123',
  description:
    "A merchant-provided internal identifier for a resource from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
})

export const CustomerReferenceCodeSchema = t.String({
  maxLength: 128,
  example: 'REF-ABC123',
  description:
    'A short customer-facing reference for an operation. It must not contain personally identifiable information (PII) or payment credentials.',
})

export const OperationCustomerDisplaySchema = t.Object(
  { referenceCode: t.Optional(CustomerReferenceCodeSchema) },
  {
    example: { referenceCode: 'REF-ABC123' },
    title: 'Operation Customer Display',
    description: 'Customer-facing display information for a payment operation.',
  },
)

export const OnchainTransactionSchema = t.Object(
  {
    transactionHash: t.String({
      example: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
      description: 'The blockchain transaction hash.',
    }),
    network: PaymentSourceNetworkSchema,
  },
  { description: 'An onchain transaction associated with a payment action.' },
)

export const AuthorizationSchema = t.Object(
  {
    authorizationId: t.Optional(AuthorizationIdSchema),
    paymentSessionId: t.Optional(PaymentSessionIdSchema),
    status: t.Optional(PaymentActionStatusSchema),
    amount: t.Optional(
      t.String({
        example: '1.00',
        description:
          "A decimal representation of the authorized amount, denominated in the session's `asset`.",
      }),
    ),
    error: t.Optional(PaymentErrorSchema),
    message: t.Optional(
      t.String({
        example: 'Your payment was successfully submitted',
        description:
          'A human-readable message describing the outcome or status for display. Returned for x402 authorizations; omitted for other authorization flows unless documented otherwise.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    source: t.Optional(PaymentSessionSourceSchema),
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
            network: 'base',
          },
        ],
        description: 'The onchain transactions associated with this authorization.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:00:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the authorization was created.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:01:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the authorization was last updated.',
      }),
    ),
  },
  {
    example: {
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
    description:
      "A hold placed on the payer's funds. Once authorized, the merchant can capture (collect) the funds. Only one authorization is allowed per session.",
  },
)

export const CaptureIdSchema = t.String({
  pattern: '^capture_[a-f0-9\\-]{36}$',
  example: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the capture, a UUID prefixed by `capture_`.',
})

export const CaptureSchema = t.Object(
  {
    captureId: t.Optional(CaptureIdSchema),
    paymentSessionId: t.Optional(PaymentSessionIdSchema),
    status: t.Optional(PaymentActionStatusSchema),
    amount: t.Optional(
      t.String({
        example: '1.00',
        description:
          "A decimal representation of the captured amount, denominated in the session's `asset`.",
      }),
    ),
    finalCapture: t.Boolean({
      example: true,
      description:
        'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
    }),
    error: t.Optional(PaymentErrorSchema),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
            network: 'base',
          },
        ],
        description: 'The onchain transactions associated with this capture.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:20:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the capture was created.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:21:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the capture was last updated.',
      }),
    ),
  },
  {
    example: {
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
    description:
      "A collection of authorized funds. Multiple partial captures are allowed up to the authorized amount. Each capture settles funds to the merchant's target.",
  },
)

export const VoidIdSchema = t.String({
  pattern: '^void_[a-f0-9\\-]{36}$',
  example: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the void, a UUID prefixed by `void_`.',
})

export const VoidSchema = t.Object(
  {
    voidId: t.Optional(VoidIdSchema),
    paymentSessionId: t.Optional(PaymentSessionIdSchema),
    status: t.Optional(PaymentActionStatusSchema),
    amount: t.Optional(
      t.String({
        example: '1.00',
        description:
          "A decimal representation of the voided amount, denominated in the session's `asset`.",
      }),
    ),
    error: t.Optional(PaymentErrorSchema),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
            network: 'base',
          },
        ],
        description: 'The onchain transactions associated with this void.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:30:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the void was created.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:31:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the void was last updated.',
      }),
    ),
  },
  {
    example: {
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
    description:
      'A release of uncaptured authorized funds back to the payer. Voids release all remaining capturable funds in a single operation, including after partial refunds as long as a capturableAmount remains.',
  },
)

export const RefundIdSchema = t.String({
  pattern: '^refund_[a-f0-9\\-]{36}$',
  example: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the refund, a UUID prefixed by `refund_`.',
})

export const RefundWalletSchema = t.Object(
  { address: BlockchainAddressSchema },
  {
    title: 'Refund Wallet',
    description:
      'An onchain address from which funds are pulled to fund the refund. Network and asset are inferred from the payment session.',
  },
)

export const RefundCoinbaseSchema = t.Object(
  {
    coinbaseUserId: t.String({
      example: 'coinbase_user_abc123',
      description: 'The unique identifier of the Coinbase retail account.',
    }),
    asset: AssetSchema,
  },
  {
    example: { coinbaseUserId: 'coinbase_user_abc123', asset: 'usdc' },
    title: 'Refund Coinbase',
    description:
      "The merchant's Coinbase retail account the refund is paid from, identified by `coinbaseUserId`.",
  },
)

export const RefundSourceSchema = t.Union(
  [TransfersAccountSchema, RefundWalletSchema, RefundCoinbaseSchema],
  {
    description:
      'The source from which a refund is funded: a CDP account (`accountId`), an onchain address (`address`), or a Coinbase retail account (`coinbaseUserId`).',
  },
)

export const RefundSchema = t.Object(
  {
    refundId: t.Optional(RefundIdSchema),
    paymentSessionId: t.Optional(PaymentSessionIdSchema),
    source: t.Optional(RefundSourceSchema),
    status: t.Optional(PaymentActionStatusSchema),
    amount: t.Optional(
      t.String({
        example: '0.50',
        description:
          "A decimal representation of the refunded amount, denominated in the session's `asset`.",
      }),
    ),
    reason: t.Optional(
      t.String({
        example: 'Customer returned the item.',
        description: 'The reason for the refund.',
      }),
    ),
    error: t.Optional(PaymentErrorSchema),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
            network: 'base',
          },
        ],
        description: 'The onchain transactions associated with this refund.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:40:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the refund was created.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:41:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the refund was last updated.',
      }),
    ),
  },
  {
    example: {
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
    description:
      'A return of previously captured funds to the payer. Multiple partial refunds are allowed up to the total captured amount.',
  },
)

export const PaymentRedirectSchema = t.Object(
  { failureUrl: t.Optional(UrlSchema), successUrl: t.Optional(UrlSchema) },
  {
    example: {
      failureUrl: 'https://merchant.example.com/payment/failed',
      successUrl: 'https://merchant.example.com/payment/success',
    },
    description:
      'Redirect URLs used to direct the payer after a web-based payment flow completes or fails.',
  },
)

export const CustomerDisplaySchema = t.Object(
  {
    merchantName: t.Optional(
      t.String({
        maxLength: 128,
        example: 'Acme Store',
        description:
          "The merchant name to display on the payment UI. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
      }),
    ),
    displayAmount: t.Optional(
      t.Object(
        {
          amount: t.String({
            example: '1.37',
            description: 'The display amount as a decimal string (e.g., `"1.37"`).',
          }),
          currency: t.String({
            example: 'cad',
            description:
              'An ISO 4217 currency code in lowercase for the display amount (e.g., `cad`, `usd`).',
          }),
        },
        {
          example: { amount: '1.37', currency: 'cad' },
          description:
            "The amount to present to the payer, which may differ from the authoritative settlement amount and asset. Commonly used when the payer's local currency differs from the settlement currency (e.g., charging in USD but displaying the equivalent in CAD). Stored and returned as-is — no cross-validation is performed against the authoritative `amount` and `asset`. Both `amount` and `currency` must be provided together.",
        },
      ),
    ),
    orderCode: t.Optional(
      t.String({
        maxLength: 128,
        example: 'ORDER-ABC123',
        description:
          'A customer-visible code for the overall order. When omitted, CDP generates one and returns it. It must not contain personally identifiable information (PII) or payment credentials.',
      }),
    ),
  },
  {
    example: { merchantName: 'Acme Store', displayAmount: { amount: '1.37', currency: 'cad' } },
    title: 'Customer Display',
    description:
      'Merchant-provided display data shown to the payer during checkout. All fields are informational only — stored and returned as-is, with no effect on payment processing, settlement, or validation.',
  },
)

export const PaymentSessionSchema = t.Object(
  {
    paymentSessionId: t.Optional(PaymentSessionIdSchema),
    entityId: t.Optional(
      t.String({
        example: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The ID of the entity that owns the payment session.',
      }),
    ),
    amount: t.Optional(
      t.String({
        example: '1.00',
        description: 'A decimal representation of the payment amount, denominated in `asset`.',
      }),
    ),
    asset: t.Optional(AssetSchema),
    target: t.Optional(PaymentSessionTargetSchema),
    autoCapture: t.Optional(
      t.Boolean({
        example: false,
        description:
          'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
        default: false,
      }),
    ),
    expiries: t.Optional(PaymentExpiriesSchema),
    source: t.Optional(PaymentSessionSourceSchema),
    status: t.Optional(PaymentSessionStatusSchema),
    balances: t.Optional(PaymentSessionBalancesSchema),
    authorizations: t.Optional(
      t.Array(AuthorizationSchema, { description: 'The authorizations for this payment session.' }),
    ),
    captures: t.Optional(
      t.Array(CaptureSchema, { description: 'The captures for this payment session.' }),
    ),
    voids: t.Optional(t.Array(VoidSchema, { description: 'The voids for this payment session.' })),
    refunds: t.Optional(
      t.Array(RefundSchema, { description: 'The refunds for this payment session.' }),
    ),
    url: t.ReadonlyOptional(UrlSchema),
    x402Url: t.ReadonlyOptional(UrlSchema),
    redirect: t.Optional(PaymentRedirectSchema),
    customerDisplay: t.Optional(CustomerDisplaySchema),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(
      t.String({
        maxLength: 256,
        example: 'merchant-order-abc123',
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
      }),
    ),
    cancellationReason: t.Optional(
      t.String({
        example: 'Customer requested cancellation.',
        description:
          'The reason the payment session was canceled. Only present when the session has been canceled.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:00:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the payment session was created.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-06-15T12:05:00.000Z',
        description: 'The UTC ISO 8601 timestamp at which the payment session was last updated.',
      }),
    ),
  },
  {
    example: {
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
    description:
      'Tracks the full lifecycle of a payment from creation through settlement. Typical flow: **Create** → **Authorize** (via payment method) → **Capture**. Optional: **Void** to release uncaptured funds, or **Refund** to return captured funds.',
  },
)

export const PersonSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'John Doe', description: 'Full legal name of the person.' }),
    ),
    address: t.Optional(PhysicalAddressSchema),
  },
  {
    example: {
      name: 'John Doe',
      address: {
        line1: '123 Market St',
        city: 'San Francisco',
        state: 'CA',
        postCode: '94105',
        countryCode: 'US',
      },
    },
    description: 'A natural person, identified by name and physical address.',
  },
)

export const PaymentSessionComplianceSchema = t.Intersect(
  [ComplianceSchema, t.Object({ buyer: t.Optional(PersonSchema) })],
  {
    example: {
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
    description:
      'Compliance context for a payment session request. Extends the base Compliance schema with buyer information required for travel rule obligations.\nThis object is request-only — it is never echoed back in responses.',
  },
)

export const CreatePaymentSessionRequestSchema = t.Object(
  {
    amount: t.String({
      example: '1.00',
      description: 'A decimal representation of the payment amount, denominated in `asset`.',
    }),
    asset: AssetSchema,
    target: PaymentSessionTargetSchema,
    expiries: t.Optional(PaymentExpiriesSchema),
    redirect: t.Optional(PaymentRedirectSchema),
    autoCapture: t.Optional(
      t.Boolean({
        example: false,
        description:
          'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
        default: false,
      }),
    ),
    externalReferenceId: t.Optional(
      t.String({
        maxLength: 256,
        example: 'merchant-order-abc123',
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
      }),
    ),
    customerDisplay: t.Optional(CustomerDisplaySchema),
    metadata: t.Optional(MetadataSchema),
    compliance: t.Optional(PaymentSessionComplianceSchema),
  },
  { description: 'A request to create a new payment session.' },
)

export const CancelPaymentSessionRequestSchema = t.Object(
  {
    cancellationReason: t.Optional(
      t.String({
        example: 'Customer requested cancellation.',
        description: 'The reason for cancelling the payment session.',
      }),
    ),
  },
  { description: 'A request to cancel a payment session.' },
)

export const EIP712DomainSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Permit2', description: 'The name of the DApp or protocol.' }),
    ),
    version: t.Optional(
      t.String({ example: '1', description: 'The version of the DApp or protocol.' }),
    ),
    chainId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The chain ID of the EVM network.',
      }),
    ),
    verifyingContract: t.Optional(
      t.String({
        pattern: '^0x[a-fA-F0-9]{40}$',
        example: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
        description: 'The 0x-prefixed EVM address of the verifying smart contract.',
      }),
    ),
    salt: t.Optional(
      t.String({
        pattern: '^0x[a-fA-F0-9]{64}$',
        example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
        description: 'The optional 32-byte 0x-prefixed hex salt for domain separation.',
      }),
    ),
  },
  {
    example: {
      name: 'Permit2',
      chainId: 1,
      verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
    },
    description: 'The domain of the EIP-712 typed data.',
  },
)

export const EIP712TypesSchema = t.Object(
  {},
  {
    example: {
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
    description:
      'A mapping of struct names to an array of type objects (name + type).\nEach key corresponds to a type name (e.g., "`EIP712Domain`", "`PermitTransferFrom`").\n',
  },
)

export const EIP712MessageSchema = t.Object(
  {
    domain: EIP712DomainSchema,
    types: EIP712TypesSchema,
    primaryType: t.String({
      example: 'PermitTransferFrom',
      description:
        'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
    }),
    message: t.Object(
      {},
      {
        example: {
          permitted: { token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', amount: '1000000' },
          spender: '0x1111111254EEB25477B68fb85Ed929f73A960582',
          nonce: '0',
          deadline: '1716239020',
        },
        description:
          'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
      },
    ),
  },
  {
    example: {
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
    description: 'The message to sign using EIP-712.',
  },
)

export const EIP3009PayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('eip3009', { example: 'eip3009', description: 'The payload type.' }),
    data: EIP712MessageSchema,
  },
  {
    example: {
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
    title: 'EIP-3009 Payload',
    description:
      'An EIP-3009 TransferWithAuthorization typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature.',
  },
)

export const Permit2PayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_cg4059d2-b068-6ih9-dha1-eee44f157336',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('permit2', { example: 'permit2', description: 'The payload type.' }),
    data: EIP712MessageSchema,
  },
  {
    example: {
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
    title: 'Permit2 Payload',
    description:
      'A Permit2 PermitTransferFrom typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature.',
  },
)

export const Erc20ApprovalPayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_bf3948c1-a957-5gh8-cgf0-ddd33e046225',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('erc20_approval', {
      example: 'erc20_approval',
      description: 'The payload type.',
    }),
    data: t.Object(
      {
        chainId: t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The EVM chain ID for the transaction.',
        }),
        to: t.String({
          pattern: '^0x[a-fA-F0-9]{40}$',
          example: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
          description: 'The 0x-prefixed address of the ERC-20 token contract to approve.',
        }),
        data: t.String({
          example:
            '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3000000000000000000000000ffffffffffffffffffffffffffffffffffffffff',
          description: 'The ABI-encoded `approve()` calldata.',
        }),
        value: t.String({
          example: '0',
          description: 'The native token value to send (always `"0"` for approvals).',
        }),
        gas: t.Optional(
          t.String({
            example: '63804',
            description: 'The estimated gas limit for the transaction.',
          }),
        ),
        maxFeePerGas: t.Optional(
          t.String({
            example: '1751588354',
            description: 'The maximum fee per gas unit (EIP-1559).',
          }),
        ),
        maxPriorityFeePerGas: t.Optional(
          t.String({
            example: '1000000000',
            description: 'The maximum priority fee per gas unit (EIP-1559).',
          }),
        ),
      },
      {
        example: {
          chainId: 1,
          to: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
          data: '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3000000000000000000000000ffffffffffffffffffffffffffffffffffffffff',
          value: '0',
          gas: '63804',
          maxFeePerGas: '1751588354',
          maxPriorityFeePerGas: '1000000000',
        },
        description: 'An EVM transaction object. Send via `eth_sendTransaction`.',
      },
    ),
  },
  {
    example: {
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
    title: 'ERC-20 Approval Payload',
    description:
      'An ERC-20 approval transaction payload. The payer must send `data` as an EVM transaction via `eth_sendTransaction` and return the resulting transaction hash.',
  },
)

export const SpendPermissionPayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_dh5170e3-c179-7jk0-eib2-fff55g268447',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('spend_permission', {
      example: 'spend_permission',
      description: 'The payload type.',
    }),
    data: EIP712MessageSchema,
  },
  {
    example: {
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
    title: 'Spend Permission Payload',
    description:
      "A spend permission EIP-712 typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. This grants a spender the ability to transfer tokens from the payer's smart account under the specified constraints (allowance, period, expiry).",
  },
)

export const OnchainSignaturePayloadSchema = t.Union(
  [
    EIP3009PayloadSchema,
    Permit2PayloadSchema,
    Erc20ApprovalPayloadSchema,
    SpendPermissionPayloadSchema,
  ],
  {
    description:
      'A single onchain payload the payer must process to complete an onchain payment option. Inspect `type` to determine how to handle the `data` field:\n- `eip3009` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `permit2` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `erc20_approval` — send `data` via `eth_sendTransaction`, return the transaction hash.\n- `spend_permission` — pass `data` to `eth_signTypedData_v4`, return the signature.',
  },
)

export const WalletAuthorizationOptionSchema = t.Object(
  {
    optionId: t.String({
      example: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'The unique identifier of the authorization option.',
    }),
    source: PaymentSourceWalletSchema,
    amount: t.String({
      example: '1.00',
      description:
        'A decimal representation of the amount the payer would pay if they choose this option, denominated in `asset`. May differ from the session amount when paying in a different asset.',
    }),
    asset: AssetSchema,
    network: PaymentSourceNetworkSchema,
    payloads: t.Array(OnchainSignaturePayloadSchema, {
      example: [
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
      description:
        'The payloads the payer must sign or submit to authorize the payment via this option.',
    }),
  },
  {
    example: {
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
    title: 'Wallet Authorization Option',
    description:
      'An authorization option for completing payment via a wallet. Specifies the currency, amount, and network the payer would pay on, and the payloads the payer must sign or submit.',
  },
)

export const WalletAuthorizationFundsRequirementSchema = t.Object(
  {
    asset: AssetSchema,
    network: PaymentSourceNetworkSchema,
    currentBalance: t.String({
      example: '0.40',
      description:
        "A decimal representation of the address's current balance of `asset` on this `network`.",
    }),
    requiredBalance: t.String({
      example: '1.00',
      description:
        'A decimal representation of the balance of `asset` the payer must hold on this `network` to become eligible to authorize the payment.',
    }),
  },
  {
    example: { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
    title: 'Wallet Authorization Funds Requirement',
    description:
      'Describes, for one enabled (network, asset) combination, what the payer would need to fund a source address with so that it becomes eligible to authorize the payment. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings, formatted the same way as `WalletAuthorizationOption.amount`.',
  },
)

export const IneligibleWalletAuthorizationAddressSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    code: t.UnionEnum(
      ['insufficient_funds', 'superseded_by_preferred_option', 'option_unavailable'],
      {
        example: 'insufficient_funds',
        description:
          'A machine-readable code indicating why this address has no eligible authorization option. The enum is closed — any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'The payer does not have sufficient funds.',
      description:
        'A human-readable, English-language description of why this address has no eligible authorization option. Suitable for surfacing in product UIs — does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
    }),
    fundsRequired: t.Optional(
      t.Array(WalletAuthorizationFundsRequirementSchema, {
        example: [
          { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
          { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
        ],
        description:
          "The funding options for this address, one entry per (network, asset) combination the payer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array. Absent for every other `code`. For `option_unavailable` the address already holds enough funds. For `superseded_by_preferred_option` another option was preferred.",
      }),
    ),
  },
  {
    example: {
      address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
      code: 'insufficient_funds',
      message: 'The payer does not have sufficient funds.',
      fundsRequired: [
        { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
        { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
      ],
    },
    title: 'Ineligible Wallet Authorization Address',
    description:
      'A requested payer wallet address that has no eligible authorization option for this payment session, along with a machine- and human-readable reason.',
  },
)

export const WalletAuthorizationOptionsResponseSchema = t.Object(
  {
    options: t.Array(WalletAuthorizationOptionSchema, {
      example: [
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
      description: 'The available wallet authorization options.',
    }),
    ineligibleAddresses: t.Array(IneligibleWalletAuthorizationAddressSchema, {
      example: [],
      description:
        'Requested payer addresses that have no eligible authorization option, each with a `code` explaining why. Empty when every requested address can authorize the payment.',
    }),
  },
  {
    description:
      'The available wallet authorization options for a payment session. Each option describes one way the payer can authorize the payment from their wallet. Present the options to the payer and let them choose one. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why.',
  },
)

export const OnchainSignedPayloadSchema = t.Object(
  {
    payloadId: t.Optional(
      t.String({
        example: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The unique identifier of the signed payload.',
      }),
    ),
    signature: t.Optional(
      t.String({
        example:
          '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        description:
          "The output from processing the payload. For `eip3009`, `permit2`, and `spend_permission` types, this is the cryptographic signature returned by `eth_signTypedData_v4`. For `erc20_approval` types, this is the transaction hash returned by `eth_sendTransaction`. For `solana_subscription`, this is the payer's 64-byte ed25519 signature extracted from the signed Solana transaction and base58-encoded, not the signed transaction bytes or `0x`-prefixed hex.",
      }),
    ),
  },
  {
    example: {
      payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      signature:
        '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
    },
    description:
      "A processed onchain payload containing the payload ID and the payer's signature or transaction hash. The `signature` value depends on the original payload `type`:\n- `eip3009` / `permit2` / `spend_permission` — a hex-encoded signature from `eth_signTypedData_v4`.\n- `erc20_approval` — a hex-encoded transaction hash from `eth_sendTransaction`.\n- `solana_subscription` — the 64-byte ed25519 signature for the payer that\n  signed, extracted from the signed Solana transaction and base58-encoded.\n  Not the signed transaction bytes, and not `0x`-prefixed hex.",
  },
)

export const WalletAuthorizationRequestSchema = t.Object(
  {
    optionId: t.String({
      example: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description:
        'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
    }),
    signedPayloads: t.Array(OnchainSignedPayloadSchema, {
      example: [
        {
          payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
          signature:
            '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        },
      ],
      description:
        'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
    }),
    metadata: t.Optional(MetadataSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
  },
  {
    example: {
      optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      signedPayloads: [
        {
          payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
          signature:
            '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        },
      ],
    },
    description:
      'A request to authorize a payment session using a wallet. The payer selects one of the options returned by the wallet authorization options endpoint and submits the signed payloads.',
  },
)

export const CoinbaseAuthorizationRequestSchema = t.Object(
  {
    metadata: t.Optional(MetadataSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
  },
  {
    description:
      "A request to authorize a payment session using the payer's Coinbase account authenticated via OAuth.",
  },
)

export const MandateIdSchema = t.String({
  pattern: '^mandate_[a-f0-9\\-]{36}$',
  example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
})

export const MandateAuthorizationRequestSchema = t.Object(
  {
    mandateId: MandateIdSchema,
    metadata: t.Optional(MetadataSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
  },
  {
    example: { mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad' },
    description:
      "A request to authorize a payment session against a mandate in `approval_succeeded` status, using the mandate's existing approval. No fresh signature is required. The charge must fall within the mandate's `policy`.",
  },
)

export const CreateCaptureRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.String({
        example: '1.00',
        description:
          "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
      }),
    ),
    finalCapture: t.Boolean({
      example: true,
      description:
        'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
    }),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
  },
  {
    example: { amount: '1.00', finalCapture: true },
    description: 'A request to create a capture for a payment session.',
  },
)

export const CreateVoidRequestSchema = t.Object(
  {
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
  },
  {
    description:
      'A request to create a void for a payment session. A void releases all remaining capturable funds back to the payer, including after partial refunds as long as a capturableAmount remains.',
  },
)

export const CreateRefundRequestSchema = t.Object(
  {
    source: RefundSourceSchema,
    amount: t.Optional(
      t.String({
        example: '0.50',
        description:
          "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
      }),
    ),
    reason: t.Optional(
      t.String({
        example: 'Customer returned the item.',
        description: 'The reason for the refund.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    externalReferenceId: t.Optional(ExternalReferenceIdSchema),
    customerDisplay: t.Optional(OperationCustomerDisplaySchema),
  },
  {
    example: {
      source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
      amount: '0.50',
      reason: 'Customer returned the item.',
    },
    description: 'A request to create a refund for a payment session.',
  },
)

export const MandateStatusSchema = t.UnionEnum(
  [
    'created',
    'approval_pending',
    'approval_succeeded',
    'approval_failed',
    'revocation_pending',
    'revocation_succeeded',
    'revocation_failed',
    'canceled',
  ],
  {
    example: 'approval_succeeded',
    description:
      'The most recent action on the mandate. `status` is an informational indicator of the latest transition; it is not the source of truth for what has durably happened. Read the timestamps for that: `approvedAt`, `canceledAt`, and `revokedAt` each record a durable milestone independently of `status`.\n\n- `created`: the mandate exists but no approval has been attempted. No\n  source attached. Not usable.\n\n\n- `approval_pending`: an approval is in flight. Not usable. Emits\n  `acceptance.mandate.approval_initiated`.\n\n\n- `approval_succeeded`: the mandate has a source and is usable.\n\n- `approval_failed`: the last approval attempt failed. Not usable. Submit\n  a new approval to retry.\n\n\n- `revocation_pending`: a wallet revocation is being confirmed on the\n  network. Emits `acceptance.mandate.revocation_initiated`. Resolves to\n  `revocation_succeeded` on success or `revocation_failed` on failure.\n\n\n- `revocation_succeeded`: a wallet revocation removed the spending allowance\n  on-chain (`revokedAt` is set). Terminal.\n\n\n- `revocation_failed`: the last wallet revocation attempt did not complete.\n  The spending allowance was not removed, so the mandate remains usable if it\n  was usable before. Submit a new revocation to retry.\n\n\n- `canceled`: the merchant ended the mandate off-chain (`canceledAt` is set).\n  The on-chain spending allowance may still be live; a later wallet\n  revocation can still move `status` through the `revocation_*` values and\n  set `revokedAt`.\n\n\n**Usable when** `approvedAt` is set, `canceledAt` is null, `revokedAt` is null, and `expiresAt` is null or in the future. Usability is derived from these timestamps, not from `status`: a failed revocation, for example, leaves `status` at `revocation_failed` but the mandate stays usable because the allowance was never removed. Authorization checks the durable conditions in order, and the first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`). Approve a mandate and get wallet approval options use that same order for the in-flight, revoked, canceled, and expired checks. Any other status except `created` or `approval_failed` returns `422` (`mandate_invalid_status`). Those rejections do not change the timestamps. Debit limits are enforced at authorization time.',
    default: undefined,
  },
)

export const MandateSourceWalletSchema = t.Intersect([PaymentSourceWalletSchema, t.Unknown()], {
  example: {
    address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
    network: 'base',
    asset: 'usdc',
  },
  title: 'Mandate Source Wallet',
  description:
    'A blockchain wallet the mandate draws funds from. Extends the shared payment source wallet, requiring `network` and `asset` alongside `address` (the `asset` is what debits against the mandate are drawn in).',
})

export const MandateSourceSchema = MandateSourceWalletSchema

export const MandatePolicyPeriodSchema = t.UnionEnum(['day', 'week', 'month', 'year'], {
  example: 'month',
  description:
    'The rolling window that `maxPerPeriod.amount` applies over. It is a fixed duration measured back from now, not a calendar window. For example, `month` means the trailing 30 days, not the current calendar month.',
  default: undefined,
})

export const MandatePolicyPeriodCapSchema = t.Object(
  {
    amount: t.String({
      example: '500.00',
      description:
        'Max total authorizable in the rolling `period`. Capped at the Coinbase ceiling for `period`.',
    }),
    period: MandatePolicyPeriodSchema,
  },
  {
    example: { amount: '500.00', period: 'month' },
    title: 'Mandate Policy Period Cap',
    description:
      'One rolling cap over `period` (a trailing window, not a calendar period). Send both `amount` and `period`, or omit the object. The stored amount is capped at the Coinbase ceiling for that period. Enforced atomically at authorization so concurrent charges cannot exceed the cap.',
  },
)

export const MandatePolicySchema = t.Object(
  {
    maxPerAuthorization: t.Optional(
      t.String({
        example: '50.00',
        description:
          'Max amount for one authorization. Omit to use the Coinbase default. Capped at the Coinbase ceiling.',
      }),
    ),
    maxPerPeriod: t.Optional(MandatePolicyPeriodCapSchema),
    minSetupBalance: t.Optional(
      t.String({
        example: '10.00',
        description:
          "Optional minimum available balance the payer must have to set up the mandate, denominated in the mandate's `asset`. When set, the mandate can only be approved if the payer's available balance is at least this amount; an approval attempted while the balance is below it is rejected with a `422` (`mandate_policy_violation`). This does not dictate the amount debited: the payment session amount remains the source of truth for what is debited. Omit to use the Coinbase-configured default.",
      }),
    ),
  },
  {
    example: { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
    title: 'Mandate Policy',
    description:
      "Debit caps in the mandate's `asset`. Omit `policy` or send `{}` to default to a Coinbase-configured monthly max. Supplied amounts are capped at Coinbase ceilings. If you set `maxPerPeriod`, include both `amount` and `period`.",
  },
)

export const MandateCustomerDisplaySchema = t.Object(
  {
    merchantName: t.Optional(
      t.String({
        maxLength: 128,
        example: 'Acme Store',
        description:
          "The merchant name to display on the hosted mandate pages. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
      }),
    ),
  },
  {
    example: { merchantName: 'Acme Store' },
    title: 'Mandate Customer Display',
    description:
      'Merchant-provided display data shown to the customer on the hosted mandate pages. All fields are informational only. They are stored and returned as-is and do not affect mandate approval, authorization, or policy enforcement.',
  },
)

export const MandateSchema = t.Object(
  {
    mandateId: MandateIdSchema,
    asset: AssetSchema,
    source: t.Optional(MandateSourceSchema),
    policy: MandatePolicySchema,
    status: MandateStatusSchema,
    expiresAt: t.Optional(
      t.Date({
        example: '2027-06-15T12:00:00.000Z',
        description:
          'The UTC ISO 8601 timestamp after which the mandate can no longer be authorized against. Authorization attempts after this time return `422`; `status` does not change. Omit for no expiry.',
      }),
    ),
    url: t.ReadonlyOptional(UrlSchema),
    revocationUrl: t.ReadonlyOptional(UrlSchema),
    approvalRedirect: t.Optional(PaymentRedirectSchema),
    revocationRedirect: t.Optional(PaymentRedirectSchema),
    customerDisplay: t.Optional(MandateCustomerDisplaySchema),
    approvedAt: t.Optional(
      t.Date({
        example: '2026-08-21T13:55:00.000Z',
        description:
          'The UTC ISO 8601 timestamp at which an approval succeeded and the mandate became usable. Present only once the mandate has been approved; set once, on the successful approval, and unchanged by later transitions. Its presence is the durable signal that the mandate was approved, independent of `status`.',
      }),
    ),
    canceledAt: t.Optional(
      t.Date({
        example: '2026-08-21T14:02:00.000Z',
        description:
          'The UTC ISO 8601 timestamp at which the merchant canceled the mandate off-chain. Present only once the mandate has been canceled. Canceling does not touch the on-chain spending allowance; check `revokedAt` for that.',
      }),
    ),
    revokedAt: t.Optional(
      t.Date({
        example: '2026-08-21T14:12:00.000Z',
        description:
          'The UTC ISO 8601 timestamp at which the spending allowance was removed on-chain by a wallet revocation. Present only once that has happened. Its presence is the single signal that the allowance is gone, independent of `status` (for example, it can be set on a `canceled` mandate whose allowance was later cleaned up).',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    createdAt: t.Date({
      example: '2025-06-15T12:00:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the mandate was created.',
    }),
    updatedAt: t.Date({
      example: '2025-06-15T12:00:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the mandate was last updated.',
    }),
  },
  {
    example: {
      mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      asset: 'usdc',
      source: {
        address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
        network: 'base',
        asset: 'usdc',
      },
      policy: { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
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
    description:
      'A durable, revocable standing authorization to debit a funding `source` without the customer present each time, within its `policy` caps. Payment sessions draw against it by referencing its `mandateId`.\n\n`source` is set once an approval succeeds. `status` reflects the most recent action; the `approvedAt`, `canceledAt`, and `revokedAt` timestamps are the durable record of what has happened. Ending one mandate does not affect other mandates on the same `source`.',
  },
)

export const CreateMandateRequestSchema = t.Object(
  {
    asset: AssetSchema,
    policy: t.Optional(MandatePolicySchema),
    expiresAt: t.Optional(
      t.Date({
        example: '2027-06-15T12:00:00.000Z',
        description:
          'The UTC ISO 8601 timestamp after which this mandate can no longer be authorized against. Omit for a mandate with no expiry.',
      }),
    ),
    approvalRedirect: t.Optional(PaymentRedirectSchema),
    revocationRedirect: t.Optional(PaymentRedirectSchema),
    customerDisplay: t.Optional(MandateCustomerDisplaySchema),
    metadata: t.Optional(MetadataSchema),
  },
  {
    example: {
      asset: 'usdc',
      policy: { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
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
    description:
      'A request to create a new mandate. The merchant is inferred from the API key. The mandate is returned in `created` status with no source. Attach a source next by approving the mandate, using **Get wallet approval options** then **Approve a mandate with a wallet**, which returns a `pending` approval; the mandate becomes `approval_succeeded` once that approval succeeds. The mandate is denominated in `asset`, fixed at creation. `policy` is optional. Omit it or send `{}` to default to a Coinbase-configured monthly max. The response includes the resolved `policy`. If you set `maxPerPeriod`, include both `amount` and `period`.',
  },
)

export const CancelMandateRequestSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        example: 'Customer canceled their subscription.',
        description: 'An optional human-readable reason for canceling the mandate.',
      }),
    ),
  },
  {
    example: { reason: 'Customer canceled their subscription.' },
    description: 'A request to cancel a mandate. The merchant is inferred from the API key.',
  },
)

export const RevocationIdSchema = t.String({
  pattern: '^revocation_[a-f0-9\\-]{36}$',
  example: 'revocation_9d2e7c14-3b8a-4f21-9c66-2a1e5d7b8f03',
  description: 'The ID of a revocation, a UUID prefixed by `revocation_`.',
})

export const RevocationStatusSchema = t.UnionEnum(['pending', 'succeeded', 'failed'], {
  example: 'succeeded',
  description:
    'The status of a wallet revocation attempt:\n\n- `pending`: awaiting network confirmation.\n\n- `succeeded`: the spending allowance has been removed on-chain.\n\n- `failed`: the revocation did not complete (see `error`).',
  default: undefined,
})

export const RevocationSchema = t.Object(
  {
    revocationId: RevocationIdSchema,
    mandateId: MandateIdSchema,
    status: RevocationStatusSchema,
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
            network: 'base',
          },
        ],
        description:
          'Network transactions that remove the spending allowance on-chain. Empty until the revocation has been submitted to the network.',
      }),
    ),
    error: t.Optional(PaymentErrorSchema),
    metadata: t.Optional(MetadataSchema),
    createdAt: t.Date({
      example: '2026-08-21T14:10:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the revocation was created.',
    }),
    updatedAt: t.Date({
      example: '2026-08-21T14:12:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the revocation was last updated.',
    }),
  },
  {
    example: {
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
    description:
      "A record of a wallet revocation: the customer removing the mandate's spending allowance on-chain (see `onchainTransactions`). While it is confirming, the mandate's `status` is `revocation_pending`; on success it becomes `revocation_succeeded` and the mandate's `revokedAt` is set, and on failure it becomes `revocation_failed`. This applies regardless of whether the mandate was previously canceled: a revocation on an already-canceled mandate still moves `status` through the `revocation_*` values and sets `revokedAt`.\n\nTo check whether the spending allowance is still active, read the mandate: `revokedAt` is set once the allowance has been removed.",
  },
)

export const WalletRevocationRequestSchema = t.Object(
  {
    optionId: t.String({
      example: 'opt_b2c3d4e5-f6a7-8901-bcde-f23456789012',
      description:
        'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
    }),
    signedPayloads: t.Array(OnchainSignedPayloadSchema, {
      example: [
        {
          payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
          signature:
            '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        },
      ],
      description:
        'The processed payloads from the customer, corresponding to the payloads in the selected option.',
    }),
    reason: t.Optional(
      t.String({
        example: 'Customer requested that the allowance be removed.',
        description: 'An optional human-readable reason for revoking the spending allowance.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
  },
  {
    example: {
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
    description:
      "A request to remove a mandate's spending allowance on-chain. Submit the `optionId` the customer chose from **Get wallet revocation options** along with their signed payloads. Returns a `pending` revocation that resolves once the network transaction confirms.",
  },
)

export const EIP2612PayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('eip2612', { example: 'eip2612', description: 'The payload type.' }),
    data: EIP712MessageSchema,
  },
  {
    example: {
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
    title: 'EIP-2612 Payload',
    description:
      "An EIP-2612 Permit typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. Used to set up a mandate's reusable credential; the permit stands in for a live per-authorization signature on later authorizations.",
  },
)

export const Permit2AllowancePayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_cg4059d2-b068-6ih9-dha1-eee44f157336',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('permit2', { example: 'permit2', description: 'The payload type.' }),
    data: EIP712MessageSchema,
  },
  {
    example: {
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
    title: 'Permit2 Allowance Payload',
    description:
      'A Permit2 `PermitSingle` (AllowanceTransfer) typed-data payload. It grants the spender a reusable allowance through the canonical Permit2 contract, so it can back repeated charges rather than a single transfer. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. A one-time ERC-20 approval of the Permit2 contract (an `erc20_approval` payload) is required first if the wallet has not yet approved Permit2 for this asset.',
  },
)

export const SolanaSubscriptionPayloadDataSchema = t.Object(
  {
    transaction: t.String({
      format: 'byte',
      example:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description:
        'The unsigned Solana transaction, serialized to bytes and encoded as base64. Pass the decoded bytes to the Solana Wallet Standard `signTransaction` method. Do not POST this field (or the signed transaction bytes) as `OnchainSignedPayload.signature`.',
    }),
  },
  {
    example: {
      transaction:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
    },
    title: 'Solana Subscription Payload Data',
    description:
      'The unsigned Solana transaction the payer signs to approve or revoke a mandate on a Solana wallet source. Decode `transaction` and pass it to the Solana Wallet Standard `signTransaction` method. Submit only the extracted per-signer signature, not the signed transaction.',
  },
)

export const SolanaSubscriptionPayloadSchema = t.Object(
  {
    payloadId: t.String({
      example: 'payload_7c18e4a2-9d53-4b61-8f20-1a6e9c0d4b87',
      description: 'The unique identifier of the payload.',
    }),
    type: t.Literal('solana_subscription', {
      example: 'solana_subscription',
      description: 'The payload type.',
    }),
    data: SolanaSubscriptionPayloadDataSchema,
  },
  {
    example: {
      payloadId: 'payload_7c18e4a2-9d53-4b61-8f20-1a6e9c0d4b87',
      type: 'solana_subscription',
      data: {
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    },
    title: 'Solana Subscription Payload',
    description:
      'An unsigned Solana transaction the payer must sign to approve or revoke a mandate on a Solana wallet source. Decode `data.transaction` from base64 and pass the bytes to the Solana Wallet Standard `signTransaction` method (never `signAndSendTransaction`). Do not submit the signed transaction bytes. From the signed transaction, take the 64-byte ed25519 signature for the payer that signed, base58-encode those 64 bytes, and return that string as `OnchainSignedPayload.signature`.',
  },
)

export const RevocationPayloadSchema = t.Union(
  [
    EIP2612PayloadSchema,
    Permit2AllowancePayloadSchema,
    Erc20ApprovalPayloadSchema,
    SolanaSubscriptionPayloadSchema,
  ],
  {
    description:
      "A single payload the customer signs to remove the mandate's spending allowance on-chain. Each payload sets the allowance to zero using the same credential type that granted it. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: an EIP-2612 `Permit` with `value` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `permit2`: a Permit2 `PermitSingle` with `amount` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `erc20_approval`: an ERC-20 `approve` of `0`; send `data` via\n  `eth_sendTransaction`, return the transaction hash.\n\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). The transaction is `revokeDelegation`.\n  From the signed transaction, extract the 64-byte ed25519 signature for\n  the payer that signed, base58-encode it, and return that string as\n  `OnchainSignedPayload.signature`.",
  },
)

export const WalletMandateRevocationOptionSchema = t.Object(
  {
    optionId: t.String({
      example: 'opt_b2c3d4e5-f6a7-8901-bcde-f23456789012',
      description: 'The unique identifier of the wallet mandate revocation option.',
    }),
    source: MandateSourceWalletSchema,
    payloads: t.Array(RevocationPayloadSchema, {
      example: [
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
      description: 'The payloads the customer must sign to remove the spending allowance.',
    }),
  },
  {
    title: 'Wallet Mandate Revocation Option',
    description:
      "One way the customer can remove the mandate's spending allowance on-chain: a source and the payloads to sign for it.",
  },
)

export const WalletMandateRevocationOptionsResponseSchema = t.Object(
  {
    options: t.Array(WalletMandateRevocationOptionSchema, {
      example: [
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
      description:
        'The available revocation options. At least one is present; when there is no active spending allowance to remove, the request fails with a `422` instead.',
    }),
  },
  {
    title: 'Wallet Mandate Revocation Options Response',
    description: "The ways the customer can remove this mandate's spending allowance on-chain.",
  },
)

export const ApprovalIdSchema = t.String({
  pattern: '^approval_[a-f0-9\\-]{36}$',
  example: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
  description: 'The ID of an approval, a UUID prefixed by `approval_`.',
})

export const ApprovalStatusSchema = t.UnionEnum(['pending', 'succeeded', 'failed'], {
  example: 'succeeded',
  description:
    "The status of an approval attempt:\n\n- `pending`: the submitted source is being bound and verified.\n\n- `succeeded`: the mandate's `source` is attached and its status becomes\n  `approval_succeeded`.\n\n\n- `failed`: the attempt could not be completed (see `error`). The mandate's\n  status becomes `approval_failed`; submit a new approval to retry (which\n  moves it back to `approval_pending`).",
  default: undefined,
})

export const ApprovalSchema = t.Object(
  {
    approvalId: ApprovalIdSchema,
    status: ApprovalStatusSchema,
    source: t.Optional(MandateSourceSchema),
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
            network: 'base',
          },
        ],
        description:
          'Network transactions that grant the spending allowance on-chain. Empty until the approval has been submitted to the network.',
      }),
    ),
    error: t.Optional(PaymentErrorSchema),
    metadata: t.Optional(MetadataSchema),
    createdAt: t.Date({
      example: '2025-06-15T12:04:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the approval was created.',
    }),
    updatedAt: t.Date({
      example: '2025-06-15T12:05:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the approval was last updated.',
    }),
  },
  {
    example: {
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
    description:
      "An attempt to attach a funding source to a mandate and make it usable. A successful approval sets the mandate's `source` and moves the mandate to `approval_succeeded`; a failed one moves the mandate to `approval_failed` and can be retried by submitting a new approval. A mandate holds at most one active source, so at most one approval ever succeeds. The network transactions that grant the spending allowance are on `onchainTransactions`.",
  },
)

export const WalletApprovalRequestSchema = t.Object(
  {
    optionId: t.String({
      example: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description:
        'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
    }),
    signedPayloads: t.Array(OnchainSignedPayloadSchema, {
      example: [
        {
          payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
          signature:
            '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        },
      ],
      description:
        'The processed payloads from the customer, corresponding to the payloads in the selected option.',
    }),
    metadata: t.Optional(MetadataSchema),
  },
  {
    example: {
      optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      signedPayloads: [
        {
          payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
          signature:
            '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        },
      ],
    },
    description:
      'A request to approve a mandate on a wallet source. Submit the `optionId` the customer chose from **Get wallet approval options** along with the signed payloads. This creates a `pending` approval; the mandate becomes `approval_succeeded` once the approval succeeds.',
  },
)

export const ApprovalPayloadSchema = t.Union(
  [
    EIP2612PayloadSchema,
    Permit2AllowancePayloadSchema,
    Erc20ApprovalPayloadSchema,
    SolanaSubscriptionPayloadSchema,
  ],
  {
    description:
      'A single payload the customer signs to approve a mandate on a wallet source. Mandates support allowance-style credentials only, since a mandate must be reusable for later debits when the customer is not present. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: pass `data` to `eth_signTypedData_v4`, return the signature.\n\n- `permit2`: a Permit2 `PermitSingle` (AllowanceTransfer) granting a\n  reusable allowance; pass `data` to `eth_signTypedData_v4`, return the\n  signature. Preceded by a one-time `erc20_approval` of the Permit2 contract\n  when the wallet has not yet approved Permit2 for this asset.\n\n\n- `erc20_approval`: send `data` via `eth_sendTransaction`, return the transaction hash.\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). From the signed transaction, extract the\n  64-byte ed25519 signature for the payer that signed, base58-encode it,\n  and return that string as `OnchainSignedPayload.signature`. Do not\n  submit the signed transaction bytes.',
  },
)

export const WalletMandateApprovalOptionSchema = t.Object(
  {
    optionId: t.String({
      example: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'The unique identifier of the wallet mandate approval option.',
    }),
    source: MandateSourceWalletSchema,
    payloads: t.Array(ApprovalPayloadSchema, {
      example: [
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
      description: 'The payloads the customer must sign to approve this source.',
    }),
  },
  {
    title: 'Wallet Mandate Approval Option',
    description:
      'An option for approving a mandate on a wallet source. Specifies the source (address, network, asset) and the payloads the customer must sign to approve the mandate on that source.',
  },
)

export const WalletMandateApprovalFundsRequirementSchema = t.Object(
  {
    asset: AssetSchema,
    network: PaymentSourceNetworkSchema,
    currentBalance: t.String({
      example: '0.40',
      description:
        "A decimal representation of the address's current balance of `asset` on this `network`.",
    }),
    requiredBalance: t.String({
      example: '1.00',
      description:
        'A decimal representation of the balance of `asset` the customer must hold on this `network` to become eligible to approve the mandate.',
    }),
  },
  {
    example: { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
    title: 'Wallet Mandate Approval Funds Requirement',
    description:
      'Describes, for one enabled (network, asset) combination, what the customer would need to fund a source address with so that it becomes eligible to approve the mandate. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings.',
  },
)

export const IneligibleWalletMandateApprovalAddressesSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    code: t.UnionEnum(['insufficient_funds', 'superseded_by_preferred_option'], {
      example: 'insufficient_funds',
      description:
        'A machine-readable code indicating why this address has no eligible mandate approval option. The enum is closed; any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
      default: undefined,
    }),
    message: t.String({
      example: 'The customer does not have sufficient funds.',
      description:
        'A human-readable, English-language description of why this address has no eligible mandate approval option. Suitable for surfacing in product UIs; does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
    }),
    fundsRequired: t.Optional(
      t.Array(WalletMandateApprovalFundsRequirementSchema, {
        example: [
          { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
          { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
        ],
        description:
          "The funding options for this address, one entry per (network, asset) combination the customer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array.",
      }),
    ),
  },
  {
    example: {
      address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
      code: 'insufficient_funds',
      message: 'The customer does not have sufficient funds.',
      fundsRequired: [
        { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
        { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
      ],
    },
    title: 'Ineligible Wallet Mandate Approval Addresses',
    description:
      'A requested customer wallet address that has no eligible mandate approval option, along with a machine- and human-readable reason.',
  },
)

export const WalletMandateApprovalOptionsResponseSchema = t.Object(
  {
    options: t.Array(WalletMandateApprovalOptionSchema, {
      example: [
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
      description: 'The available wallet mandate approval options.',
    }),
    ineligibleAddresses: t.Array(IneligibleWalletMandateApprovalAddressesSchema, {
      example: [],
      description:
        'Requested customer addresses that have no eligible mandate approval option, each with a `code` explaining why. Empty when every requested address can approve the mandate.',
    }),
  },
  {
    title: 'Wallet Mandate Approval Options Response',
    description:
      "The available options for approving this mandate on a wallet source, one per eligible asset the address can back. Present them to the customer, have them sign the chosen option's payloads, then call **Approve a mandate with a wallet**. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why. This is a stateless read operation and does not modify the mandate.",
  },
)

export const TopUpLinkAmountSchema = t.Intersect(
  [PositiveDecimalSchema, t.String({ pattern: '^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$' })],
  {
    example: '100.00',
    description:
      'A positive, nonzero decimal string with at most two fractional digits. The integer part must be `0` or start with a nonzero digit, and a decimal point must be followed by one or two digits. Leading plus signs, redundant leading zeros, scientific notation, whitespace, zero, and negative values are rejected.',
  },
)

export const TopUpLinkAssetSchema = t.Intersect([AssetSchema, t.Literal('usdc')], {
  example: 'usdc',
  description:
    'The asset credited by the Top-Up Link. Narrows the shared `Asset` type to the single currently supported value. Currently, only `usdc` is supported.',
})

export const HttpsUrlSchema = t.String({
  format: 'uri',
  pattern: '^https://.*$',
  minLength: 12,
  maxLength: 2048,
  example: 'https://example.com',
  description: 'A valid HTTPS URL.',
})

export const TopUpCustomerDisplayInputSchema = t.Object(
  {
    merchantName: t.Optional(
      t.String({
        maxLength: 128,
        example: 'Example Merchant',
        description:
          "The merchant name to display on the hosted Top-Up page. The limit counts Unicode code points in the supplied value, including surrounding whitespace. Surrounding whitespace is removed before storage. When omitted or empty after trimming, the entity's profile name is used.",
      }),
    ),
  },
  {
    example: { merchantName: 'Example Merchant' },
    description:
      'Display details supplied for the hosted Top-Up page. Only the merchant name is supported. Unrecognized fields are allowed and ignored.',
  },
)

export const CreateTopUpLinkRequestSchema = t.Object(
  {
    topUpAmount: TopUpLinkAmountSchema,
    orderTotalAmount: t.Optional(TopUpLinkAmountSchema),
    asset: TopUpLinkAssetSchema,
    redirectUrl: t.Optional(HttpsUrlSchema),
    customerDisplay: t.Optional(TopUpCustomerDisplayInputSchema),
  },
  {
    example: {
      topUpAmount: '100.00',
      orderTotalAmount: '130.45',
      asset: 'usdc',
      redirectUrl:
        'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
      customerDisplay: { merchantName: 'Example Merchant' },
    },
    description:
      'A request to create a Top-Up Link. The entity is inferred from the API key. `topUpAmount` and `asset` are required; `orderTotalAmount`, `redirectUrl`, and `customerDisplay` are optional. Unrecognized top-level fields are allowed and ignored.',
  },
)

export const TopUpLinkIdSchema = t.String({
  pattern: '^topUpLink_[a-f0-9\\-]{36}$',
  example: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
  description: 'The ID of the Top-Up Link, a UUID prefixed by `topUpLink_`.',
})

export const TopUpCustomerDisplaySchema = t.Object(
  {
    merchantName: t.String({
      example: 'Example Merchant',
      description:
        "The stored merchant name displayed on the hosted Top-Up page. This is the supplied name with surrounding whitespace removed, or the entity's profile name when no nonempty override was supplied. The stored name does not change when the entity's profile changes. The supplied-name length limit does not constrain the profile-name fallback.",
    }),
  },
  {
    example: { merchantName: 'Example Merchant' },
    description:
      'Display details resolved at creation and stored on the immutable Top-Up Link. These details are returned in the create response and creation webhook.',
  },
)

export const TopUpLinkSchema = t.Object(
  {
    topUpLinkId: TopUpLinkIdSchema,
    topUpAmount: TopUpLinkAmountSchema,
    asset: TopUpLinkAssetSchema,
    orderTotalAmount: t.Optional(TopUpLinkAmountSchema),
    redirectUrl: t.Optional(HttpsUrlSchema),
    customerDisplay: TopUpCustomerDisplaySchema,
    topUpUrl: HttpsUrlSchema,
    expiresAt: t.Date({
      example: '2026-09-12T20:00:00Z',
      description:
        'The UTC ISO 8601 timestamp after which the link can no longer be used, 24 hours after creation. A link that has already funded a purchase is spent before this time.',
    }),
    createdAt: t.Date({
      example: '2026-09-11T20:00:00Z',
      description: 'The UTC ISO 8601 timestamp at which the Top-Up Link was created.',
    }),
  },
  {
    example: {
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
    description:
      "A shareable link that lets a payer add funds to their balance through a hosted Top-Up flow. The resource is immutable once created. The link expires 24 hours after creation and funds a single purchase: once a purchase succeeds, the link is spent and cannot be used again. A purchase that fails does not consume the link, so the payer can retry until it expires. A link is not bound to a specific payer. `orderTotalAmount` and `redirectUrl` are omitted from the response when they were not supplied at creation; they are never returned as null. `customerDisplay` contains the resolved merchant name stored at creation, including the entity's profile name when no nonempty override was supplied. The response and creation webhook always include `customerDisplay` and its `merchantName`.",
  },
)

export const DisbursementIdSchema = t.String({
  pattern: '^disbursement_[a-f0-9\\-]{36}$',
  example: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
  description: 'The ID of the disbursement, a UUID prefixed by `disbursement_`.',
})

export const DisbursementSourceSchema = TransfersAccountSchema

export const DisbursementCoinbaseTargetSchema = t.Object(
  {
    coinbaseUserId: t.String({
      example: 'coinbase_user_abc123',
      description: 'The unique identifier of the recipient within Coinbase.',
    }),
  },
  {
    example: { coinbaseUserId: 'coinbase_user_abc123' },
    title: 'Disbursement Coinbase Target',
    description: 'A Coinbase user account that receives the disbursement.',
  },
)

export const NetworkSchema = t.UnionEnum(
  [
    'base',
    'ethereum',
    'solana',
    'aptos',
    'arbitrum',
    'arbitrum-sepolia',
    'optimism',
    'polygon',
    'world',
    'world-sepolia',
  ],
  {
    example: 'base',
    description:
      'The blockchain network for the payment. Supported networks depend on the account type.',
    default: undefined,
  },
)

export const DisbursementWalletTargetSchema = t.Object(
  { address: BlockchainAddressSchema, network: NetworkSchema },
  {
    example: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
    title: 'Disbursement Wallet Target',
    description: 'An onchain address that receives the disbursement.',
  },
)

export const DisbursementTargetSchema = t.Union(
  [DisbursementCoinbaseTargetSchema, DisbursementWalletTargetSchema],
  {
    example: { coinbaseUserId: 'coinbase_user_abc123' },
    description:
      'The recipient of the disbursement: a Coinbase user account or an onchain address.',
  },
)

export const DisbursementSchema = t.Object(
  {
    disbursementId: DisbursementIdSchema,
    source: DisbursementSourceSchema,
    target: DisbursementTargetSchema,
    amount: t.String({
      example: '25.00',
      description: 'A decimal representation of the disbursed amount, denominated in `asset`.',
    }),
    asset: AssetSchema,
    status: PaymentActionStatusSchema,
    reason: t.Optional(
      t.String({
        example: 'Goodwill disbursement for delayed shipment.',
        description: 'Human-readable reason for the disbursement.',
      }),
    ),
    externalReferenceId: t.Optional(
      t.String({
        maxLength: 256,
        example: 'disbursement-2026-04-1234',
        description:
          'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
      }),
    ),
    customerDisplay: t.Optional(
      t.Intersect(
        [
          OperationCustomerDisplaySchema,
          t.Object({
            merchantName: t.Optional(
              t.String({
                maxLength: 128,
                example: 'Acme Store',
                description:
                  'The merchant name displayed to the recipient. Reflects the supplied `merchantName` or the default merchant name configured for your entity.',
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
    metadata: t.Optional(MetadataSchema),
    error: t.Optional(PaymentErrorSchema),
    onchainTransactions: t.Optional(
      t.Array(OnchainTransactionSchema, {
        example: [
          {
            transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
            network: 'base',
          },
        ],
        description: 'The onchain transactions associated with this disbursement.',
      }),
    ),
    createdAt: t.Date({
      example: '2026-04-17T17:00:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the disbursement was created.',
    }),
    updatedAt: t.Date({
      example: '2026-04-17T17:00:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the disbursement was last updated.',
    }),
  },
  {
    example: {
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
    description:
      'A payment from a CDP account you own to a Coinbase user account or an onchain address, independent of a payment session.',
  },
)

export const DisbursementComplianceSchema = t.Intersect(
  [ComplianceSchema, t.Object({ recipient: t.Optional(PersonSchema) })],
  {
    example: {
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
    description:
      'Compliance context for a disbursement request. Extends the base Compliance schema with recipient information required for travel rule obligations.\nThis object is request-only — it is never echoed back in responses.',
  },
)

export const CreateDisbursementRequestSchema = t.Object(
  {
    source: DisbursementSourceSchema,
    target: DisbursementTargetSchema,
    amount: t.String({
      example: '25.00',
      description: 'A decimal representation of the amount to disburse, denominated in `asset`.',
    }),
    asset: AssetSchema,
    reason: t.Optional(
      t.String({
        example: 'Goodwill disbursement for delayed shipment.',
        description: 'Human-readable reason for the disbursement.',
      }),
    ),
    externalReferenceId: t.Optional(
      t.String({
        maxLength: 256,
        example: 'disbursement-2026-04-1234',
        description:
          'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
      }),
    ),
    customerDisplay: t.Optional(
      t.Intersect(
        [
          OperationCustomerDisplaySchema,
          t.Object({
            merchantName: t.Optional(
              t.String({
                maxLength: 128,
                example: 'Acme Store',
                description:
                  'The merchant name to display to the recipient. When provided, this overrides the default merchant name configured for your entity. If omitted or empty, the default name is used. Useful when a merchant operates multiple storefronts or brands under a single entity.',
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
    metadata: t.Optional(MetadataSchema),
    compliance: t.Optional(DisbursementComplianceSchema),
  },
  {
    example: {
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
    description: 'A request to create a disbursement.',
  },
)

export const EmailAuthenticationSchema = t.Object(
  {
    type: t.Literal('email', {
      example: 'email',
      description: 'The type of authentication information.',
    }),
    email: EmailSchema,
  },
  {
    title: 'EmailAuthentication',
    description:
      'Information about an end user who authenticates using a one-time password sent to their email address.',
  },
)

export const SmsAuthenticationSchema = t.Object(
  {
    type: t.Literal('sms', {
      example: 'sms',
      description: 'The type of authentication information.',
    }),
    phoneNumber: PhoneNumberSchema,
  },
  {
    title: 'SmsAuthentication',
    description:
      'Information about an end user who authenticates using a one-time password sent to their phone number via SMS.',
  },
)

export const DeveloperJWTAuthenticationSchema = t.Object(
  {
    type: t.Literal('jwt', {
      example: 'jwt',
      description: 'The type of authentication information.',
    }),
    kid: t.String({
      example: 'NjVBRjY5MDlCMUIwNzU4RTA2QzZFMDQ4QzQ2MDAyQjVDNjk1RTM2Qg',
      description: 'The key ID of the JWK used to sign the JWT.',
    }),
    sub: t.String({
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
    }),
  },
  {
    title: 'DeveloperJWTAuthentication',
    description:
      'Information about an end user who authenticates using a JWT issued by the developer.',
  },
)

export const OAuth2ProviderTypeSchema = t.UnionEnum(
  ['google', 'apple', 'x', 'telegram', 'github'],
  { example: 'google', description: 'The type of OAuth2 provider.', default: undefined },
)

export const OAuth2AuthenticationSchema = t.Object(
  {
    type: OAuth2ProviderTypeSchema,
    sub: t.String({
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
    }),
    email: t.Optional(
      t.String({
        example: 'test.user@gmail.com',
        description:
          "The email address of the end user contained within the user's ID token, if available from third-party OAuth2 provider's token exchange.",
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Test User',
        description:
          "The full name of the end user if available from third-party OAuth2 provider's token exchange.",
      }),
    ),
    username: t.Optional(
      t.String({
        example: 'test.user',
        description:
          "The username of the end user if available from third-party OAuth2 provider's token exchange.",
      }),
    ),
  },
  {
    title: 'OAuth2Authentication',
    description: 'Information about an end user who authenticates using a third-party provider.',
  },
)

export const TelegramAuthenticationSchema = t.Object(
  {
    type: OAuth2ProviderTypeSchema,
    id: t.Integer({
      maximum: 9007199254740991,
      example: 123456,
      description: 'The Telegram ID for the end user.',
    }),
    firstName: t.Optional(
      t.String({ example: 'Satoshi', description: "The Telegram user's first name." }),
    ),
    lastName: t.Optional(
      t.String({ example: 'Nakamoto', description: "The Telegram user's last name." }),
    ),
    photoUrl: t.Optional(
      t.String({
        example: 'https://image.url/profile.png',
        description: "The Telegram user's profile picture.",
      }),
    ),
    authDate: t.Integer({
      maximum: 9007199254740991,
      example: 1770681412,
      description: "The Telegram user's last login as a Unix timestamp.",
    }),
    username: t.Optional(
      t.String({ example: 'satoshinakamoto', description: "The Telegram user's username." }),
    ),
  },
  { description: 'Information about an end user who authenticates using Telegram.' },
)

export const SiweAuthenticationSchema = t.Object(
  {
    type: t.Literal('siwe', {
      example: 'siwe',
      description: 'The type of authentication information.',
    }),
    address: BlockchainAddressSchema,
  },
  {
    title: 'SiweAuthentication',
    description:
      'Information about an end user who authenticates using Sign In With Ethereum (EIP-4361).',
  },
)

export const AuthenticationMethodSchema = t.Union(
  [
    EmailAuthenticationSchema,
    SmsAuthenticationSchema,
    DeveloperJWTAuthenticationSchema,
    OAuth2AuthenticationSchema,
    TelegramAuthenticationSchema,
    SiweAuthenticationSchema,
  ],
  { description: 'Information about how the end user is authenticated.' },
)

export const AuthenticationMethodsSchema = t.Array(AuthenticationMethodSchema, {
  example: [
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
  description: 'The list of valid authentication methods linked to the end user.',
})

export const MFAMethodsSchema = t.Object(
  {
    enrollmentPromptedAt: t.Optional(
      t.Date({
        example: '2025-01-15T10:30:00Z',
        description:
          'The date and time when the end user was prompted for MFA enrollment, in ISO 8601 format. If the this field exists, and the user has no other enrolled MFA methods, then the user skipped MFA enrollment.',
      }),
    ),
    totp: t.Optional(
      t.Object(
        {
          enrolledAt: t.Date({
            example: '2025-01-15T10:30:00Z',
            description: 'The date and time when the method was enrolled, in ISO 8601 format.',
          }),
        },
        { description: "An object containing information about the end user's TOTP enrollment." },
      ),
    ),
    sms: t.Optional(
      t.Object(
        {
          enrolledAt: t.Date({
            example: '2025-01-15T10:30:00Z',
            description: 'The date and time when the method was enrolled, in ISO 8601 format.',
          }),
        },
        {
          description: "An object containing information about the end user's SMS MFA enrollment.",
        },
      ),
    ),
  },
  {
    example: {
      enrollmentPromptedAt: '2025-01-15T10:30:00Z',
      totp: { enrolledAt: '2025-01-15T10:30:00Z' },
      sms: { enrolledAt: '2025-01-15T10:30:00Z' },
    },
    description: "Information about the end user's MFA enrollments.\n",
  },
)

export const EndUserEvmAccountSchema = t.Object(
  {
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The address of the EVM account.',
    }),
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'The date and time when the account was created, in ISO 8601 format.',
    }),
    exportedAt: t.Optional(
      t.Union([
        t.Date({
          example: null,
          description:
            "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
        }),
        t.Null(),
      ]),
    ),
    ejectedAt: t.Optional(
      t.Union([
        t.Date({
          example: null,
          description:
            "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Information about an EVM account associated with an end user.' },
)

export const EndUserEvmSmartAccountSchema = t.Object(
  {
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The address of the EVM smart account.',
    }),
    ownerAddresses: t.Array(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        example: '0x1234567890abcdef1234567890abcdef12345678',
        description: 'The address of an EVM EOA account that owns this smart account.',
      }),
      {
        example: [
          '0x1234567890abcdef1234567890abcdef12345678',
          '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
        ],
        description:
          'The addresses of the EVM EOA accounts that own this smart account. Smart accounts can have multiple owners, such as when spend permissions are enabled.',
      },
    ),
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'The date and time when the account was created, in ISO 8601 format.',
    }),
  },
  { description: 'Information about an EVM smart account associated with an end user.' },
)

export const EndUserSolanaAccountSchema = t.Object(
  {
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      description: 'The base58 encoded address of the Solana account.',
    }),
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'The date and time when the account was created, in ISO 8601 format.',
    }),
    exportedAt: t.Optional(
      t.Union([
        t.Date({
          example: null,
          description:
            "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
        }),
        t.Null(),
      ]),
    ),
    ejectedAt: t.Optional(
      t.Union([
        t.Date({
          example: null,
          description:
            "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Information about a Solana account associated with an end user.' },
)

export const EndUserSchema = t.Object(
  {
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
    }),
    authenticationMethods: AuthenticationMethodsSchema,
    mfaMethods: t.Optional(MFAMethodsSchema),
    evmAccounts: t.Array(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description: 'The address of the EVM account associated with the end user.',
      }),
      {
        example: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        description:
          '**DEPRECATED**: Use `evmAccountObjects` instead for richer account information. The list of EVM account addresses associated with the end user. End users can have up to 10 EVM accounts.',
        deprecated: true,
      },
    ),
    evmAccountObjects: t.Array(EndUserEvmAccountSchema, {
      example: [
        {
          address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          createdAt: '2025-01-15T10:30:00Z',
        },
        {
          address: '0x1234567890abcdef1234567890abcdef12345678',
          createdAt: '2025-01-15T11:00:00Z',
        },
      ],
      description:
        'The list of EVM accounts associated with the end user. End users can have up to 10 EVM accounts.',
    }),
    evmSmartAccounts: t.Array(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description: 'The address of the EVM smart account associated with the end user.',
      }),
      {
        example: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        description:
          '**DEPRECATED**: Use `evmSmartAccountObjects` instead for richer account information including owner relationships. The list of EVM smart account addresses associated with the end user. Each EVM EOA can own one smart account.',
        deprecated: true,
      },
    ),
    evmSmartAccountObjects: t.Array(EndUserEvmSmartAccountSchema, {
      example: [
        {
          address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          ownerAddresses: [
            '0x1234567890abcdef1234567890abcdef12345678',
            '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
          ],
          createdAt: '2025-01-15T12:00:00Z',
        },
      ],
      description:
        'The list of EVM smart accounts associated with the end user. Each EVM EOA can own one smart account.',
    }),
    solanaAccounts: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        description:
          'The base58 encoded address of the Solana account associated with the end user.',
      }),
      {
        example: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        description:
          '**DEPRECATED**: Use `solanaAccountObjects` instead for richer account information. The list of Solana account addresses associated with the end user. End users can have up to 10 Solana accounts.',
        deprecated: true,
      },
    ),
    solanaAccountObjects: t.Array(EndUserSolanaAccountSchema, {
      example: [
        {
          address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
          createdAt: '2025-01-15T10:30:00Z',
        },
        {
          address: '9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',
          createdAt: '2025-01-15T11:30:00Z',
        },
      ],
      description:
        'The list of Solana accounts associated with the end user. End users can have up to 10 Solana accounts.',
    }),
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'The date and time when the end user was created, in ISO 8601 format.',
    }),
  },
  { description: 'Information about the end user.' },
)

export const BorrowProductNetworkSchema = t.Literal('base', {
  example: 'base',
  description: 'The name of the EVM network that a borrow product is deployed on.',
})

export const BorrowProductProtocolSchema = t.Literal('morpho_blue', {
  example: 'morpho_blue',
  description: 'The lending protocol that operates the borrow product.',
})

export const BorrowProductIdSchema = t.String({
  pattern: '^bp_[a-f0-9-]{36}$',
  example: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
  description:
    'The globally unique ID of the borrow product, which is a UUID prefixed with the string `bp_`.',
})

export const BorrowProductVenueSchema = t.Object(
  {
    venueId: t.String({
      pattern: '^bp_venue_[a-f0-9-]{36}$',
      example: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
      description:
        'A stable identifier for the venue, which is a UUID prefixed with the string `bp_venue_`.',
    }),
    entrypointAddress: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
      description: "The contract address of the venue's entrypoint.",
    }),
    name: t.String({
      example: 'Morpho Blue base-mainnet',
      description: 'A human-readable name for the venue.',
    }),
  },
  {
    example: {
      venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
      entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
      name: 'Morpho Blue base-mainnet',
    },
    description:
      'The onchain venue that hosts a borrow product. The venue comprises the protocol and  network the product is deployed on. An example of a venue would be Morpho Blue on  Base Mainnet.',
  },
)

export const BorrowProductTokenSchema = t.Object(
  {
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
      description: 'The contract address of the token.',
    }),
    symbol: t.String({
      example: 'USDC',
      description: 'The symbol of the token (e.g. USDC, WETH).',
    }),
    decimals: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 6,
      description: 'The number of decimal places used by the token.',
    }),
  },
  {
    example: { address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', symbol: 'USDC', decimals: 6 },
    description: 'A token on an EVM borrow product network.',
  },
)

export const BorrowProductAssetCapabilitySchema = t.Object(
  {
    type: t.UnionEnum(['collateral', 'debt'], {
      example: 'collateral',
      description:
        'The role the asset plays within the product. `collateral` indicates the asset can be posted as collateral, and `debt` indicates the asset can be borrowed.',
      default: undefined,
    }),
    enabled: t.Boolean({
      example: true,
      description:
        "Whether this capability is currently active. For example, an asset with a `collateral` capability and `enabled: false` cannot currently be borrowed against.\nSome venues may temporarily disable an asset's capability, which will be  reflected in the `enabled` field. This would not affect any user's existing  borrow positions.",
    }),
  },
  {
    example: { type: 'collateral', enabled: true },
    description:
      'A capability an asset provides within a borrow product, describing the role the asset plays, either as collateral or debt, and whether that capability is currently active.',
  },
)

export const BorrowProductAssetSchema = t.Object(
  {
    assetId: t.String({
      pattern: '^bp_asset_[a-f0-9-]{36}$',
      example: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
      description:
        'A stable identifier for the asset within the product, which is a UUID prefixed with the string `bp_asset_`.',
    }),
    token: BorrowProductTokenSchema,
    capabilities: t.Array(BorrowProductAssetCapabilitySchema, {
      minItems: 1,
      description:
        'The capabilities this asset provides within the borrow product. An asset may be used as collateral and/or debt.',
    }),
  },
  {
    example: {
      assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
      token: {
        address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
        symbol: 'mGLO',
        decimals: 18,
      },
      capabilities: [{ type: 'collateral', enabled: true }],
    },
    description:
      'The assets available to be borrowed or borrowed against in this market, together with the capabilities (collateral and/or debt) they provide.',
  },
)

export const BorrowProductSnapshotSchema = t.Object(
  {
    blockNumber: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 49573788,
      description: 'The block number at which the state was observed.',
    }),
    blockHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
      description: 'The hash of the block at which the state was observed.',
    }),
    blockTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1785936923,
      description: 'The onchain block timestamp at which the state was observed in Unix seconds.',
    }),
    observedAt: t.Date({
      example: '2026-08-10T20:37:34Z',
      description: 'The timestamp at which the state was observed.',
    }),
  },
  {
    example: {
      blockNumber: 49573788,
      blockHash: '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
      blockTimestamp: 1785936923,
      observedAt: '2026-08-10T20:37:34Z',
    },
    description:
      'The point-in-time at which onchain state, such as a borrow product or borrow position, was captured. This is when the data was last read from the chain.',
  },
)

export const MorphoBlueMarketParamsSchema = t.Object(
  {
    onchainMarketId: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
      description:
        'The Morpho Blue native bytes32 market ID that uniquely identifies  the underlying market onchain.',
    }),
    loanToken: BorrowProductTokenSchema,
    collateralToken: BorrowProductTokenSchema,
    oracleAddress: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
      description:
        'The contract address of the oracle used to price the collateral token against the loan token.',
    }),
    interestRateModelAddress: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x46415998764c29ab2a25cbea6254146d50d22687',
      description:
        "The contract address of the interest rate model that governs the product's borrow rate.",
    }),
    lltvBps: t.Integer({
      minimum: 0,
      maximum: 10000,
      example: 9150,
      description:
        'The liquidation loan-to-value of the product, expressed in basis points. For example, `9150` represents an LLTV of 91.5%.',
    }),
  },
  {
    example: {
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
    description:
      "Morpho Blue's immutable onchain market parameters that uniquely define a borrow product.",
  },
)

export const MorphoBlueProtocolDetailsSchema = t.Object(
  {
    type: t.Literal('morpho_blue', {
      example: 'morpho_blue',
      description: 'The protocol type, used to discriminate the protocol details schema.',
    }),
    marketParams: MorphoBlueMarketParamsSchema,
  },
  {
    example: {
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
    description:
      'Morpho Blue-specific immutable onchain protocol details that uniquely define a borrow product.',
  },
)

export const BorrowProductProtocolDetailsSchema = MorphoBlueProtocolDetailsSchema

export const BorrowProductSchema = t.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    network: BorrowProductNetworkSchema,
    name: t.String({
      example: 'mGLO / USDC',
      description:
        'A human-readable name for the product, typically derived from its loan and collateral tokens.',
    }),
    venue: BorrowProductVenueSchema,
    assets: t.Array(BorrowProductAssetSchema, {
      description: 'The assets available to be borrowed or borrowed against in this market.',
    }),
    snapshot: BorrowProductSnapshotSchema,
    protocolDetails: BorrowProductProtocolDetailsSchema,
  },
  {
    example: {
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
    description:
      'A borrow product on an EVM network, operated by a lending protocol such as Morpho Blue. \nA borrow product is a protocol-native representation of a borrowable market,  describing the venue that hosts it, the assets that are borrowed or borrowed against  in it, a point-in-time snapshot of its onchain state, and the protocol-specific  immutable parameters that uniquely define it.',
  },
)

export const PaymasterContextSchema = t.Object(
  {},
  {
    example: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
    description:
      'The ERC-7677 `context` object forwarded to the paymaster service as part of the `paymasterService` capability. The fields in this object are defined by the paymaster service provider; CDP forwards them to the paymaster unchanged. This field is only valid when a paymaster is configured for the request. Providing `paymasterContext` without a paymaster configured results in an `invalid_request` error.',
  },
)

export const VaultIdSchema = t.String({
  pattern: '^vault_[a-f0-9-]{36}$',
  example: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
  description:
    'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
})

export const LendNetworkSchema = t.Literal('base', {
  example: 'base',
  description: 'The network on which the lend resource (catalog vault or vault) is deployed.',
})

export const NonNegativeDecimalSchema = t.String({
  pattern: '^(0|[1-9][0-9]*)([.][0-9]+)?$',
  example: '100.00',
  description:
    'A non-negative decimal string without scientific notation, whitespace, leading zeros, or a trailing dot. Zero is allowed.',
})

export const LendPositionSchema = t.Object(
  {
    vaultId: VaultIdSchema,
    network: LendNetworkSchema,
    underlyingAsset: AssetSchema,
    vaultShares: NonNegativeDecimalSchema,
    assetBalance: NonNegativeDecimalSchema,
  },
  { description: "An account's current share balance and underlying asset value in a lend vault." },
)

export const VaultDepositAmountSchema = PositiveDecimalSchema

export const VaultDepositReceiverSchema = BlockchainAddressSchema

export const VaultDepositRequestSchema = t.Object(
  {
    vaultId: t.Optional(VaultIdSchema),
    amount: t.Optional(VaultDepositAmountSchema),
    receiver: t.Optional(VaultDepositReceiverSchema),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  },
  {
    description:
      'Fields shared by vault deposit requests. Composed into `EoaVaultDepositRequest` and `SmartAccountVaultDepositRequest`,  which add their account-specific fields on top.',
  },
)

export const VaultDepositMaxSlippageBpsSchema = t.Integer({
  minimum: 0,
  maximum: 9999,
  example: 100,
  description:
    "The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. The deposit reverts if the vault's share price moves beyond this bound. A guard of 100 bps (i.e. 1%) is applied when omitted.",
})

export const EoaVaultDepositRequestSchema = t.Intersect([
  VaultDepositRequestSchema,
  t.Object(
    { maxSlippageBps: t.Optional(VaultDepositMaxSlippageBpsSchema) },
    {
      example: {
        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
        amount: '25.50',
        walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      },
      description:
        "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM account (EOA). The end user signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
    },
  ),
])

export const EoaVaultDepositResponseSchema = t.Object(
  {
    transactionHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
      description: 'The hash of the broadcast deposit transaction, as a 0x-prefixed hex string.',
    }),
  },
  { description: 'The result of a vault deposit from an EOA after broadcast.' },
)

export const VaultWithdrawAmountSchema = PositiveDecimalSchema

export const VaultWithdrawAllSchema = t.Boolean({
  example: true,
  description:
    "Whether to withdraw the account's entire position in the vault. When true, every vault share held by the account is redeemed for the underlying asset (e.g. USDC). Cannot be `true` when `amount` is set.",
})

export const VaultWithdrawReceiverSchema = BlockchainAddressSchema

export const VaultWithdrawMaxSlippageBpsSchema = t.Integer({
  minimum: 0,
  maximum: 9999,
  example: 100,
  description:
    'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
})

export const VaultWithdrawRequestSchema = t.Object(
  {
    vaultId: VaultIdSchema,
    amount: t.Optional(VaultWithdrawAmountSchema),
    withdrawAll: t.Optional(VaultWithdrawAllSchema),
    receiver: t.Optional(VaultWithdrawReceiverSchema),
    maxSlippageBps: t.Optional(VaultWithdrawMaxSlippageBpsSchema),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  },
  {
    description:
      'Fields shared by vault withdrawal requests. Composed into `EoaVaultWithdrawRequest` and `SmartAccountVaultWithdrawRequest`, which add their account-specific fields on top.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
  },
)

export const EoaVaultWithdrawRequestSchema = t.Intersect([VaultWithdrawRequestSchema, t.Unknown()])

export const EoaVaultWithdrawResponseSchema = t.Object(
  {
    transactionHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
      description: 'The hash of the broadcast withdrawal transaction, as a 0x-prefixed hex string.',
    }),
  },
  { description: 'The result of a vault withdrawal from an EOA after broadcast.' },
)

export const RevokeDelegationRequestSchema = t.Object(
  {
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  },
  {
    example: { walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2' },
    description: 'The request body for revoking a user-scoped or account-scoped delegation.',
  },
)

export const EvmEip7702DelegationNetworkSchema = t.UnionEnum(
  ['base-sepolia', 'base', 'arbitrum', 'optimism', 'polygon', 'ethereum', 'ethereum-sepolia'],
  { example: 'base', description: 'The network for the EIP-7702 delegation.', default: undefined },
)

export const EvmUserOperationNetworkSchema = t.UnionEnum(
  [
    'base-sepolia',
    'base',
    'arbitrum',
    'optimism',
    'zora',
    'polygon',
    'bnb',
    'avalanche',
    'ethereum',
    'ethereum-sepolia',
  ],
  { example: 'base', description: 'The network the user operation is for.', default: undefined },
)

export const EvmCallSchema = t.Object({
  to: t.String({
    pattern: '^0x[0-9a-fA-F]{40}$',
    example: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    description: 'The address the call is directed to.',
  }),
  value: t.String({
    example: '0',
    description: 'The amount of ETH to send with the call, in wei.',
  }),
  data: t.String({
    pattern: '^0x[0-9a-fA-F]*$',
    example:
      '0xa9059cbb000000000000000000000000fc807d1be4997e5c7b33e4d8d57e60c5b0f02b1a0000000000000000000000000000000000000000000000000000000000000064',
    description:
      'The call data to send. This is the hex-encoded data of the function call consisting of the method selector and the function arguments.',
  }),
  overrideGasLimit: t.Optional(
    t.String({
      example: '100000',
      description:
        "The override gas limit to use for the call instead of the bundler's estimated gas limit.",
    }),
  ),
})

export const UserOperationReceiptRevertSchema = t.Object(
  {
    data: t.String({
      pattern: '^0x[0-9a-fA-F]*$',
      example: '0x123',
      description: 'The 0x-prefixed raw hex string.',
    }),
    message: t.String({
      example: 'reason for failure',
      description: 'Human-readable revert reason if able to decode.',
    }),
  },
  {
    example: { data: '0x123', message: 'reason for failure' },
    description: 'The revert data if the user operation has reverted.',
  },
)

export const UserOperationReceiptSchema = t.Object(
  {
    revert: t.Optional(UserOperationReceiptRevertSchema),
    transactionHash: t.Optional(
      t.String({
        pattern: '^0x[a-fA-F0-9]{64}$',
        example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
        description: 'The hash of this transaction as 0x-prefixed string.',
      }),
    ),
    blockHash: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]{64}$|^$',
        example: '0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65',
        description: 'The block hash of the block including the transaction as 0x-prefixed string.',
      }),
    ),
    blockNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 29338819,
        description: 'The block height (number) of the block including the transaction.',
      }),
    ),
    gasUsed: t.Optional(
      t.String({ example: '100000', description: 'The gas used for landing this user operation.' }),
    ),
  },
  {
    example: {
      revert: { data: '0x123', message: 'reason for failure' },
      blockHash: '0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65',
      blockNumber: 29338819,
      gasUsed: '100000',
    },
    description: 'The receipt that contains information about the execution of user operation.',
  },
)

export const EvmUserOperationSchema = t.Object(
  {
    network: EvmUserOperationNetworkSchema,
    userOpHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description:
        'The hash of the user operation. This is not the transaction hash, as a transaction consists of multiple user operations. The user operation hash is the hash of this particular user operation which gets signed by the owner of the Smart Account.',
    }),
    calls: t.Array(EvmCallSchema, {
      example: [
        {
          to: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
          value: '0',
          data: '0xa9059cbb000000000000000000000000fc807d1be4997e5c7b33e4d8d57e60c5b0f02b1a0000000000000000000000000000000000000000000000000000000000000064',
        },
        { to: '0xdac17f958d2ee523a2206206994597c13d831ec7', value: '1000000000000000', data: '0x' },
      ],
      description: 'The list of calls in the user operation.',
    }),
    status: t.UnionEnum(['pending', 'signed', 'broadcast', 'complete', 'dropped', 'failed'], {
      example: 'pending',
      description: 'The status of the user operation.',
      default: undefined,
    }),
    transactionHash: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]{64}$|^$',
        example: '0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
        description:
          'The hash of the transaction that included this particular user operation. This gets set after the user operation is broadcasted and the transaction is included in a block.',
      }),
    ),
    receipts: t.Optional(
      t.Array(UserOperationReceiptSchema, {
        example: [
          {
            revert: { data: '0x123', message: 'reason for failure' },
            blockHash: '0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65',
            blockNumber: 29338819,
            gasUsed: '100000',
          },
        ],
        description: 'The list of receipts associated with the user operation.',
      }),
    ),
    expiresAt: t.Optional(
      t.Date({
        example: '2025-03-25T12:00:00Z',
        description: 'The timestamp at which the prepared user operation expires.',
      }),
    ),
  },
  { description: 'A smart account operation response.' },
)

export const BorrowPositionAssetAmountSchema = t.Object(
  {
    assetId: t.String({
      pattern: '^bp_asset_[a-f0-9-]{36}$',
      example: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
      description:
        'The stable identifier for the asset within the borrow product, which is a UUID prefixed with the string `bp_asset_`. This matches the `assetId` of the corresponding asset on the borrow product.',
    }),
    token: BorrowProductTokenSchema,
    amount: PositiveDecimalSchema,
  },
  {
    example: {
      assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
      token: {
        address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
        symbol: 'mGLO',
        decimals: 18,
      },
      amount: '5000',
    },
    description:
      "The balance of either the collateral or debt token for a borrow position, as a decimal string in the token's standard unit denomination.",
  },
)

export const BorrowPositionDebtSchema = t.Intersect(
  [
    BorrowPositionAssetAmountSchema,
    t.Object({
      borrowApyBps: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 525,
          description:
            'The current annualized borrow rate for the debt, expressed in basis points. For example, `525` represents a borrow APY of 5.25%. Omitted when the rate is unavailable.',
        }),
      ),
    }),
  ],
  {
    example: {
      assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
      token: { address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', symbol: 'USDC', decimals: 6 },
      amount: '1003.5',
      borrowApyBps: 525,
    },
    description:
      'The debt balance for a borrow position, including accrued interest, plus its current borrow rate.',
  },
)

export const BorrowPositionHealthStatusSchema = t.UnionEnum(
  ['no_debt', 'healthy', 'undercollateralized'],
  {
    example: 'healthy',
    description:
      'The aggregate health of a borrow position.\n\n- `no_debt`: the position has no outstanding debt.\n- `healthy`: the position has debt and is above its liquidation threshold.\n- `undercollateralized`: the position is at or below its liquidation threshold and may be eligible for liquidation.',
    default: undefined,
  },
)

export const MorphoBlueOnchainStateSchema = t.Object(
  {
    type: BorrowProductProtocolSchema,
    collateral: t.Array(BorrowPositionAssetAmountSchema, {
      description: 'The non-zero collateral balances securing the position.',
    }),
    debt: t.Array(BorrowPositionDebtSchema, {
      description: 'The non-zero debt balances owed by the position.',
    }),
    healthFactor: t.Optional(
      t.String({
        example: '1.79',
        description:
          "The position's liquidation headroom as a decimal string, where `1.0` is the liquidation boundary and higher is safer. For example, `1.79` means the position's weighted collateral is 1.79x its debt. Omitted when the position has no debt.",
      }),
    ),
    currentLtvBps: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5000,
        description:
          "The position's current loan-to-value, expressed in basis points. For example, `5000` represents a current LTV of 50%. Omitted when the position has no debt.",
      }),
    ),
    liquidationThresholdBps: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 8250,
        description:
          'The loan-to-value at which the position becomes eligible for liquidation, expressed in basis points. For example, `8250` represents 82.5%. Omitted when the position has no debt.',
      }),
    ),
    healthStatus: BorrowPositionHealthStatusSchema,
  },
  {
    example: {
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
    description:
      "The live onchain state of a Morpho Blue borrow position, read at the block described by the position's snapshot.",
  },
)

export const BorrowPositionOnchainStateSchema = MorphoBlueOnchainStateSchema

export const BorrowPositionSchema = t.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The smart account address that owns the borrow position.',
    }),
    network: BorrowProductNetworkSchema,
    snapshot: BorrowProductSnapshotSchema,
    onchainState: BorrowPositionOnchainStateSchema,
  },
  {
    example: {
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
    description:
      'A borrow position held by a smart account in a borrow product, together with its live onchain state read at a point-in-time snapshot.',
  },
)

export const CreateBorrowPositionRequestSchema = t.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    collateralAmount: PositiveDecimalSchema,
    loanAmount: PositiveDecimalSchema,
    walletSecretId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
    }),
    useCdpPaymaster: t.Boolean({
      example: false,
      description:
        'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
  },
  {
    example: {
      borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
      collateralAmount: '1',
      loanAmount: '100',
      walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      useCdpPaymaster: false,
      paymasterUrl: 'https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456',
      paymasterContext: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
    },
    description:
      "A request to create a borrow position for an end user's smart account for the specified borrow product. \nThe smart account posts collateral and borrows against it, broadcasting a user operation  to open the position onchain.",
  },
)

export const AdjustBorrowPositionRequestSchema = t.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    addCollateralAmount: t.Optional(PositiveDecimalSchema),
    removeCollateralAmount: t.Optional(PositiveDecimalSchema),
    repayLoanAmount: t.Optional(PositiveDecimalSchema),
    borrowLoanAmount: t.Optional(PositiveDecimalSchema),
    walletSecretId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
    }),
    useCdpPaymaster: t.Boolean({
      example: false,
      description:
        'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
  },
  {
    example: {
      borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
      addCollateralAmount: '1',
      borrowLoanAmount: '100',
      walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      useCdpPaymaster: false,
      paymasterUrl: 'https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456',
      paymasterContext: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
    },
    description:
      "A request to adjust an existing borrow position for an end user's smart account on the specified borrow product.\nThe request can supply collateral, withdraw collateral, repay debt, and/or borrow more of the loan asset, broadcasting a user operation to apply the changes onchain.\nA single request must not combine `addCollateralAmount` with `removeCollateralAmount` or `repayLoanAmount`, and must not combine `borrowLoanAmount` with `repayLoanAmount` or `removeCollateralAmount`. Otherwise any subset of the four amount fields may be supplied; at least one is required.",
  },
)

export const CloseBorrowPositionRequestSchema = t.Object(
  {
    borrowProductId: BorrowProductIdSchema,
    walletSecretId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
    }),
    useCdpPaymaster: t.Boolean({
      example: false,
      description:
        'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
  },
  {
    example: {
      borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
      walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      useCdpPaymaster: false,
      paymasterUrl: 'https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456',
      paymasterContext: { policyId: '962b252c-a726-4a37-8d86-333ce0a07299' },
    },
    description:
      "A request to close an end user smart account's borrow position for the specified borrow product.\nClosing fully repays the position's outstanding loan and withdraws all remaining collateral back to the smart account, broadcasting a single user operation to settle the position onchain. There is no partial close; use `adjustBorrowPositionWithEndUserAccount` to adjust a position without closing it.",
  },
)

export const VaultDepositUseCdpPaymasterSchema = t.Boolean({
  example: true,
  description:
    'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to deposit without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
})

export const VaultDepositPaymasterUrlSchema = UrlSchema

export const SmartAccountVaultDepositRequestSchema = t.Intersect([
  VaultDepositRequestSchema,
  t.Object(
    {
      useCdpPaymaster: t.Optional(VaultDepositUseCdpPaymasterSchema),
      paymasterUrl: t.Optional(VaultDepositPaymasterUrlSchema),
      paymasterContext: t.Optional(PaymasterContextSchema),
    },
    {
      example: {
        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
        amount: '25.50',
        useCdpPaymaster: true,
        walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      },
      description:
        "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM Smart Account. The token approval and deposit are batched into a single user operation.",
    },
  ),
])

export const SmartAccountVaultDepositResponseSchema = t.Object(
  {
    userOpHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description:
        'The hash of the user operation executing the deposit, as a 0x-prefixed hex string.',
    }),
  },
  { description: 'The result of a vault deposit from an EVM Smart Account after broadcast.' },
)

export const VaultWithdrawUseCdpPaymasterSchema = t.Boolean({
  example: true,
  description:
    'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to withdraw without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
})

export const VaultWithdrawPaymasterUrlSchema = UrlSchema

export const SmartAccountVaultWithdrawRequestSchema = t.Intersect([
  VaultWithdrawRequestSchema,
  t.Object(
    {
      useCdpPaymaster: t.Optional(VaultWithdrawUseCdpPaymasterSchema),
      paymasterUrl: t.Optional(VaultWithdrawPaymasterUrlSchema),
      paymasterContext: t.Optional(PaymasterContextSchema),
    },
    {
      example: {
        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
        withdrawAll: true,
        useCdpPaymaster: true,
        walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      },
      description:
        "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an end user's EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
    },
  ),
])

export const SmartAccountVaultWithdrawResponseSchema = t.Object(
  {
    userOpHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description:
        'The hash of the user operation executing the withdrawal, as a 0x-prefixed hex string.',
    }),
  },
  { description: 'The result of a vault withdrawal from an EVM Smart Account after broadcast.' },
)

export const X402VersionSchema = t.UnionEnum([1, 2], {
  example: 2,
  description: 'The version of the x402 protocol.',
  default: undefined,
})

export const X402V2NetworkSchema = t.UnionEnum(
  [
    'eip155:8453',
    'eip155:84532',
    'eip155:137',
    'eip155:42161',
    'eip155:143',
    'eip155:480',
    'eip155:4801',
    'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
    'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
  ],
  {
    example: 'eip155:8453',
    description:
      'The x402 v2 network identifier in CAIP-2 format. x402 v2 identifies networks by their CAIP-2 chain ID (e.g. `eip155:<chainId>` for EVM networks, `solana:<genesisHash>` for Solana). Supported networks: Base, Polygon, Arbitrum One, World Chain (EVM), Monad (EVM), and Solana.',
    default: undefined,
  },
)

export const X402V2PaymentRequirementsSchema = t.Object(
  {
    scheme: t.UnionEnum(['exact', 'upto', 'batch-settlement'], {
      example: 'exact',
      description:
        'The scheme of the payment protocol to use.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
      default: undefined,
    }),
    network: X402V2NetworkSchema,
    asset: BlockchainAddressSchema,
    amount: t.String({
      example: '1000000',
      description: 'The amount to pay for the resource in atomic units of the payment asset.',
    }),
    payTo: BlockchainAddressSchema,
    maxTimeoutSeconds: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum time in seconds for the resource server to respond.',
    }),
    extra: t.Optional(
      t.Object(
        {},
        {
          example: { name: 'USDC', version: '2' },
          description: 'The optional additional scheme-specific payment info.',
        },
      ),
    ),
  },
  {
    title: 'x402V2PaymentRequirements',
    description:
      'The x402 v2 payment requirements. Uses CAIP-2 network identifiers and supports `exact`, `upto`, and `batch-settlement` schemes. Carries only the payment fields (no resource metadata — that is in the enclosing `x402V2PaymentPayload.resource`).',
  },
)

export const X402V1NetworkSchema = t.UnionEnum(
  ['base', 'base-sepolia', 'solana', 'solana-devnet'],
  {
    example: 'base',
    description:
      'The x402 v1 network identifier. x402 v1 uses human-readable network names. Supported networks: Base mainnet and testnet, Solana mainnet and devnet.',
    default: undefined,
  },
)

export const DescriptionSchema = t.String({
  minLength: 0,
  maxLength: 500,
  example: 'A description of the resource.',
  description: 'A human-readable description.',
})

export const X402V1PaymentRequirementsSchema = t.Object(
  {
    scheme: t.Literal('exact', {
      example: 'exact',
      description:
        'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
    }),
    network: X402V1NetworkSchema,
    maxAmountRequired: t.String({
      example: '1000000',
      description:
        'The maximum amount required to pay for the resource in atomic units of the payment asset.',
    }),
    resource: t.String({
      example: 'https://api.example.com/premium/resource/123',
      description: 'The URL of the resource to pay for.',
    }),
    description: DescriptionSchema,
    mimeType: t.String({
      example: 'application/json',
      description: 'The MIME type of the resource response.',
    }),
    outputSchema: t.Optional(
      t.Object(
        {},
        {
          example: { data: 'string' },
          description: 'The optional JSON schema describing the resource output.',
        },
      ),
    ),
    payTo: BlockchainAddressSchema,
    maxTimeoutSeconds: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum time in seconds for the resource server to respond.',
    }),
    asset: BlockchainAddressSchema,
    extra: t.Optional(
      t.Object(
        {},
        {
          example: { gasLimit: '1000000' },
          description: 'The optional additional scheme-specific payment info.',
        },
      ),
    ),
  },
  {
    title: 'x402V1PaymentRequirements',
    description:
      'The x402 v1 payment requirements. Uses human-readable network names, and carries resource metadata (`resource`, `description`, `mimeType`) alongside the payment fields. The only supported scheme is `exact`.',
  },
)

export const X402PaymentRequirementsSchema = t.Union(
  [X402V2PaymentRequirementsSchema, X402V1PaymentRequirementsSchema],
  {
    description:
      "The x402 protocol payment requirements that the resource server expects the client's payment payload to meet.",
  },
)

export const X402ResourceInfoSchema = t.Object(
  {
    url: t.Optional(
      t.String({
        example: 'https://api.example.com/premium/resource/123',
        description: 'The URL of the resource.',
      }),
    ),
    description: t.Optional(DescriptionSchema),
    mimeType: t.Optional(
      t.String({
        example: 'application/json',
        description: 'The MIME type of the resource response.',
      }),
    ),
  },
  { description: 'Describes the resource being accessed in x402 protocol.' },
)

export const X402PaymentRequiredSchema = t.Object(
  {
    x402Version: X402VersionSchema,
    accepts: t.Array(X402PaymentRequirementsSchema, {
      minItems: 1,
      maxItems: 16,
      example: [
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
      description:
        'The list of payment options the resource server accepts. At least one option must be present.',
    }),
    resource: t.Optional(X402ResourceInfoSchema),
    error: t.Optional(
      t.String({
        example: 'PAYMENT-SIGNATURE header is required',
        description:
          'An optional error message from the resource server describing why payment is required.',
      }),
    ),
    extensions: t.Optional(
      t.Object(
        {},
        {
          example: {},
          description:
            'Optional protocol extensions. Unknown keys are forwarded as-is into the signed payment payload.',
        },
      ),
    ),
  },
  {
    description:
      'The x402 protocol payment required response body, returned by a resource server when a request lacks valid payment. Contains the accepted payment options, optional resource metadata, and an optional error message from the resource server.',
  },
)

export const X402ExactEvmPayloadSchema = t.Object(
  {
    signature: t.String({
      pattern: '^0x[0-9a-fA-F]{130,}$',
      example:
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      description:
        'The EIP-712 hex-encoded signature of the ERC-3009 authorization message. Smart account signatures may be longer than 65 bytes.',
    }),
    authorization: t.Object(
      {
        from: t.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
        }),
        to: t.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          description: 'The 0x-prefixed, checksum EVM address of the recipient of the payment.',
        }),
        value: t.String({
          example: '1000000000000000000',
          description: 'The value of the payment, in atomic units of the payment asset.',
        }),
        validAfter: t.String({
          example: '1716150000',
          description: 'The unix timestamp after which the payment is valid.',
        }),
        validBefore: t.String({
          example: '1716150000',
          description: 'The unix timestamp before which the payment is valid.',
        }),
        nonce: t.String({
          pattern: '^0x[0-9a-fA-F]{64}$',
          example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
          description: 'The hex-encoded nonce of the payment (bytes32).',
        }),
      },
      {
        example: {
          from: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          to: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          value: '1000000000000000000',
          validAfter: '1716150000',
          validBefore: '1716150000',
          nonce: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
        },
        description: 'The authorization data for the ERC-3009 authorization message.',
      },
    ),
  },
  {
    example: {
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
    title: 'x402ExactEvmPayload',
    description:
      'The x402 protocol exact scheme payload for EVM networks. The scheme is implemented using ERC-3009. For more details, please see [EVM Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_evm.md).',
  },
)

export const X402ExactEvmPermit2PayloadSchema = t.Object(
  {
    signature: t.String({
      pattern: '^0x[0-9a-fA-F]{130,}$',
      example:
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      description:
        'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
    }),
    permit2Authorization: t.Object(
      {
        from: t.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
        }),
        permitted: t.Object(
          {
            token: t.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              example: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
              description: 'The 0x-prefixed, checksum EVM address of the token to transfer.',
            }),
            amount: t.String({
              example: '1000000',
              description: 'The amount to transfer in atomic units.',
            }),
          },
          { description: 'The token permissions for the transfer.' },
        ),
        spender: t.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          example: '0x4020615294c913F045dc10f0a5cdEbd86c280001',
          description:
            'The 0x-prefixed, checksum EVM address of the spender (x402 Permit2 proxy contract).',
        }),
        nonce: t.String({
          pattern: '^[0-9]+$',
          example: '12345678901234567890',
          description: 'The Permit2 nonce as a decimal string (uint256).',
        }),
        deadline: t.String({
          example: '1716150000',
          description: 'The unix timestamp before which the permit is valid.',
        }),
        witness: t.Object(
          {
            to: t.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
              description: 'The 0x-prefixed, checksum EVM address of the recipient.',
            }),
            validAfter: t.String({
              example: '1716150000',
              description: 'The unix timestamp after which the payment is valid.',
            }),
            extra: t.Optional(
              t.String({
                pattern: '^0x[0-9a-fA-F]*$',
                example: '0x',
                description: 'Optional hex-encoded extra data.',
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
        example: {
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
        description: 'The authorization data for the Permit2 PermitWitnessTransferFrom message.',
      },
    ),
  },
  {
    example: {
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
    title: 'x402ExactEvmPermit2Payload',
    description:
      'The x402 protocol exact scheme payload for EVM networks using Permit2. Permit2 is a universal token approval mechanism that works with any ERC-20 token, unlike ERC-3009 which requires token-level support.',
  },
)

export const X402ExactSolanaPayloadSchema = t.Object(
  {
    transaction: t.String({
      example:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description: 'The base64-encoded Solana transaction.',
    }),
  },
  {
    example: {
      transaction:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
    },
    title: 'x402ExactSolanaPayload',
    description:
      'The x402 protocol exact scheme payload for Solana networks. For more details, please see [Solana Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_svm.md).',
  },
)

export const X402UptoEvmPermit2PayloadSchema = t.Object(
  {
    signature: t.String({
      pattern: '^0x[0-9a-fA-F]{130,}$',
      example:
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      description:
        'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
    }),
    permit2Authorization: t.Object(
      {
        from: t.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          example: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
          description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
        }),
        permitted: t.Object(
          {
            token: t.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              example: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
              description: 'The 0x-prefixed, checksum EVM address of the token to transfer.',
            }),
            amount: t.String({
              example: '5000000',
              description: 'The maximum amount the client authorizes to transfer in atomic units.',
            }),
          },
          { description: 'The token permissions for the transfer.' },
        ),
        spender: t.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          example: '0x4020A4f3b7b90ccA423B9fabCc0CE57C6C240002',
          description:
            'The 0x-prefixed, checksum EVM address of the spender (the x402 Upto Permit2 proxy contract).',
        }),
        nonce: t.String({
          pattern: '^[0-9]+$',
          example: '12345678901234567890',
          description: 'The Permit2 nonce as a decimal string (uint256).',
        }),
        deadline: t.String({
          example: '1740672154',
          description: 'The unix timestamp before which the permit is valid.',
        }),
        witness: t.Object(
          {
            to: t.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              example: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
              description: 'The 0x-prefixed, checksum EVM address of the recipient.',
            }),
            facilitator: t.String({
              pattern: '^0x[0-9a-fA-F]{40}$',
              example: '0x1111111111111111111111111111111111111111',
              description:
                'The 0x-prefixed, checksum EVM address of the facilitator authorized to settle this payment. MUST match the `facilitatorAddress` advertised in the payment requirements `extra` field.',
            }),
            validAfter: t.String({
              example: '1740672089',
              description: 'The unix timestamp after which the payment is valid.',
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
    example: {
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
    title: 'x402UptoEvmPermit2Payload',
    description:
      'The x402 protocol upto scheme payload for EVM networks using Permit2. The `upto` scheme authorizes a maximum amount and lets the facilitator settle for the actual amount used. Structurally identical to `x402ExactEvmPermit2Payload` except `permit2Authorization.witness` carries an additional `facilitator` address that binds the authorization to a specific facilitator (the one announced via `extra.facilitatorAddress` in the payment requirements). For more details, see [EVM Upto Scheme Details](https://github.com/x402-foundation/x402/blob/main/specs/schemes/upto/scheme_upto_evm.md).',
  },
)

export const X402BatchSettlementChannelConfigSchema = t.Object(
  {
    payer: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
      description: 'The 0x-prefixed, checksum EVM address of the payer (channel funder).',
    }),
    payerAuthorizer: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
      description:
        'The 0x-prefixed, checksum EVM address authorized to sign vouchers on behalf of the payer.',
    }),
    receiver: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
      description:
        'The 0x-prefixed, checksum EVM address of the receiver (resource server / merchant).',
    }),
    receiverAuthorizer: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x1111111111111111111111111111111111111111',
      description:
        'The 0x-prefixed, checksum EVM address authorized to sign claim batches on behalf of the receiver (typically the facilitator).',
    }),
    token: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
      description: 'The 0x-prefixed, checksum EVM address of the ERC-20 payment token.',
    }),
    withdrawDelay: t.Integer({
      minimum: 900,
      maximum: 2592000,
      example: 86400,
      description:
        'The non-cooperative withdraw delay in seconds. Must be between 900 (15 minutes) and 2,592,000 (30 days).',
    }),
    salt: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0x0000000000000000000000000000000000000000000000000000000000000001',
      description:
        'A 32-byte salt used to differentiate channels between the same payer/receiver pair.',
    }),
  },
  {
    example: {
      payer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
      payerAuthorizer: '0x857b06519E91e3A54538791bDbb0E22373e36b66',
      receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
      receiverAuthorizer: '0x1111111111111111111111111111111111111111',
      token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
      withdrawDelay: 86400,
      salt: '0x0000000000000000000000000000000000000000000000000000000000000001',
    },
    title: 'x402BatchSettlementChannelConfig',
    description:
      'Immutable configuration for an x402 batch-settlement payment channel. The EIP-712 hash of this struct produces the `channelId` used by all batch-settlement payloads.',
  },
)

export const X402BatchSettlementVoucherSchema = t.Object(
  {
    channelId: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      description: "The 32-byte EIP-712 hash of the `channelConfig` for this voucher's channel.",
    }),
    maxClaimableAmount: t.String({
      pattern: '^[0-9]+$',
      example: '5000000',
      description:
        'The cumulative maximum amount (uint128 as decimal string) the receiver is authorized to claim from this channel as of this voucher.',
    }),
    signature: t.String({
      pattern: '^0x[0-9a-fA-F]+$',
      example:
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
      description: 'The EIP-712 hex-encoded signature of the voucher by `payerAuthorizer`.',
    }),
  },
  {
    example: {
      channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      maxClaimableAmount: '5000000',
      signature:
        '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
    },
    title: 'x402BatchSettlementVoucher',
    description:
      'A signed cumulative-ceiling voucher for an x402 batch-settlement channel. `maxClaimableAmount` is monotonically increasing across requests in the same channel; the receiver may claim any amount up to this ceiling.',
  },
)

export const X402BatchSettlementDepositPayloadSchema = t.Object(
  {
    type: t.Literal('deposit', {
      description:
        'The payload-type discriminator. Must be `"deposit"` for a channel-funding deposit payload.',
    }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
    deposit: t.Object(
      {
        amount: t.String({
          pattern: '^[0-9]+$',
          example: '10000000',
          description: 'The deposit amount in atomic units of `channelConfig.token`.',
        }),
        authorization: t.Object(
          {
            erc3009Authorization: t.Optional(
              t.Object(
                {
                  validAfter: t.String({
                    example: '1716150000',
                    description: 'The unix timestamp after which the authorization is valid.',
                  }),
                  validBefore: t.String({
                    example: '1716160000',
                    description: 'The unix timestamp before which the authorization is valid.',
                  }),
                  salt: t.String({
                    pattern: '^0x[0-9a-fA-F]{64}$',
                    example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                    description: 'The 32-byte ERC-3009 nonce/salt for replay protection.',
                  }),
                  signature: t.String({
                    pattern: '^0x[0-9a-fA-F]+$',
                    example:
                      '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
                    description: 'The EIP-712 hex-encoded signature of the ERC-3009 authorization.',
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
    example: {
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
    title: 'x402BatchSettlementDepositPayload',
    description:
      'Sent on the first request to fund a channel via an ERC-3009 receiveWithAuthorization deposit.',
  },
)

export const X402BatchSettlementVoucherPayloadSchema = t.Object(
  {
    type: t.Literal('voucher', {
      description:
        'The payload-type discriminator. Must be `"voucher"` for a voucher-only payment against an already-funded channel.',
    }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
  },
  {
    example: {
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
    title: 'x402BatchSettlementVoucherPayload',
    description:
      'Sent on subsequent requests against an already-funded channel; carries only the latest cumulative voucher.',
  },
)

export const X402BatchSettlementClaimSchema = t.Object(
  {
    voucher: t.Object(
      {
        channel: X402BatchSettlementChannelConfigSchema,
        maxClaimableAmount: t.String({
          pattern: '^[0-9]+$',
          example: '5000000',
          description:
            'The cumulative maximum claimable amount (uint128 as decimal string) signed by the payer authorizer.',
        }),
      },
      {
        description:
          'The voucher to claim, identified by the channel config it was signed against and its cumulative ceiling. Field shape mirrors the on-chain claim struct.',
      },
    ),
    signature: t.String({
      pattern: '^0x[0-9a-fA-F]+$',
      description: 'The voucher signature from `payerAuthorizer`.',
    }),
    totalClaimed: t.String({
      pattern: '^[0-9]+$',
      example: '3000000',
      description: 'The cumulative amount already claimed from this channel as of this claim.',
    }),
  },
  {
    example: {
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
    title: 'x402BatchSettlementClaim',
    description:
      'A single voucher claim within a batched on-chain claim transaction. Used by `x402BatchSettlementClaimPayload.claims` and by the server-enriched shape of `x402BatchSettlementRefundPayload.claims`.\nNOTE: the nested `voucher` here has a **different shape** from the top-level `x402BatchSettlementVoucher` schema. The top-level voucher is the signed cumulative-ceiling message sent by a client (`{channelId, maxClaimableAmount, signature}`). This nested `voucher` mirrors the on-chain claim struct (`{channel: ChannelConfig, maxClaimableAmount}`) that participates in the EIP-712 hash, with `signature` and `totalClaimed` as siblings rather than nested fields. The field names match the upstream x402 protocol and the on-chain Solidity struct; they cannot be renamed without breaking wire and EIP-712 compatibility.',
  },
)

export const X402BatchSettlementRefundPayloadSchema = t.Object(
  {
    type: t.Literal('refund', {
      description:
        'The payload-type discriminator. Must be `"refund"` for both the client-emitted and server-enriched shape.',
    }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
    amount: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '1000000',
        description:
          'The refund amount in atomic units of `channelConfig.token`. Optional in the client-emitted shape (defaults to the full remaining channel balance). Required when the payload is enriched by a mediating server.',
      }),
    ),
    refundNonce: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '1',
        description:
          'The on-chain refund nonce for replay protection (uint256 as decimal string). Only present on the server-enriched shape.',
      }),
    ),
    claims: t.Optional(
      t.Array(X402BatchSettlementClaimSchema, {
        description:
          'Voucher claims to include atomically with the refund. Only present on the server-enriched shape.',
      }),
    ),
    refundAuthorizerSignature: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'Optional EIP-712 signature from the receiver authorizer over the refund. When omitted, the facilitator auto-signs.',
      }),
    ),
    claimAuthorizerSignature: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'Optional EIP-712 signature from the receiver authorizer over the included claims. When omitted, the facilitator auto-signs.',
      }),
    ),
  },
  {
    example: {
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
    title: 'x402BatchSettlementRefundPayload',
    description:
      'A cooperative refund request. The client emits the minimal shape (just `channelConfig` and `voucher`, with an optional `amount`). A mediating server enriches the payload with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent. Field presence determines which shape was sent; the facilitator dispatches accordingly.',
  },
)

export const X402BatchSettlementClaimPayloadSchema = t.Object(
  {
    type: t.Literal('claim', {
      description:
        'The payload-type discriminator. Must be `"claim"` for a server-to-facilitator on-chain claim batch request.',
    }),
    claims: t.Array(X402BatchSettlementClaimSchema, {
      description: 'The list of voucher claims to batch in a single on-chain `claim` call.',
    }),
    claimAuthorizerSignature: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'Optional EIP-712 signature from the receiver authorizer over the claim batch. When omitted, the facilitator auto-signs.',
      }),
    ),
  },
  {
    example: {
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
    title: 'x402BatchSettlementClaimPayload',
    description:
      'Server-to-facilitator request to batch on-chain claims of accumulated vouchers. `claimAuthorizerSignature` is optional; when absent the facilitator auto-signs with its receiver-authorizer key.',
  },
)

export const X402BatchSettlementSettlePayloadSchema = t.Object(
  {
    type: t.Literal('settle', {
      description:
        'The payload-type discriminator. Must be `"settle"` for a server-to-facilitator request to move claimed funds to the receiver.',
    }),
    receiver: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
      description: 'The 0x-prefixed, checksum EVM address of the receiver to settle to.',
    }),
    token: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
      description: 'The 0x-prefixed, checksum EVM address of the token to settle.',
    }),
  },
  {
    example: {
      type: 'settle',
      receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
      token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
    },
    title: 'x402BatchSettlementSettlePayload',
    description:
      'Server-to-facilitator request to transfer claimed funds for a `(receiver, token)` pair to the receiver wallet.',
  },
)

export const X402BatchSettlementEvmPayloadSchema = t.Union(
  [
    X402BatchSettlementDepositPayloadSchema,
    X402BatchSettlementVoucherPayloadSchema,
    X402BatchSettlementRefundPayloadSchema,
    X402BatchSettlementClaimPayloadSchema,
    X402BatchSettlementSettlePayloadSchema,
  ],
  {
    title: 'x402BatchSettlementEvmPayload',
    description:
      'The x402 protocol batch-settlement scheme payload for EVM networks. The `batch-settlement` scheme uses pre-funded payment channels with off-chain cumulative-ceiling vouchers, allowing servers to batch-claim accumulated value in a single on-chain transaction. The payload is a discriminated union on the `type` field with five variants:\n\n  - `deposit`: client-initiated channel funding via ERC-3009.\n  - `voucher`: client-side cumulative voucher against an already-funded channel.\n  - `refund`: cooperative refund request. The client emits a minimal shape (just channelConfig + voucher, with an optional `amount`); a mediating server enriches it with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent.\n  - `claim`: server-to-facilitator request to batch on-chain voucher claims.\n  - `settle`: server-to-facilitator request to transfer claimed funds to the receiver.\n\nFor more details, see [batch-settlement specs](https://github.com/x402-foundation/x402/tree/main/specs/schemes/batch-settlement).',
  },
)

export const X402V2PaymentPayloadSchema = t.Object(
  {
    x402Version: X402VersionSchema,
    payload: t.Union(
      [
        X402ExactEvmPayloadSchema,
        X402ExactEvmPermit2PayloadSchema,
        X402ExactSolanaPayloadSchema,
        X402UptoEvmPermit2PayloadSchema,
        X402BatchSettlementEvmPayloadSchema,
      ],
      {
        example: {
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
        description:
          'The payload of the payment depending on the x402Version, scheme, and network. Discriminated by scheme-specific fields: exact-EVM/upto-EVM payloads carry a `signature`; exact-Solana carries a `transaction`; batch-settlement carries a `type` discriminator. See `x402BatchSettlementEvmPayload` for the documented batch-settlement variants.',
      },
    ),
    accepted: X402V2PaymentRequirementsSchema,
    resource: t.Optional(X402ResourceInfoSchema),
    extensions: t.Optional(
      t.Object(
        {},
        {
          example: { bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } },
          description: 'Optional protocol extensions.',
        },
      ),
    ),
  },
  {
    example: {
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
    title: 'x402V2PaymentPayload',
    description:
      'The x402 v2 protocol payment payload. Uses CAIP-2 network identifiers. The `accepted` field carries the full payment requirements; `scheme` and `network` are not top-level fields (they are on the nested `accepted` object).',
  },
)

export const X402V1PaymentPayloadSchema = t.Object(
  {
    x402Version: X402VersionSchema,
    scheme: t.Literal('exact', {
      example: 'exact',
      description:
        'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
    }),
    network: X402V1NetworkSchema,
    payload: t.Union(
      [X402ExactEvmPayloadSchema, X402ExactEvmPermit2PayloadSchema, X402ExactSolanaPayloadSchema],
      {
        example: {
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
        description:
          'The payload of the payment depending on the x402Version, scheme, and network.',
      },
    ),
  },
  {
    example: {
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
    title: 'x402V1PaymentPayload',
    description:
      'The x402 v1 protocol payment payload. Uses human-readable network names and requires `scheme` and `network` alongside the inner `payload` object.',
  },
)

export const X402PaymentPayloadSchema = t.Union(
  [X402V2PaymentPayloadSchema, X402V1PaymentPayloadSchema],
  {
    description:
      'The x402 protocol payment payload that the client attaches to x402-paid API requests to the resource server in the PAYMENT-SIGNATURE header.\nFor EVM networks, smart account signatures can be longer than 65 bytes.',
  },
)

export const EvmAccountSchema = t.Object({
  address: t.String({
    pattern: '^0x[0-9a-fA-F]{40}$',
    example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    description: 'The 0x-prefixed, checksum EVM address.',
  }),
  name: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
      example: 'my-account',
      description:
        "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all EVM accounts in the developer's CDP Project.",
    }),
  ),
  policies: t.Optional(
    t.Array(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
      {
        example: ['123e4567-e89b-12d3-a456-426614174000'],
        description:
          'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
      },
    ),
  ),
  createdAt: t.Optional(
    t.Date({
      example: '2025-03-25T12:00:00Z',
      description: 'The UTC ISO 8601 timestamp at which the account was created.',
    }),
  ),
  updatedAt: t.Optional(
    t.Date({
      example: '2025-03-26T12:00:00Z',
      description: 'The UTC ISO 8601 timestamp at which the account was last updated.',
    }),
  ),
})

export const EvmEip7702DelegationOperationSchema = t.Object(
  {
    delegationOperationId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'The unique identifier for the delegation operation.',
    }),
    status: t.UnionEnum(['UNSPECIFIED', 'PENDING', 'SUBMITTED', 'COMPLETED', 'FAILED'], {
      example: 'COMPLETED',
      description:
        'The current status of the delegation operation.\nUNSPECIFIED means the status has not been set. PENDING means the operation has been created but not yet submitted. SUBMITTED means the operation has been submitted to the network. COMPLETED means the operation has completed successfully. FAILED means the operation has failed.',
      default: undefined,
    }),
    transactionHash: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]{64}$',
        example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
        description:
          'The hash of the delegation transaction, if available. Present once the transaction has been submitted to the network.',
      }),
    ),
    network: EvmEip7702DelegationNetworkSchema,
    delegateAddress: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        example: '0x7702cb554e6bFb442cb743A7dF23154544a7176C',
        description:
          'The address the account has delegated to, if any. Only present when the account has an active delegation.',
      }),
    ),
  },
  { description: 'The status of an EIP-7702 delegation operation.' },
)

export const EvmSmartAccountSchema = t.Object({
  address: t.String({
    pattern: '^0x[0-9a-fA-F]{40}$',
    example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    description: 'The 0x-prefixed, checksum address of the Smart Account.',
  }),
  owners: t.Array(t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }), {
    example: ['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a'],
    description:
      'Today, only a single owner can be set for a Smart Account, but this is an array to allow having multiple owners in the future. The address is a 0x-prefixed, checksum address.',
  }),
  name: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
      example: 'my-smart-account',
      description:
        "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Smart Accounts in the developer's CDP Project.",
    }),
  ),
  policies: t.Optional(
    t.Array(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
      {
        example: ['123e4567-e89b-12d3-a456-426614174000'],
        description:
          'The list of policy IDs that apply to the smart account. This will include both the project-level policy and the account-level policy, if one exists.',
      },
    ),
  ),
  createdAt: t.Optional(
    t.Date({
      example: '2025-03-25T12:00:00Z',
      description: 'The UTC ISO 8601 timestamp at which the account was created.',
    }),
  ),
  updatedAt: t.Optional(
    t.Date({
      example: '2025-03-26T12:00:00Z',
      description: 'The UTC ISO 8601 timestamp at which the account was last updated.',
    }),
  ),
})

export const SpendPermissionNetworkSchema = t.UnionEnum(
  [
    'base',
    'base-sepolia',
    'ethereum',
    'ethereum-sepolia',
    'optimism',
    'arbitrum',
    'avalanche',
    'polygon',
  ],
  { example: 'base', description: 'The network the spend permission is on.', default: undefined },
)

export const CreateSpendPermissionRequestSchema = t.Object(
  {
    network: SpendPermissionNetworkSchema,
    spender: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
      description:
        "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
    }),
    token: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
      description:
        'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
    }),
    allowance: t.String({
      example: '1000000000000000000',
      description:
        'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
    }),
    period: t.String({
      example: '86400',
      description: 'Time duration for resetting used allowance on a recurring basis (seconds).',
    }),
    start: t.String({
      example: '0',
      description: 'The start time for this spend permission, in Unix seconds.',
    }),
    end: t.String({
      example: '281474976710655',
      description: 'The expiration time for this spend permission, in Unix seconds.',
    }),
    salt: t.Optional(
      t.String({
        example: '95959551014433038874972658238091428449162862973207257628575040053304171156143',
        description:
          'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
      }),
    ),
    extraData: t.Optional(
      t.String({ example: '0x', description: 'Arbitrary data to include in the permission.' }),
    ),
    paymasterUrl: t.Optional(UrlSchema),
  },
  { description: 'Request parameters for creating a Spend Permission.' },
)

export const SpendPermissionSchema = t.Object(
  {
    account: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0xd53Ee96438383Bb1eff07958D110B81363E9Ab47',
      description: 'Smart account this spend permission is valid for.',
    }),
    spender: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
      description: "Entity that can spend account's tokens.",
    }),
    token: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
      description: 'Token address (ERC-7528 native token address or ERC-20 contract).',
    }),
    allowance: t.String({
      example: '1000000000000000000',
      description:
        'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
    }),
    period: t.String({
      example: '86400',
      description: 'Time duration for resetting used allowance on a recurring basis (seconds).',
    }),
    start: t.String({
      example: '0',
      description: 'The start time for this spend permission, in Unix seconds.',
    }),
    end: t.String({
      example: '281474976710655',
      description: 'The expiration time for this spend permission, in Unix seconds.',
    }),
    salt: t.String({
      example: '0',
      description:
        'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
    }),
    extraData: t.String({
      example: '0x',
      description: 'Arbitrary data to include in the permission.',
    }),
  },
  {
    example: {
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
    description: 'The core spend permission.',
  },
)

export const SpendPermissionResponseObjectSchema = t.Object({
  permission: SpendPermissionSchema,
  permissionHash: t.String({
    example: '0x62bc94756bb6221a7913beab6024171fc60d3380fdc06759bfac76e8ccb3f63d',
    description: 'Unique hash identifier for this permission.',
  }),
  revoked: t.Boolean({ example: false, description: 'Whether this permission has been revoked.' }),
  revokedAt: t.Optional(
    t.Date({
      example: '2025-03-25T12:00:00Z',
      description: 'The UTC ISO 8601 timestamp when the permission was revoked (if applicable).',
    }),
  ),
  createdAt: t.Date({
    example: '2025-03-25T12:00:00Z',
    description: 'The UTC ISO 8601 timestamp when the permission was created.',
  }),
  network: SpendPermissionNetworkSchema,
})

export const RevokeSpendPermissionRequestSchema = t.Object(
  {
    network: SpendPermissionNetworkSchema,
    permissionHash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The hash of the spend permission to revoke.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
  },
  { description: 'Request parameters for revoking a Spend Permission.' },
)

export const CatalogVaultIdSchema = t.String({
  pattern: '^cv_[a-f0-9-]{36}$',
  example: 'cv_019ee022-3586-7473-8354-b2c32c18221a',
  description:
    'The globally unique ID of the catalog vault, which is a UUID prefixed with the string `cv_`.',
})

export const VaultStatusSchema = t.UnionEnum(['pending', 'active', 'failed'], {
  example: 'pending',
  description:
    'The lifecycle status of the vault. A vault is `pending` from creation until its deployment user operation succeeds onchain, then `active`. If the deployment user operation fails onchain, then the status is `failed`.',
  default: undefined,
})

export const ApyMetricsSchema = t.Object(
  {
    apyBps: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 590,
        description:
          'The trailing 30-day net APY, in basis points, after fees. It includes incentive rewards as well as base yield. For example, `590` equates to 5.9%. Only present once sufficient history has been observed.',
      }),
    ),
    apyUpdatedAt: t.Optional(
      t.Date({
        example: '2026-09-22T00:00:00Z',
        description:
          'The time the APY metrics were last updated, in RFC 3339 format. Only present when `apyBps` is present.',
      }),
    ),
  },
  {
    description:
      'The trailing 30-day net APY of a lend resource, along with the timestamp of observation.',
  },
)

export const VaultMetricsSchema = t.Intersect(
  [
    ApyMetricsSchema,
    t.Object({
      tvl: t.Optional(NonNegativeDecimalSchema),
      tvlUpdatedAt: t.Optional(
        t.Date({
          example: '2026-09-22T00:00:00Z',
          description:
            'The time the TVL metrics were last updated, in RFC 3339 format. Only present when `tvl` is present.',
        }),
      ),
    }),
  ],
  { description: 'The current performance metrics of a vault.' },
)

export const VaultSchema = t.Object(
  {
    vaultId: VaultIdSchema,
    address: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x15966F1582CAEFB56CDB4Fba1dC622E41F2Ad33D',
      description:
        'The 0x-prefixed onchain address of the vault. The address is deterministic and known at creation; the vault deploys at this address once the deployment user operation is included onchain.',
    }),
    catalogVaultId: CatalogVaultIdSchema,
    performanceFeeBps: t.Integer({
      minimum: 0,
      maximum: 5000,
      example: 2000,
      description:
        'Your performance fee, in basis points. CDP charges an additional fee equal to currently 10% (1000 bps) of your fee. The fee applies to base yield only and does not apply to incentive rewards. `metrics.apyBps` includes those rewards.',
    }),
    feeRecipientAddress: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: "The 0x-prefixed address that receives the vault's performance fees.",
    }),
    network: LendNetworkSchema,
    status: VaultStatusSchema,
    createdAt: t.Date({
      example: '2026-09-15T15:39:37Z',
      description: 'The time the vault was created, in RFC 3339 format.',
    }),
    underlyingAsset: AssetSchema,
    metrics: t.Optional(VaultMetricsSchema),
  },
  { description: 'A vault created on top of a catalog vault.' },
)

export const VaultRedeemFeesRequestSchema = t.Object(
  {
    vaultId: VaultIdSchema,
    maxSlippageBps: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9999,
        example: 100,
        description:
          'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
      }),
    ),
  },
  {
    description:
      'Fields shared by vault fee redemption requests. Composed into `EoaVaultRedeemFeesRequest` and `SmartAccountVaultRedeemFeesRequest`, which add their account-specific fields on top.',
  },
)

export const EoaVaultRedeemFeesRequestSchema = t.Intersect([
  VaultRedeemFeesRequestSchema,
  t.Object(
    {},
    {
      example: { vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', maxSlippageBps: 100 },
      description:
        "A request to redeem the fee shares held by the vault's fee recipient EVM account for the vault's underlying asset (e.g. USDC). The account signs an EIP-2612 permit over its vault shares, and the share approval and redemption are executed in a single transaction.",
    },
  ),
])

export const EoaVaultRedeemFeesResponseSchema = t.Object(
  {
    transactionHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
      description:
        'The hash of the broadcast fee redemption transaction, as a 0x-prefixed hex string.',
    }),
  },
  { description: 'The result of a vault fee redemption from an EVM account after broadcast.' },
)

export const SmartAccountVaultRedeemFeesRequestSchema = t.Intersect([
  VaultRedeemFeesRequestSchema,
  t.Object(
    {
      useCdpPaymaster: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to redeem fees without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
        }),
      ),
      paymasterUrl: t.Optional(UrlSchema),
      paymasterContext: t.Optional(PaymasterContextSchema),
    },
    {
      example: { vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', useCdpPaymaster: true },
      description:
        "A request to redeem the fee shares held by the vault's fee recipient EVM Smart Account for the vault's underlying asset (e.g. USDC). The share approval and redemption are batched into a single user operation.",
    },
  ),
])

export const SmartAccountVaultRedeemFeesResponseSchema = t.Object(
  {
    userOpHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description:
        "The hash of the user operation executing the fee redemption, as a 0x-prefixed hex string. Poll `getUserOperation` for the operation's status.",
    }),
  },
  {
    description: 'The result of a vault fee redemption from an EVM Smart Account after broadcast.',
  },
)

export const DepositToVaultBaseRequestSchema = t.Object(
  {
    vaultId: t.Optional(VaultIdSchema),
    amount: t.Optional(VaultDepositAmountSchema),
    receiver: t.Optional(VaultDepositReceiverSchema),
  },
  {
    description:
      'Fields shared by the API-key requests that deposit into a vault from an EVM account or an EVM Smart Account. Composed into `DepositToVaultWithEvmAccountRequest` and `DepositToVaultWithEvmSmartAccountRequest`.',
  },
)

export const DepositToVaultWithEvmAccountRequestSchema = t.Intersect([
  DepositToVaultBaseRequestSchema,
  t.Object(
    { maxSlippageBps: t.Optional(VaultDepositMaxSlippageBpsSchema) },
    {
      example: { vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', amount: '25.50' },
      description:
        "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM account. The account signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
    },
  ),
])

export const DepositToVaultWithEvmSmartAccountRequestSchema = t.Intersect([
  DepositToVaultBaseRequestSchema,
  t.Object(
    {
      useCdpPaymaster: t.Optional(VaultDepositUseCdpPaymasterSchema),
      paymasterUrl: t.Optional(VaultDepositPaymasterUrlSchema),
      paymasterContext: t.Optional(PaymasterContextSchema),
    },
    {
      example: {
        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
        amount: '25.50',
        useCdpPaymaster: true,
      },
      description:
        "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM Smart Account. The token approval and deposit are batched into a single user operation.",
    },
  ),
])

export const WithdrawFromVaultBaseRequestSchema = t.Object(
  {
    vaultId: VaultIdSchema,
    amount: t.Optional(VaultWithdrawAmountSchema),
    withdrawAll: t.Optional(VaultWithdrawAllSchema),
    receiver: t.Optional(VaultWithdrawReceiverSchema),
    maxSlippageBps: t.Optional(VaultWithdrawMaxSlippageBpsSchema),
  },
  {
    description:
      'Fields shared by the API-key requests that withdraw from a vault with an EVM account or an EVM Smart Account. Composed into `WithdrawFromVaultWithEvmAccountRequest` and `WithdrawFromVaultWithEvmSmartAccountRequest`.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
  },
)

export const WithdrawFromVaultWithEvmAccountRequestSchema = t.Intersect([
  WithdrawFromVaultBaseRequestSchema,
  t.Object(
    {},
    {
      example: { vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', amount: '25.50' },
      description:
        "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM account. The account signs an EIP-2612 permit over its vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.",
    },
  ),
])

export const WithdrawFromVaultWithEvmSmartAccountRequestSchema = t.Intersect([
  WithdrawFromVaultBaseRequestSchema,
  t.Object(
    {
      useCdpPaymaster: t.Optional(VaultWithdrawUseCdpPaymasterSchema),
      paymasterUrl: t.Optional(VaultWithdrawPaymasterUrlSchema),
      paymasterContext: t.Optional(PaymasterContextSchema),
    },
    {
      example: {
        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
        withdrawAll: true,
        useCdpPaymaster: true,
      },
      description:
        "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
    },
  ),
])

export const EvmSwapsNetworkSchema = t.UnionEnum(
  ['base', 'ethereum', 'arbitrum', 'optimism', 'polygon'],
  { example: 'base', description: 'The network on which to perform the swap.', default: undefined },
)

export const ToTokenSchema = t.String({
  pattern: '^0x[a-fA-F0-9]{40}$',
  example: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
  description: 'The 0x-prefixed contract address of the token to receive.',
})

export const FromTokenSchema = t.String({
  pattern: '^0x[a-fA-F0-9]{40}$',
  example: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
  description: 'The 0x-prefixed contract address of the token to send.',
})

export const FromAmountSchema = t.String({
  pattern: '^\\d+$',
  example: '1000000000000000000',
  description:
    'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
})

export const TakerSchema = t.String({
  pattern: '^0x[a-fA-F0-9]{40}$',
  example: '0xAc0974bec39a17e36ba4a6b4d238ff944bacb478',
  description:
    'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
})

export const SignerAddressSchema = t.String({
  pattern: '^0x[a-fA-F0-9]{40}$',
  example: '0x922f49447d8a07e3bd95bd0d56f35241523fbab8',
  description:
    'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
})

export const GasPriceSchema = t.String({
  pattern: '^\\d+$',
  example: '1000000000',
  description:
    'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
})

export const SlippageBpsSchema = t.Integer({
  minimum: 0,
  maximum: 10000,
  example: 100,
  description:
    'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
  default: 100,
})

export const TokenFeeSchema = t.Object({
  amount: t.String({
    pattern: '^\\d+$',
    example: '1000000000000000000',
    description:
      'The estimated amount of the fee in atomic units of the `token`. For example, `1000000000000000` if the fee is in ETH equates to 0.001 ETH, `10000` if the fee is in USDC equates to 0.01 USDC, etc.',
  }),
  token: t.String({
    pattern: '^0x[a-fA-F0-9]{40}$',
    example: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
    description:
      'The contract address of the token that the fee is paid in. The address `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` is used for the native token of the network (e.g. ETH).',
  }),
})

export const CommonSwapResponseIssuesAllowanceSchema = t.Object(
  {
    currentAllowance: t.String({
      pattern: '^\\d+$',
      example: '1000000000',
      description: 'The current allowance of the `fromToken` by the `taker`.',
    }),
    spender: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
      description: 'The 0x-prefixed address of to set the allowance on.',
    }),
  },
  {
    example: {
      currentAllowance: '1000000000',
      spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
    },
  },
)

export const CommonSwapResponseIssuesBalanceSchema = t.Object(
  {
    token: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      description: 'The 0x-prefixed contract address of the token.',
    }),
    currentBalance: t.String({
      pattern: '^\\d+$',
      example: '10000000',
      description: 'The current balance of the `fromToken` by the `taker`.',
    }),
    requiredBalance: t.String({
      pattern: '^\\d+$',
      example: '1000000000000000000',
      description: 'The amount of the token that the `taker` must hold.',
    }),
  },
  {
    example: {
      token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
      currentBalance: '1000000000000000000',
      requiredBalance: '1000000000000000000',
    },
  },
)

export const CommonSwapResponseSchema = t.Not(
  t.Object({ liquidityAvailable: t.Optional(t.Literal(false)) }),
  {
    example: {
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
  },
)

export const GetSwapPriceResponseSchema = t.Intersect(
  [
    CommonSwapResponseSchema,
    t.Object({
      gas: t.Union([t.String({ pattern: '^\\d+$' }), t.Null()], {
        example: '100000',
        description:
          'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
      }),
      gasPrice: t.String({
        pattern: '^\\d+$',
        example: '1000000000',
        description:
          'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
      }),
    }),
  ],
  { title: 'GetSwapPriceResponse' },
)

export const SwapUnavailableResponseSchema = t.Not(
  t.Object({ liquidityAvailable: t.Optional(t.Literal(true)) }),
  { example: { liquidityAvailable: false }, title: 'SwapUnavailableResponse' },
)

export const GetSwapPriceResponseWrapperSchema = t.Union(
  [GetSwapPriceResponseSchema, SwapUnavailableResponseSchema],
  { description: 'A wrapper for the response of a swap price operation.' },
)

export const SwapPermit2ApprovalSchema = t.Object({
  hash: t.String({
    pattern: '^0x[a-fA-F0-9]{64}$',
    example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    description:
      'The hash for the approval according to [EIP-712](https://eips.ethereum.org/EIPS/eip-712). Computing the hash of the `eip712` field should match the value of this field.',
  }),
  eip712: EIP712MessageSchema,
})

export const CreateSwapQuoteResponseSchema = t.Intersect(
  [
    t.Object({
      permit2: t.Union([SwapPermit2ApprovalSchema, t.Null()], {
        description:
          'The approval object which contains the necessary fields to submit an approval for this transaction. Null if the `fromToken` is the native token or the transaction is a native token wrap / unwrap.',
      }),
      transaction: t.Object(
        {
          to: t.String({
            pattern: '^0x[a-fA-F0-9]{40}$',
            example: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
            description: 'The 0x-prefixed address of the contract to call.',
          }),
          data: t.String({
            example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
            description: 'The hex-encoded call data to send to the contract.',
          }),
          gas: t.String({
            pattern: '^\\d+$',
            example: '100000',
            description:
              'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
          }),
          gasPrice: t.String({
            pattern: '^\\d+$',
            example: '1000000000',
            description:
              'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
          }),
          value: t.String({
            pattern: '^\\d+$',
            example: '1000000000000000000',
            description: 'The value of the transaction in Wei.',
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
  { title: 'CreateSwapQuoteResponse' },
)

export const CreateSwapQuoteResponseWrapperSchema = t.Union(
  [CreateSwapQuoteResponseSchema, SwapUnavailableResponseSchema],
  { description: 'A wrapper for the response of a swap quote operation.' },
)

export const ListEvmTokenBalancesNetworkSchema = t.UnionEnum(
  ['base', 'base-sepolia', 'ethereum', 'arbitrum', 'polygon', 'optimism'],
  {
    example: 'base',
    description: 'The name of the supported EVM networks in human-readable format.',
    default: undefined,
  },
)

export const TokenAmountSchema = t.Object(
  {
    amount: t.String({
      pattern: '^[0-9]+$',
      example: '1250000000000000000',
      description:
        'The amount is denominated in the smallest indivisible unit of the token. For ETH, the smallest indivisible unit is Wei (10^-18 ETH). For ERC-20s, the smallest unit is the unit returned from `function totalSupply() public view returns (uint256)`.',
    }),
    decimals: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 18,
      description:
        "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- In the case of the native gas token, `decimals` is defined via convention. As an example, for ETH of Ethereum mainnet, the standard denomination is 10^-18 the smallest denomination (Wei). As such, for ETH on Ethereum mainnet, `decimals` is 18. - In the case of ERC-20 tokens, `decimals` is defined via configuration. `decimals` will be the number returned by `function decimals() public view returns (uint8)` on the underlying token contract.\nNot all tokens have a `decimals` field, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#decimals). This field will be left empty if the underlying token contract doesn't implement `decimals`.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.",
    }),
  },
  {
    example: { amount: '125000000000000000000', decimals: 18 },
    description: 'Amount of a given token.',
  },
)

export const TokenSchema = t.Object(
  {
    network: ListEvmTokenBalancesNetworkSchema,
    symbol: t.Optional(
      t.String({
        example: 'ETH',
        description:
          'The symbol of this token (ex: SOL, ETH, USDC).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor native gas tokens, this symbol is defined via convention. As an example, for ETH on Ethereum mainnet, the symbol is "ETH". For ERC-20 tokens, this symbol is defined via configuration. `symbol` will be the string returned by `function symbol() public view returns (string)` on the underlying token contract.\nNot all tokens have a symbol, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#symbol). This field will only be populated when the token\'s underlying ERC-20 contract has a `symbol()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Ether',
        description:
          'The name of this token (ex: "Solana", "Ether", "USD Coin").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor native gas tokens, this name is defined via convention. As an example, for ETH on Ethereum mainnet, the name is "Ether". For ERC-20 tokens, this name is defined via configuration. `name` will be the string returned by `function name() public view returns (string)` on the underlying token contract.\nNot all tokens have a name, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#name). This field will only be populated when the token\'s underlying ERC-20 contract has a `name()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
      }),
    ),
    contractAddress: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
      description:
        'The contract address of the token.\nFor Ether, the contract address is `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` per [EIP-7528](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-7528.md). For ERC-20 tokens, this is the contract address where the token is deployed.',
    }),
  },
  {
    example: {
      network: 'base',
      symbol: 'ETH',
      name: 'Ether',
      contractAddress: '0x1234567890123456789012345678901234567890',
    },
    description:
      'General information about a token. Includes the type, the network, and other identifying information.',
  },
)

export const TokenBalanceSchema = t.Object({ amount: TokenAmountSchema, token: TokenSchema })

export const PolicyGroupTypeSchema = t.UnionEnum(['project', 'entity'], {
  description:
    "Whether policy operations use the entity ID or the project ID from the caller's credential.",
  default: 'project',
})

export const EthValueCriterionSchema = t.Object(
  {
    type: t.Literal('ethValue', {
      example: 'ethValue',
      description: 'The type of criterion to use. This should be `ethValue`.',
    }),
    ethValue: t.String({
      pattern: '^[0-9]+$',
      maxLength: 78,
      example: '1000000000000000000',
      description:
        "The amount of ETH, in wei, that the transaction's `value` field should be compared to.",
    }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '<=',
      description:
        "The operator to use for the comparison. The transaction's `value` field will be on the left-hand side of the operator, and the `ethValue` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'EthValueCriterion',
    description: 'A schema for specifying a criterion for the `value` field of an EVM transaction.',
  },
)

export const EvmAddressCriterionSchema = t.Object(
  {
    type: t.Literal('evmAddress', {
      example: 'evmAddress',
      description: 'The type of criterion to use. This should be `evmAddress`.',
    }),
    addresses: t.Array(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          "The 0x-prefixed EVM address that the transaction's `to` field should be compared to.",
      }),
      {
        example: [
          '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          '0x1234567890123456789012345678901234567890',
        ],
        description:
          "A list of 0x-prefixed EVM addresses that the transaction's `to` field should be compared to. There is a limit of 300 addresses per criterion.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. The transaction's `to` field will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'EvmAddressCriterion',
    description: 'A schema for specifying a criterion for the `to` field of an EVM transaction.',
  },
)

export const KnownAbiTypeSchema = t.UnionEnum(['erc20', 'erc721', 'erc1155'], {
  title: 'KnownAbiType',
  description:
    'A reference to an established EIP standard. When referencing a `KnownAbiType` within a policy rule configuring an `EvmDataCriterion`, criteria will only decode function data officially documented in the standard. For more information on supported token standards, see the links below.\n  - [erc20 - Token Standard](https://eips.ethereum.org/EIPS/eip-20).\n  - [erc721 - Non-Fungible Token Standard](https://eips.ethereum.org/EIPS/eip-721).\n  - [erc1155 - Multi Token Standard](https://eips.ethereum.org/EIPS/eip-1155).',
  default: undefined,
})

export const AbiParameterSchema = t.Recursive((Self) =>
  t.Object(
    {
      name: t.Optional(t.String({ example: 'tokenId', description: 'The name of the parameter.' })),
      type: t.String({ example: 'uint256', description: 'The canonical type of the parameter.' }),
      internalType: t.Optional(
        t.String({
          example: 'uint256',
          description: 'The internal Solidity type used by the compiler.',
        }),
      ),
      components: t.Optional(
        t.Array(Self, {
          example: [{ name: 'x', type: 'uint256' }],
          description: 'Used for tuple types.',
        }),
      ),
    },
    {
      example: { name: 'tokenId', type: 'uint256', internalType: 'uint256' },
      description: 'Parameter definition for ABI functions, errors, and constructors.',
    },
  ),
)

export const AbiStateMutabilitySchema = t.UnionEnum(['pure', 'view', 'nonpayable', 'payable'], {
  example: 'view',
  description: 'State mutability of a function in Solidity.',
  default: undefined,
})

export const AbiFunctionSchema = t.Object(
  {
    type: t.Literal('function', {
      example: 'function',
      description: 'The type of the ABI item, must be `function`.',
    }),
    name: t.String({ example: 'approve', description: 'The name of the ABI function.' }),
    inputs: t.Array(AbiParameterSchema, {
      example: [{ name: 'spender', type: 'address', internalType: 'address' }],
      description: 'The list of ABI parameters used for this function.',
    }),
    outputs: t.Array(AbiParameterSchema, {
      example: { name: '', type: 'bool', internalType: 'bool' },
      description: 'The values returned by this function.',
    }),
    constant: t.Optional(
      t.Boolean({
        example: false,
        description: 'Deprecated. Use pure or view from stateMutability instead.',
      }),
    ),
    payable: t.Optional(
      t.Boolean({
        example: false,
        description: 'Deprecated. Use payable or nonpayable from `stateMutability` instead.',
      }),
    ),
    stateMutability: AbiStateMutabilitySchema,
    gas: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Deprecated. Vyper used to provide gas estimates.',
      }),
    ),
  },
  {
    example: {
      type: 'function',
      name: 'balanceOf',
      inputs: [{ name: 'owner', type: 'address', internalType: 'address' }],
      outputs: [{ name: null, type: 'uint256', internalType: 'uint256' }],
      stateMutability: 'view',
    },
    title: 'AbiFunction',
    description: 'ABI function type for contract functions.',
  },
)

export const AbiInputSchema = t.Object(
  {
    type: t.UnionEnum(['constructor', 'error', 'event', 'fallback', 'receive'], {
      example: 'constructor',
      description: 'The type of the ABI item.',
      default: undefined,
    }),
    additionalProperties: t.Optional(t.Unknown()),
  },
  {
    title: 'AbiInput',
    description: 'Generic ABI item type encapsulating all other types besides `function`.',
  },
)

export const AbiSchema = t.Array(t.Union([AbiFunctionSchema, AbiInputSchema]), {
  example: [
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
  description: "Contract ABI Specification following Solidity's external JSON interface format.",
})

export const EvmDataParameterConditionSchema = t.Object(
  {
    name: t.String({
      example: 'to',
      description:
        "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
    }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '==',
      description:
        'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
      default: undefined,
    }),
    value: t.String({
      example: '100000',
      description:
        'A single value to compare the value resolved at `name` to. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
    }),
  },
  { title: 'EvmDataParameterCondition' },
)

export const EvmDataParameterConditionListSchema = t.Object(
  {
    name: t.String({
      example: 'to',
      description:
        "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
    }),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `values` field will be on the right-hand side.',
      default: undefined,
    }),
    values: t.Array(
      t.String({
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A single potential value to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
      }),
      {
        example: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        description:
          'Values to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
      },
    ),
  },
  { title: 'EvmDataParameterConditionList' },
)

export const EvmDataConditionSchema = t.Object(
  {
    function: t.String({
      example: 'transfer',
      description: 'The name of a smart contract function being called.',
    }),
    params: t.Optional(
      t.Array(
        t.Union([EvmDataParameterConditionSchema, EvmDataParameterConditionListSchema], {
          description:
            "A list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
        }),
        {
          example: [
            { name: 'value', operator: '<=', value: '10000' },
            { name: 'to', operator: 'in', values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] },
          ],
          description:
            "An optional list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
        },
      ),
    ),
  },
  {
    example: {
      function: 'transfer',
      params: [
        { name: 'value', operator: '<=', value: '10000' },
        { name: 'to', operator: 'in', values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] },
      ],
    },
    description:
      "A single condition to apply against the function and encoded arguments in the transaction's `data` field. Each `parameter` configuration must be successfully evaluated against the corresponding function argument in order for a policy to be accepted.",
  },
)

export const EvmDataCriterionSchema = t.Object(
  {
    type: t.Literal('evmData', {
      example: 'evmData',
      description: 'The type of criterion to use. This should be `evmData`.',
    }),
    abi: t.Union([KnownAbiTypeSchema, AbiSchema], {
      example: 'erc20',
      description:
        'The ABI of the smart contract being called. This can be a partial structure with only specific functions.',
    }),
    conditions: t.Array(EvmDataConditionSchema, {
      example: [
        { function: 'approve' },
        {
          function: 'transfer',
          params: [
            { name: 'value', operator: '<=', value: '10000' },
            { name: 'to', operator: 'in', values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] },
          ],
        },
      ],
      description:
        "A list of conditions to apply against the function and encoded arguments in the transaction's `data` field. Each condition must be met in order for this policy to be accepted or rejected.",
    }),
  },
  {
    title: 'EvmDataCriterion',
    description: 'A schema for specifying a criterion for the `data` field of an EVM transaction.',
  },
)

export const NetUSDChangeCriterionSchema = t.Object(
  {
    type: t.Literal('netUSDChange', {
      example: 'netUSDChange',
      description: 'The type of criterion to use. This should be `netUSDChange`.',
    }),
    changeCents: t.Integer({
      maximum: 9007199254740991,
      example: 10000,
      description:
        "The amount of USD, in cents, that the total value of a transaction's asset transfer should be compared to.",
    }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '<=',
      description:
        "The operator to use for the comparison. The total value of a transaction's asset transfer will be on the left-hand side of the operator, and the `changeCents` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'NetUSDChangeCriterion',
    description:
      'A schema for specifying a criterion for the USD denominated asset transfer or exposure for a transaction. This includes native transfers, as well as token transfers.',
  },
)

export const SignEvmTransactionCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
      { type: 'ethValue', ethValue: '1000000', operator: '>=' },
      {
        type: 'evmAddress',
        addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        operator: 'in',
      },
    ],
    description: 'A schema for specifying criteria for the SignEvmTransaction operation.',
  },
)

export const SignEvmTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEvmTransaction', {
      example: 'signEvmTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEvmTransactionCriteriaSchema,
  },
  { title: 'SignEvmTransactionRule' },
)

export const EvmNetworkCriterionSchema = t.Object(
  {
    type: t.Literal('evmNetwork', {
      example: 'evmNetwork',
      description: 'The type of criterion to use. This should be `evmNetwork`.',
    }),
    networks: t.Array(
      t.UnionEnum(
        [
          'base-sepolia',
          'base',
          'ethereum',
          'ethereum-sepolia',
          'avalanche',
          'polygon',
          'optimism',
          'arbitrum',
          'arbitrum-sepolia',
          'zora',
          'bnb',
          'world',
          'world-sepolia',
        ],
        {
          example: 'base-sepolia',
          description: 'The network the transaction is for.',
          default: undefined,
        },
      ),
      {
        example: ['base', 'ethereum'],
        description:
          "A list of EVM network identifiers that the transaction's intended `network` should be compared to.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. The transaction's intended `network` will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'EvmNetworkCriterion',
    description:
      'A schema for specifying a criterion for the intended `network` of an EVM transaction.',
  },
)

export const SendEvmTransactionCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
      { type: 'ethValue', ethValue: '1000000', operator: '>=' },
      {
        type: 'evmAddress',
        addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        operator: 'in',
      },
    ],
    description: 'A schema for specifying criteria for the SignEvmTransaction operation.',
  },
)

export const SendEvmTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendEvmTransaction', {
      example: 'sendEvmTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendEvmTransactionCriteriaSchema,
  },
  { title: 'SendEvmTransactionRule' },
)

export const EvmMessageCriterionSchema = t.Object(
  {
    type: t.Literal('evmMessage', {
      example: 'evmMessage',
      description: 'The type of criterion to use. This should be `evmMessage`.',
    }),
    match: t.String({
      example: '^hello ([a-z]+)$',
      description:
        'A regular expression the message is matched against. Accepts valid regular expression syntax described by [RE2](https://github.com/google/re2/wiki/Syntax).',
    }),
  },
  {
    title: 'EvmMessageCriterion',
    description: 'A schema for specifying a criterion for the message being signed.',
  },
)

export const SignEvmMessageCriteriaSchema = t.Array(EvmMessageCriterionSchema, {
  example: [{ type: 'evmMessage', match: '^hello ([a-z]+)$' }],
  description: 'A schema for specifying the rejection criteria for the SignEvmMessage operation.',
})

export const SignEvmMessageRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEvmMessage', {
      example: 'signEvmMessage',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEvmMessageCriteriaSchema,
  },
  { title: 'SignEvmMessageRule' },
)

export const EvmTypedAddressConditionSchema = t.Object(
  {
    addresses: t.Array(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          "The 0x-prefixed EVM address that the value located at the message's path should be compared to.",
      }),
      {
        example: [
          '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          '0x1234567890123456789012345678901234567890',
        ],
        description:
          "A list of 0x-prefixed EVM addresses that the value located at the message's path should be compared to. There is a limit of 300 addresses per criterion.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      default: undefined,
    }),
    path: t.String({
      example: 'targets[0].address',
      description:
        'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
    }),
  },
  {
    title: 'EvmTypedAddressCondition',
    description:
      "A schema for specifying criterion for an address field of an EVM typed message. The address can be deeply nested within the typed data's message.",
  },
)

export const EvmTypedNumericalConditionSchema = t.Object(
  {
    value: t.String({
      pattern: '^[0-9]+$',
      example: '1000000000000000000',
      description: "The amount that the value located at the message's path should be compared to.",
    }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '<=',
      description:
        "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.",
      default: undefined,
    }),
    path: t.String({
      example: 'targets[0].amount',
      description:
        'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
    }),
  },
  {
    title: 'EvmTypedNumericalCondition',
    description:
      "A schema for specifying criterion for a numerical field of an EVM typed message. The value can be deeply nested within the typed data's message.",
  },
)

export const EvmTypedStringConditionSchema = t.Object(
  {
    match: t.String({
      example: '^hello ([a-z]+)$',
      description: 'A regular expression the field is matched against.',
    }),
    path: t.String({
      example: 'targets[0].message',
      description:
        'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
    }),
  },
  {
    title: 'EvmTypedStringCondition',
    description:
      "A schema for specifying criterion for a string field of an EVM typed message. The value can be deeply nested within the typed data's message.",
  },
)

export const SignEvmTypedDataFieldCriterionSchema = t.Object(
  {
    type: t.Literal('evmTypedDataField', {
      example: 'evmTypedDataField',
      description: 'The type of criterion to use. This should be `evmTypedDataField`.',
    }),
    types: t.Object(
      {
        types: t.Record(
          t.String(),
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The name of a key within an EIP-712 data structure.' }),
              ),
              type: t.Optional(
                t.String({
                  description: 'The Solidity type of a value within an EIP-712 data structure.',
                }),
              ),
            }),
            { description: 'Object containing names and types for fields within structured data.' },
          ),
          { description: 'EIP-712 compliant map of model names to model definitions.' },
        ),
        primaryType: t.String({
          description:
            'The name of the root EIP-712 type. This value must be included in the `types` object.',
        }),
      },
      {
        example: {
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
        description:
          'An object containing EIP-712 type definitions, as well as a primary type for the root message object.',
      },
    ),
    conditions: t.Array(
      t.Union([
        EvmTypedAddressConditionSchema,
        EvmTypedNumericalConditionSchema,
        EvmTypedStringConditionSchema,
      ]),
      {
        example: [
          {
            addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
            operator: 'in',
            path: 'to.wallet',
          },
          { value: '50', operator: '>=', path: 'to.score' },
          { match: '^hello ([a-z]+)$', path: 'contents' },
        ],
        description:
          'A list of conditions to check against the data being signed. Each condition must be met for the rule to take effect.',
      },
    ),
  },
  { title: 'SignEvmTypedDataFieldCriterion' },
)

export const SignEvmTypedDataVerifyingContractCriterionSchema = t.Object(
  {
    type: t.Literal('evmTypedDataVerifyingContract', {
      example: 'evmTypedDataVerifyingContract',
      description: 'The type of criterion to use. This should be `evmTypedDataVerifyingContract`.',
    }),
    addresses: t.Array(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        description:
          "The 0x-prefixed EVM address that the domain's verifying contract should be compared to.",
      }),
      {
        example: [
          '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          '0x1234567890123456789012345678901234567890',
        ],
        description:
          "A list of 0x-prefixed EVM addresses that the domain's verifying contract should be compared to. There is a limit of 300 addresses per criterion.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. The domain's verifying contract will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'SignEvmTypedDataVerifyingContractCriterion',
    description: "A schema for specifying criterion for a domain's verifying contract.",
  },
)

export const SignEvmTypedDataCriteriaSchema = t.Array(
  t.Union([SignEvmTypedDataFieldCriterionSchema, SignEvmTypedDataVerifyingContractCriterionSchema]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the SignEvmTypedData operation.',
  },
)

export const SignEvmTypedDataRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEvmTypedData', {
      example: 'signEvmTypedData',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEvmTypedDataCriteriaSchema,
  },
  { title: 'SignEvmTypedDataRule' },
)

export const SolAddressCriterionSchema = t.Object(
  {
    type: t.Literal('solAddress', {
      example: 'solAddress',
      description: 'The type of criterion to use. This should be `solAddress`.',
    }),
    addresses: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana address that is compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      }),
      {
        example: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        description:
          "The Solana addresses that are compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. Each of the native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'SolAddressCriterion',
    description:
      "The criterion for the recipient addresses of a Solana transaction's native transfer instruction.",
  },
)

export const SolValueCriterionSchema = t.Object(
  {
    type: t.Literal('solValue', {
      example: 'solValue',
      description: 'The type of criterion to use. This should be `solValue`.',
    }),
    solValue: t.String({
      example: '1000000000000000000',
      description:
        "The amount of SOL in lamports that the transaction instruction's `value` field should be compared to.",
    }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '<=',
      description:
        "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `solValue` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'SolValueCriterion',
    description:
      'The criterion for the SOL value in lamports of a native transfer instruction in a Solana transaction.',
  },
)

export const SplAddressCriterionSchema = t.Object(
  {
    type: t.Literal('splAddress', {
      example: 'splAddress',
      description: 'The type of criterion to use. This should be `splAddress`.',
    }),
    addresses: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana address that is compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      }),
      {
        example: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        description:
          "The Solana addresses that are compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. Each of the SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'SplAddressCriterion',
    description:
      "The criterion for the recipient addresses of a Solana transaction's SPL token transfer instructions.",
  },
)

export const SplValueCriterionSchema = t.Object(
  {
    type: t.Literal('splValue', {
      example: 'splValue',
      description: 'The type of criterion to use. This should be `splValue`.',
    }),
    splValue: t.String({
      example: '1000000000000000000',
      description:
        "The amount of the SPL token that the transaction instruction's `value` field should be compared to.",
    }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '<=',
      description:
        "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `splValue` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'SplValueCriterion',
    description:
      'The criterion for the SPL token value of a SPL token transfer instruction in a Solana transaction.',
  },
)

export const MintAddressCriterionSchema = t.Object(
  {
    type: t.Literal('mintAddress', {
      example: 'mintAddress',
      description: 'The type of criterion to use. This should be `mintAddress`.',
    }),
    addresses: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana address that is compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      }),
      {
        example: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        description:
          "The Solana addresses that are compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. Each of the token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'MintAddressCriterion',
    description:
      "The criterion for the token mint addresses of a Solana transaction's SPL token transfer instructions.",
  },
)

export const KnownIdlTypeSchema = t.UnionEnum(
  ['SystemProgram', 'TokenProgram', 'AssociatedTokenProgram'],
  {
    title: 'KnownIdlType',
    description:
      'A reference to an established Solana program. When referencing a `KnownIdlType` within a policy rule configuring an `SolDataCriterion`, criteria will decode instruction data as documented in the programs. For more information on supported programs, see the links below.\n  - [SystemProgram](https://docs.rs/solana-program/latest/solana_program/system_instruction/enum.SystemInstruction.html).\n  - [TokenProgram](https://docs.rs/spl-token/latest/spl_token/instruction/enum.TokenInstruction.html).\n  - [AssociatedTokenProgram](https://docs.rs/spl-associated-token-account/latest/spl_associated_token_account/instruction/index.html).',
    default: undefined,
  },
)

export const IdlSchema = t.Object(
  {
    address: t.String({
      example: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
      description: 'The program address.',
    }),
    instructions: t.Array(
      t.Object({
        name: t.String({ example: 'transfer_checked', description: 'The instruction name.' }),
        discriminator: t.Array(t.Integer({ minimum: 0, maximum: 255 }), {
          minItems: 8,
          maxItems: 8,
          example: [119, 250, 202, 24, 253, 135, 244, 121],
          description: 'Array of 8 numbers representing the instruction discriminator.',
        }),
        args: t.Array(
          t.Object({
            name: t.String({ example: 'amount', description: 'The argument name.' }),
            type: t.String({ example: 'u64', description: 'The argument type.' }),
          }),
          { description: 'List of instruction arguments.' },
        ),
        accounts: t.Optional(
          t.Array(
            t.Object({
              name: t.String({ example: 'mint', description: 'The account name.' }),
              writable: t.Optional(
                t.Boolean({ example: true, description: 'Whether the account is writable.' }),
              ),
              signer: t.Optional(
                t.Boolean({ example: false, description: 'Whether the account must be a signer.' }),
              ),
            }),
            { description: 'Optional list of accounts required by the instruction.' },
          ),
        ),
      }),
      {
        example: [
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
        description: 'List of program instructions.',
      },
    ),
    metadata: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ example: 'system_program', description: 'The program name.' }),
          ),
          version: t.Optional(t.String({ example: '0.1.0', description: 'The program version.' })),
          spec: t.Optional(
            t.String({ example: '0.1.0', description: 'The IDL specification version.' }),
          ),
        },
        {
          example: { name: 'system_program', version: '0.1.0', spec: '0.1.0' },
          description: 'Optional metadata about the IDL.',
        },
      ),
    ),
    types: t.Optional(
      t.Array(t.Object({}), {
        example: [
          {
            name: 'MyStruct',
            type: 'struct',
            fields: [
              { name: 'id', type: 'u64' },
              { name: 'owner', type: 'pubkey' },
            ],
          },
        ],
        description: 'Optional type definitions for custom data structures used in the program.',
      }),
    ),
  },
  { description: "IDL Specification following Anchor's IDL format v0.30+." },
)

export const SolDataParameterConditionSchema = t.Object(
  {
    name: t.String({ example: 'amount', description: 'The parameter name.' }),
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '==',
      description:
        'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
      default: undefined,
    }),
    value: t.String({ example: '1000000', description: 'The value to compare against.' }),
  },
  {
    title: 'SolDataParameterCondition',
    description:
      "A single parameter condition to apply against a specific instruction's parameters.",
  },
)

export const SolDataParameterConditionListSchema = t.Object(
  {
    name: t.String({ example: 'amount', description: 'The parameter name.' }),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
      default: undefined,
    }),
    values: t.Array(
      t.String({
        example: '1000000',
        description: 'A single potential value to compare against the resolved `name` value.',
      }),
      {
        example: ['1000000', 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT', '6'],
        description: 'The values to compare against.',
      },
    ),
  },
  {
    title: 'SolDataParameterConditionList',
    description:
      "A single parameter condition to apply against a specific instruction's parameters.",
  },
)

export const SolDataConditionSchema = t.Object(
  {
    instruction: t.String({ example: 'transfer_checked', description: 'The instruction name.' }),
    params: t.Optional(
      t.Array(
        t.Union([SolDataParameterConditionSchema, SolDataParameterConditionListSchema], {
          description:
            "A list of parameter conditions to apply against a specific instruction's data.",
        }),
        {
          example: [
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
          description: 'Parameter conditions for the instruction.',
        },
      ),
    ),
  },
  {
    description:
      'A single condition to apply against a specific instruction type and its parameters.',
  },
)

export const SolDataCriterionSchema = t.Object(
  {
    type: t.Literal('solData', {
      example: 'solData',
      description: 'The type of criterion to use. This should be `solData`.',
    }),
    idls: t.Array(t.Union([KnownIdlTypeSchema, IdlSchema]), {
      example: [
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
      description:
        'List of IDL specifications. Can contain known program names (strings) or custom IDL objects.',
    }),
    conditions: t.Array(SolDataConditionSchema, {
      example: [
        {
          instruction: 'transfer_checked',
          params: [
            { name: 'lamports', operator: '<=', value: '1000000' },
            { name: 'space', operator: '==', value: '64' },
          ],
        },
      ],
      description:
        'A list of conditions to apply against the transaction instruction. Only one condition must evaluate to true for this criterion to be met.',
    }),
  },
  {
    description: 'A schema for specifying criterion for instruction data in a Solana transaction.',
  },
)

export const ProgramIdCriterionSchema = t.Object(
  {
    type: t.Literal('programId', {
      example: 'programId',
      description: 'The type of criterion to use. This should be `programId`.',
    }),
    programIds: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description:
          "The Solana program ID that is compared to the list of program IDs in the transaction's instructions.",
      }),
      {
        example: [
          'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
          '11111111111111111111111111111112',
        ],
        description:
          "The Solana program IDs that are compared to the list of program IDs in the transaction's instructions.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. Each of the program IDs in the transaction's instructions will be on the left-hand side of the operator, and the `programIds` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'ProgramIdCriterion',
    description: "The criterion for the program IDs of a Solana transaction's instructions.",
  },
)

export const SignSolTransactionCriteriaSchema = t.Array(
  t.Union([
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    ProgramIdCriterionSchema,
  ]),
  {
    example: [
      {
        type: 'solAddress',
        addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        operator: 'in',
      },
    ],
    description: 'A schema for specifying criteria for the SignSolTransaction operation.',
  },
)

export const SignSolTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signSolTransaction', {
      example: 'signSolTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignSolTransactionCriteriaSchema,
  },
  { title: 'SignSolTransactionRule' },
)

export const SolNetworkCriterionSchema = t.Object(
  {
    type: t.Literal('solNetwork', {
      example: 'solNetwork',
      description: 'The type of criterion to use. This should be `solNetwork`.',
    }),
    networks: t.Array(
      t.UnionEnum(['solana-devnet', 'solana'], {
        example: 'solana-devnet',
        description: 'The Solana network the transaction is for.',
        default: undefined,
      }),
      {
        example: ['solana-devnet', 'solana'],
        description:
          "The Solana networks that the transaction's intended network should be compared to.",
      },
    ),
    operator: t.UnionEnum(['in', 'not in'], {
      example: 'in',
      description:
        "The operator to use for the comparison. The transaction's intended network will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
      default: undefined,
    }),
  },
  {
    title: 'SolNetworkCriterion',
    description: 'The criterion for the Solana network of a transaction.',
  },
)

export const SendSolTransactionCriteriaSchema = t.Array(
  t.Union([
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
    example: [
      {
        type: 'solAddress',
        addresses: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        operator: 'in',
      },
      { type: 'solValue', solValue: '1000000000000000000', operator: '<=' },
    ],
    description: 'A schema for specifying criteria for the SendSolTransaction operation.',
  },
)

export const SendSolTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendSolTransaction', {
      example: 'sendSolTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendSolTransactionCriteriaSchema,
  },
  { title: 'SendSolTransactionRule' },
)

export const SolMessageCriterionSchema = t.Object(
  {
    type: t.Literal('solMessage', {
      example: 'solMessage',
      description: 'The type of criterion to use. This should be `solMessage`.',
    }),
    match: t.String({
      example: '^hello ([a-z]+)$',
      description: 'A regular expression the field is matched against.',
    }),
  },
  {
    title: 'SolMessageCriterion',
    description: 'The criterion for the message of a Solana transaction.',
  },
)

export const SignSolMessageCriteriaSchema = t.Array(SolMessageCriterionSchema, {
  example: [{ type: 'solMessage', match: '^hello ([a-z]+)$' }],
  description: 'A schema for specifying criteria for the SignSolMessage operation.',
})

export const SignSolMessageRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signSolMessage', {
      example: 'signSolMessage',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignSolMessageCriteriaSchema,
  },
  { title: 'SignSolMessageRule' },
)

export const SignEvmHashRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description:
        'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
      default: undefined,
    }),
    operation: t.Literal('signEvmHash', {
      example: 'signEvmHash',
      description: 'The operation to which the rule applies.',
    }),
  },
  { title: 'SignEvmHashRule' },
)

export const PrepareUserOperationCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
      { type: 'ethValue', ethValue: '1000000', operator: '>=' },
      {
        type: 'evmAddress',
        addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        operator: 'in',
      },
    ],
    description: 'A schema for specifying criteria for the PrepareUserOperation operation.',
  },
)

export const PrepareUserOperationRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('prepareUserOperation', {
      example: 'prepareUserOperation',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: PrepareUserOperationCriteriaSchema,
  },
  { title: 'PrepareUserOperationRule' },
)

export const SendUserOperationCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
      { type: 'ethValue', ethValue: '1000000', operator: '>=' },
      {
        type: 'evmAddress',
        addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        operator: 'in',
      },
    ],
    description: 'A schema for specifying criteria for the SendUserOperation operation.',
  },
)

export const SendUserOperationRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendUserOperation', {
      example: 'sendUserOperation',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendUserOperationCriteriaSchema,
  },
  { title: 'SendUserOperationRule' },
)

export const SignEndUserEvmTransactionCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the signEndUserEvmTransaction operation.',
  },
)

export const SignEndUserEvmTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEndUserEvmTransaction', {
      example: 'signEndUserEvmTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEndUserEvmTransactionCriteriaSchema,
  },
  { title: 'SignEndUserEvmTransactionRule' },
)

export const SendEndUserEvmTransactionCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the sendEndUserEvmTransaction operation.',
  },
)

export const SendEndUserEvmTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendEndUserEvmTransaction', {
      example: 'sendEndUserEvmTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendEndUserEvmTransactionCriteriaSchema,
  },
  { title: 'SendEndUserEvmTransactionRule' },
)

export const SignEndUserEvmMessageCriteriaSchema = t.Array(EvmMessageCriterionSchema, {
  example: [{ type: 'evmMessage', match: '^hello ([a-z]+)$' }],
  description: 'A schema for specifying criteria for the signEndUserEvmMessage operation.',
})

export const SignEndUserEvmMessageRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEndUserEvmMessage', {
      example: 'signEndUserEvmMessage',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEndUserEvmMessageCriteriaSchema,
  },
  { title: 'SignEndUserEvmMessageRule' },
)

export const SignEndUserEvmTypedDataCriteriaSchema = t.Array(
  t.Union([SignEvmTypedDataFieldCriterionSchema, SignEvmTypedDataVerifyingContractCriterionSchema]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the signEndUserEvmTypedData operation.',
  },
)

export const SignEndUserEvmTypedDataRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEndUserEvmTypedData', {
      example: 'signEndUserEvmTypedData',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEndUserEvmTypedDataCriteriaSchema,
  },
  { title: 'SignEndUserEvmTypedDataRule' },
)

export const SignEndUserEvmHashRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description:
        'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
      default: undefined,
    }),
    operation: t.Literal('signEndUserEvmHash', {
      example: 'signEndUserEvmHash',
      description: 'The operation to which the rule applies.',
    }),
  },
  { title: 'SignEndUserEvmHashRule' },
)

export const SignEndUserSolTransactionCriteriaSchema = t.Array(
  t.Union([
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    ProgramIdCriterionSchema,
  ]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the signEndUserSolTransaction operation.',
  },
)

export const SignEndUserSolTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEndUserSolTransaction', {
      example: 'signEndUserSolTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEndUserSolTransactionCriteriaSchema,
  },
  { title: 'SignEndUserSolTransactionRule' },
)

export const SendEndUserSolTransactionCriteriaSchema = t.Array(
  t.Union([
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
    example: [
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
    description: 'A schema for specifying criteria for the sendEndUserSolTransaction operation.',
  },
)

export const SendEndUserSolTransactionRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendEndUserSolTransaction', {
      example: 'sendEndUserSolTransaction',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendEndUserSolTransactionCriteriaSchema,
  },
  { title: 'SendEndUserSolTransactionRule' },
)

export const SignEndUserSolMessageCriteriaSchema = t.Array(SolMessageCriterionSchema, {
  example: [{ type: 'solMessage', match: '^hello ([a-z]+)$' }],
  description: 'A schema for specifying criteria for the signEndUserSolMessage operation.',
})

export const SignEndUserSolMessageRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('signEndUserSolMessage', {
      example: 'signEndUserSolMessage',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SignEndUserSolMessageCriteriaSchema,
  },
  { title: 'SignEndUserSolMessageRule' },
)

export const SendEndUserEvmAssetCriteriaSchema = t.Array(
  t.Union([EvmNetworkCriterionSchema, EvmDataCriterionSchema, NetUSDChangeCriterionSchema]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the sendEndUserEvmAsset operation.',
  },
)

export const SendEndUserEvmAssetRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendEndUserEvmAsset', {
      example: 'sendEndUserEvmAsset',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendEndUserEvmAssetCriteriaSchema,
  },
  { title: 'SendEndUserEvmAssetRule' },
)

export const SendEndUserSolAssetCriteriaSchema = t.Array(
  t.Union([
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    SolDataCriterionSchema,
    SolNetworkCriterionSchema,
  ]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the sendEndUserSolAsset operation.',
  },
)

export const SendEndUserSolAssetRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendEndUserSolAsset', {
      example: 'sendEndUserSolAsset',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendEndUserSolAssetCriteriaSchema,
  },
  { title: 'SendEndUserSolAssetRule' },
)

export const SendEndUserOperationCriteriaSchema = t.Array(
  t.Union([
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    NetUSDChangeCriterionSchema,
  ]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the sendEndUserOperation operation.',
  },
)

export const SendEndUserOperationRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('sendEndUserOperation', {
      example: 'sendEndUserOperation',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: SendEndUserOperationCriteriaSchema,
  },
  { title: 'SendEndUserOperationRule' },
)

export const CreateEndUserEvmSwapCriteriaSchema = t.Array(
  t.Union([EvmNetworkCriterionSchema, EvmDataCriterionSchema, NetUSDChangeCriterionSchema]),
  {
    example: [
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
    description: 'A schema for specifying criteria for the createEndUserEvmSwap operation.',
  },
)

export const CreateEndUserEvmSwapRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule will cause the request to be rejected or accepted.',
      default: undefined,
    }),
    operation: t.Literal('createEndUserEvmSwap', {
      example: 'createEndUserEvmSwap',
      description:
        'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
    }),
    criteria: CreateEndUserEvmSwapCriteriaSchema,
  },
  { title: 'CreateEndUserEvmSwapRule' },
)

export const TransferAmountCriterionSchema = t.Object(
  {
    type: t.Literal('transferAmount', {
      example: 'transferAmount',
      description: 'The type of criterion to use. This should be `transferAmount`.',
    }),
    currency: t.UnionEnum(['usd', 'eur'], {
      example: 'usd',
      description:
        'The currency of the comparison. `usd` covers `usd`, `usdc`, and custom stablecoins backed by USD. `eur` covers `eur`, `eurc`, and custom stablecoins backed by EUR.',
      default: undefined,
    }),
    amount: NonNegativeDecimalSchema,
    operator: t.UnionEnum(['>', '>=', '<', '<=', '=='], {
      example: '<=',
      description:
        'The operator to use for the comparison. The larger eligible leg of the transfer will be on the left-hand side of the operator, and the `amount` field will be on the right-hand side.',
      default: undefined,
    }),
  },
  {
    title: 'TransferAmountCriterion',
    description:
      "A schema for specifying a criterion for the amount of a custodial transfer in a given currency. The criterion compares the larger of the transfer's quoted legs whose asset belongs to the specified currency, so fees and spread cannot shrink the compared amount. `usd` covers `usd` and `usdc`. `eur` covers `eur` and `eurc`. A custom stablecoin needs no criterion of its own. Its amount counts toward the currency that backs it, so a criterion with `currency: usd` also applies to a custom stablecoin backed by USD. Each covered asset counts 1:1 toward its currency. Legs in other currencies are never converted at an exchange rate. A transfer with no leg in the specified currency does not match.",
  },
)

export const TransferCriteriaSchema = t.Array(
  t.Union([
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    SolAddressCriterionSchema,
    SolNetworkCriterionSchema,
    TransferAmountCriterionSchema,
  ]),
  {
    example: [
      {
        type: 'evmAddress',
        addresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        operator: 'in',
      },
      { type: 'transferAmount', currency: 'usd', amount: '10000.00', operator: '<=' },
    ],
    description:
      'A set of criteria that must all match for the transfer rule to apply. The `evmAddress`, `evmNetwork`, `solAddress`, and `solNetwork` criteria apply only to onchain transfer targets. The `transferAmount` criterion applies to every transfer target.',
  },
)

export const TransferRuleSchema = t.Object(
  {
    action: t.UnionEnum(['reject', 'accept'], {
      example: 'accept',
      description: 'Whether matching the rule rejects or accepts the transfer.',
      default: undefined,
    }),
    operation: t.Literal('transfer', {
      example: 'transfer',
      description:
        'The custodial operation to which the rule applies. Transfer rules are accepted only in policies for custodial wallets.',
    }),
    criteria: TransferCriteriaSchema,
  },
  { title: 'TransferRule' },
)

export const RuleSchema = t.Union(
  [
    SignEvmTransactionRuleSchema,
    SendEvmTransactionRuleSchema,
    SignEvmMessageRuleSchema,
    SignEvmTypedDataRuleSchema,
    SignSolTransactionRuleSchema,
    SendSolTransactionRuleSchema,
    SignSolMessageRuleSchema,
    SignEvmHashRuleSchema,
    PrepareUserOperationRuleSchema,
    SendUserOperationRuleSchema,
    SignEndUserEvmTransactionRuleSchema,
    SendEndUserEvmTransactionRuleSchema,
    SignEndUserEvmMessageRuleSchema,
    SignEndUserEvmTypedDataRuleSchema,
    SignEndUserEvmHashRuleSchema,
    SignEndUserSolTransactionRuleSchema,
    SendEndUserSolTransactionRuleSchema,
    SignEndUserSolMessageRuleSchema,
    SendEndUserEvmAssetRuleSchema,
    SendEndUserSolAssetRuleSchema,
    SendEndUserOperationRuleSchema,
    CreateEndUserEvmSwapRuleSchema,
    TransferRuleSchema,
  ],
  {
    example: {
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
    description: 'A rule that limits the behavior of an account.',
  },
)

export const PolicyRulesSchema = t.Array(RuleSchema, {
  example: [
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
  description:
    'A list of rules that comprise the policy. Each policy is limited to 100 rules and a total serialized size of 8 MiB.',
})

export const PolicySchema = t.Object({
  id: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'The unique identifier for the policy.',
  }),
  description: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9 ,.]{1,50}$',
      example: 'Default policy',
      description:
        'An optional human-readable description of the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
    }),
  ),
  scope: t.UnionEnum(['project', 'account'], {
    example: 'project',
    description: 'The scope of the policy. Only one project-level policy can exist at any time.',
    default: undefined,
  }),
  status: t.Optional(
    t.UnionEnum(['active', 'paused'], {
      example: 'active',
      description: 'The current evaluation status of the policy.',
      default: undefined,
    }),
  ),
  pausedAt: t.Optional(
    t.Date({
      example: '2026-09-29T12:00:00Z',
      description: 'When the policy was paused. Present only when status is paused.',
    }),
  ),
  resumeAt: t.Optional(
    t.Date({
      example: '2026-09-30T12:00:00Z',
      description: 'When a paused policy resumes automatically. Absent for an indefinite pause.',
    }),
  ),
  rules: PolicyRulesSchema,
  createdAt: t.String({
    example: '2025-03-25T12:00:00Z',
    description: 'The ISO 8601 timestamp at which the Policy was created.',
  }),
  updatedAt: t.String({
    example: '2025-03-26T12:00:00Z',
    description: 'The ISO 8601 timestamp at which the Policy was last updated.',
  }),
})

export const SignEvmTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEvmTransaction', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    transaction: t.String({
      example:
        '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEvmTransaction',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      transaction:
        '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
    },
    title: 'SignEvmTransactionSimulationInput',
  },
)

export const SendEvmTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendEvmTransaction', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    transaction: t.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
    network: t.UnionEnum(
      [
        'base',
        'base-sepolia',
        'ethereum',
        'ethereum-sepolia',
        'avalanche',
        'polygon',
        'optimism',
        'arbitrum',
        'arbitrum-sepolia',
        'world',
        'world-sepolia',
      ],
      {
        example: 'base-sepolia',
        description: 'The network to send the transaction to.',
        default: undefined,
      },
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendEvmTransaction',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      network: 'base',
      transaction:
        '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
    },
    title: 'SendEvmTransactionSimulationInput',
  },
)

export const SignEvmHashSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEvmHash', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    hash: t.String({ description: 'The arbitrary 32 byte hash to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEvmHash',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    },
    title: 'SignEvmHashSimulationInput',
  },
)

export const SignEvmMessageSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEvmMessage', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    message: t.String({ description: 'The message to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEvmMessage',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      message: 'Hello, world!',
    },
    title: 'SignEvmMessageSimulationInput',
  },
)

export const SignEvmTypedDataSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEvmTypedData', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account.',
    }),
    domain: EIP712DomainSchema,
    types: EIP712TypesSchema,
    primaryType: t.String({
      description:
        'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
    }),
    message: t.Object(
      {},
      {
        description:
          'The message to evaluate. The structure of this message must match the `primaryType` struct in the `types` object.',
      },
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'SignEvmTypedDataSimulationInput',
  },
)

export const PrepareUserOperationSimulationInputSchema = t.Object(
  {
    operation: t.Literal('prepareUserOperation', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The Smart Account address.',
    }),
    network: EvmUserOperationNetworkSchema,
    calls: t.Array(EvmCallSchema, {
      description: 'The list of calls to make from the Smart Account.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
    dataSuffix: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'prepareUserOperation',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      network: 'base',
      calls: [],
    },
    title: 'PrepareUserOperationSimulationInput',
  },
)

export const SendUserOperationSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendUserOperation', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The Smart Account address.',
    }),
    userOpHash: t.String({
      pattern: '^0x[0-9a-fA-F]{64}$',
      description: 'The hash of the prepared user operation.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendUserOperation',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      userOpHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    },
    title: 'SendUserOperationSimulationInput',
  },
)

export const SignSolTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signSolTransaction', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account.',
    }),
    network: t.Optional(
      t.UnionEnum(['solana', 'solana-devnet'], {
        example: 'solana-devnet',
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        default: undefined,
      }),
    ),
    transaction: t.String({ description: 'The base64 encoded transaction to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signSolTransaction',
      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      transaction:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
    },
    title: 'SignSolTransactionSimulationInput',
  },
)

export const SendSolTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendSolTransaction', { description: 'Rule operation to simulate.' }),
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana-devnet',
      description: 'The Solana network to send the transaction to.',
      default: undefined,
    }),
    transaction: t.String({
      description:
        'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
    }),
    useCdpSponsor: t.Optional(
      t.Boolean({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendSolTransaction',
      network: 'solana-devnet',
      transaction:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
    },
    title: 'SendSolTransactionSimulationInput',
  },
)

export const SignSolMessageSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signSolMessage', { description: 'Rule operation to simulate.' }),
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account.',
    }),
    message: t.String({ description: 'The arbitrary message to evaluate.' }),
    encoding: t.Optional(
      t.UnionEnum(['utf8', 'base64'], {
        example: 'utf8',
        description:
          'The encoding of the message. Use `utf8` to evaluate the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before evaluating. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signSolMessage',
      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      message: 'Hello, world!',
    },
    title: 'SignSolMessageSimulationInput',
  },
)

export const SignEndUserEvmHashSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEndUserEvmHash', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    hash: t.String({ description: 'The arbitrary 32 byte hash to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEndUserEvmHash',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    },
    title: 'SignEndUserEvmHashSimulationInput',
  },
)

export const SignEndUserEvmTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEndUserEvmTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    transaction: t.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEndUserEvmTransaction',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      transaction:
        '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
    },
    title: 'SignEndUserEvmTransactionSimulationInput',
  },
)

export const SendEndUserEvmTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendEndUserEvmTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    network: t.UnionEnum(
      [
        'base',
        'base-sepolia',
        'ethereum',
        'ethereum-sepolia',
        'avalanche',
        'polygon',
        'optimism',
        'arbitrum',
        'arbitrum-sepolia',
        'world',
        'world-sepolia',
      ],
      {
        example: 'base-sepolia',
        description: 'The network to send the transaction to.',
        default: undefined,
      },
    ),
    transaction: t.String({
      description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendEndUserEvmTransaction',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      network: 'base',
      transaction:
        '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
    },
    title: 'SendEndUserEvmTransactionSimulationInput',
  },
)

export const SignEndUserEvmMessageSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEndUserEvmMessage', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    message: t.String({ description: 'The message to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEndUserEvmMessage',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      message: 'Hello, world!',
    },
    title: 'SignEndUserEvmMessageSimulationInput',
  },
)

export const SignEndUserEvmTypedDataSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEndUserEvmTypedData', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    typedData: EIP712MessageSchema,
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEndUserEvmTypedData',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      typedData: { types: {}, primaryType: 'Mail', domain: {}, message: {} },
    },
    title: 'SignEndUserEvmTypedDataSimulationInput',
  },
)

export const SendEndUserOperationSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendEndUserOperation', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The Smart Account address.',
    }),
    network: EvmUserOperationNetworkSchema,
    calls: t.Array(EvmCallSchema, {
      description: 'The list of calls to make from the Smart Account.',
    }),
    useCdpPaymaster: t.Boolean({
      example: true,
      description: 'Whether to use the CDP Paymaster for the user operation.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
    dataSuffix: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendEndUserOperation',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      network: 'base',
      calls: [],
      useCdpPaymaster: false,
    },
    title: 'SendEndUserOperationSimulationInput',
  },
)

export const SignEndUserSolTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEndUserSolTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    network: t.Optional(
      t.UnionEnum(['solana', 'solana-devnet'], {
        example: 'solana-devnet',
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        default: undefined,
      }),
    ),
    transaction: t.String({ description: 'The base64 encoded transaction to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEndUserSolTransaction',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      transaction:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
    },
    title: 'SignEndUserSolTransactionSimulationInput',
  },
)

export const SendEndUserSolTransactionSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendEndUserSolTransaction', {
      description: 'Rule operation to simulate.',
    }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana-devnet',
      description: 'The Solana network to send the transaction to.',
      default: undefined,
    }),
    transaction: t.String({
      description:
        'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
    }),
    useCdpSponsor: t.Optional(
      t.Boolean({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendEndUserSolTransaction',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      network: 'solana-devnet',
      transaction:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
    },
    title: 'SendEndUserSolTransactionSimulationInput',
  },
)

export const SignEndUserSolMessageSimulationInputSchema = t.Object(
  {
    operation: t.Literal('signEndUserSolMessage', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    message: t.String({ description: 'The base64 encoded arbitrary message to evaluate.' }),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'signEndUserSolMessage',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      message: 'SGVsbG8sIHdvcmxk',
    },
    title: 'SignEndUserSolMessageSimulationInput',
  },
)

export const SendEndUserEvmAssetSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendEndUserEvmAsset', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: BlockchainAddressSchema,
    asset: AssetSchema,
    to: BlockchainAddressSchema,
    amount: t.String({
      minLength: 1,
      maxLength: 32,
      description: 'The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").',
    }),
    network: t.UnionEnum(
      [
        'base',
        'base-sepolia',
        'ethereum',
        'ethereum-sepolia',
        'avalanche',
        'polygon',
        'optimism',
        'arbitrum',
        'arbitrum-sepolia',
        'world',
        'world-sepolia',
      ],
      {
        example: 'base-sepolia',
        description: 'The EVM network to send USDC on.',
        default: undefined,
      },
    ),
    useCdpPaymaster: t.Optional(
      t.Boolean({
        description:
          'Whether to use CDP Paymaster for gas sponsorship on Smart Accounts. Ignored for EOAs; cannot be used with paymasterUrl.',
      }),
    ),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendEndUserEvmAsset',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      asset: 'usdc',
      to: '0x1234567890123456789012345678901234567890',
      amount: '1.50',
      network: 'base',
    },
    title: 'SendEndUserEvmAssetSimulationInput',
  },
)

export const SendEndUserSolAssetSimulationInputSchema = t.Object(
  {
    operation: t.Literal('sendEndUserSolAsset', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    address: BlockchainAddressSchema,
    asset: AssetSchema,
    to: BlockchainAddressSchema,
    amount: t.String({
      minLength: 1,
      maxLength: 32,
      description: 'The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").',
    }),
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana-devnet',
      description: 'The Solana network to send USDC on.',
      default: undefined,
    }),
    createRecipientAta: t.Optional(
      t.Boolean({
        description:
          "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
      }),
    ),
    useCdpSponsor: t.Optional(
      t.Boolean({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'sendEndUserSolAsset',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      asset: 'usdc',
      to: 'ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd',
      amount: '1.50',
      network: 'solana-devnet',
    },
    title: 'SendEndUserSolAssetSimulationInput',
  },
)

export const CreateEndUserEvmSwapSimulationInputSchema = t.Object(
  {
    operation: t.Literal('createEndUserEvmSwap', { description: 'Rule operation to simulate.' }),
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$', description: 'The ID of the end user.' }),
    taker: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description:
        "The end user's EVM address (EOA or smart account) that will send fromToken. Must belong to this end user.",
    }),
    network: EvmSwapsNetworkSchema,
    fromToken: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed contract address of the token to sell.',
    }),
    toToken: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      description: 'The 0x-prefixed contract address of the token to buy.',
    }),
    fromAmount: t.String({
      pattern: '^[1-9]\\d*$',
      description:
        'The amount of `fromToken` to sell, in atomic units. For example, `100000000000000000` when selling WETH equates to 0.1 WETH.',
    }),
    slippageBps: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        description:
          'Maximum slippage in basis points (100 = 1%). Sets the minimum output floor baked into the transaction calldata. If the onchain price moves beyond this tolerance, the transaction reverts. Default is 100 (1%).',
        default: 100,
      }),
    ),
    useCdpPaymaster: t.Optional(
      t.Boolean({ description: 'Whether to use the CDP Paymaster for the user operation.' }),
    ),
    paymasterUrl: t.Optional(UrlSchema),
  },
  {
    additionalProperties: false,
    example: {
      operation: 'createEndUserEvmSwap',
      userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      taker: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
      network: 'base',
      fromToken: '0x4200000000000000000000000000000000000006',
      toToken: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
      fromAmount: '100000000000000000',
    },
    title: 'CreateEndUserEvmSwapSimulationInput',
  },
)

export const SimulatePoliciesRequestSchema = t.Union(
  [
    SignEvmTransactionSimulationInputSchema,
    SendEvmTransactionSimulationInputSchema,
    SignEvmHashSimulationInputSchema,
    SignEvmMessageSimulationInputSchema,
    SignEvmTypedDataSimulationInputSchema,
    PrepareUserOperationSimulationInputSchema,
    SendUserOperationSimulationInputSchema,
    SignSolTransactionSimulationInputSchema,
    SendSolTransactionSimulationInputSchema,
    SignSolMessageSimulationInputSchema,
    SignEndUserEvmHashSimulationInputSchema,
    SignEndUserEvmTransactionSimulationInputSchema,
    SendEndUserEvmTransactionSimulationInputSchema,
    SignEndUserEvmMessageSimulationInputSchema,
    SignEndUserEvmTypedDataSimulationInputSchema,
    SendEndUserOperationSimulationInputSchema,
    SignEndUserSolTransactionSimulationInputSchema,
    SendEndUserSolTransactionSimulationInputSchema,
    SignEndUserSolMessageSimulationInputSchema,
    SendEndUserEvmAssetSimulationInputSchema,
    SendEndUserSolAssetSimulationInputSchema,
    CreateEndUserEvmSwapSimulationInputSchema,
  ],
  {
    description:
      'Inputs for one operation, without signing credentials. `operation` is the policy rule operation name (for example `signSolTransaction`), not the HTTP operation ID (`signSolanaTransaction`).',
  },
)

export const EvaluatedPolicySchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'The ID of the policy.',
    }),
    scope: t.UnionEnum(['project', 'account'], {
      example: 'project',
      description: 'The scope of the policy.',
      default: undefined,
    }),
    updatedAt: t.Date({
      example: '2026-09-01T12:00:00Z',
      description:
        'The version of the policy evaluated. Rule and criterion indices refer to this version.',
    }),
  },
  {
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      scope: 'project',
      updatedAt: '2026-09-01T12:00:00Z',
    },
    description: 'A policy consulted during evaluation, at the version evaluated.',
  },
)

export const EthValueObservationSchema = t.Object(
  {
    type: t.Literal('ethValue', { example: 'ethValue', description: 'The criterion type.' }),
    ethValue: t.String({
      pattern: '^[0-9]+$',
      maxLength: 78,
      example: '500000000000000000',
      description: 'The transaction `value`, in wei. `0` when the transaction transfers no ETH.',
    }),
  },
  {
    additionalProperties: false,
    example: { type: 'ethValue', ethValue: '500000000000000000' },
    title: 'EthValueObservation',
    description: 'The transaction `value` an `ethValue` criterion compared.',
  },
)

export const EvmAddressObservationSchema = t.Object(
  {
    type: t.Literal('evmAddress', { example: 'evmAddress', description: 'The criterion type.' }),
    address: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        example: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        description:
          'The transaction `to` address. Omitted for a contract-creation transaction, which has none.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' },
    title: 'EvmAddressObservation',
    description:
      'The transaction `to` address an `evmAddress` criterion compared. For a token transfer, this is the token contract, not the token recipient; use an `evmData` criterion to constrain the recipient.',
  },
)

export const EvmNetworkObservationSchema = t.Object(
  {
    type: t.Literal('evmNetwork', { example: 'evmNetwork', description: 'The criterion type.' }),
    network: t.Optional(
      t.String({
        example: 'base-sepolia',
        description:
          "The network the operation targets, from the request's `network` or derived from the transaction's chain ID. Omitted when the chain ID is not a supported network.",
      }),
    ),
    chainId: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 84532,
        description:
          "The chain ID from the transaction. Omitted when the network came from the request's `network`.",
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'evmNetwork', network: 'base-sepolia', chainId: 84532 },
    title: 'EvmNetworkObservation',
    description: 'The network an `evmNetwork` criterion compared.',
  },
)

export const ObservedArgumentSchema = t.Object(
  {
    name: t.String({
      maxLength: 256,
      example: 'value',
      description: 'The argument name from the ABI or IDL. Empty when the ABI leaves it unnamed.',
    }),
    type: t.String({
      maxLength: 256,
      example: 'uint256',
      description: 'The argument type from the ABI or IDL.',
    }),
    value: t.String({
      maxLength: 256,
      example: '25000000',
      description:
        'The decoded value as text: integers in decimal base units, EVM addresses 0x-prefixed, Solana public keys in base58, bytes 0x-prefixed hex, booleans `true` or `false`, strings as-is, and arrays, tuples, and structs as compact JSON.',
    }),
    truncated: t.Boolean({
      example: false,
      description: 'Whether `value` was cut to its first 256 characters.',
    }),
  },
  {
    additionalProperties: false,
    example: { name: 'value', type: 'uint256', value: '25000000', truncated: false },
    title: 'ObservedArgument',
    description: 'A decoded function or instruction argument.',
  },
)

export const EvmDataObservationSchema = t.Object(
  {
    type: t.Literal('evmData', { example: 'evmData', description: 'The criterion type.' }),
    selector: t.Optional(
      t.String({
        pattern: '^0x[0-9a-f]{8}$',
        example: '0xa9059cbb',
        description: 'The 4-byte function selector. Omitted when `data` is shorter than 4 bytes.',
      }),
    ),
    function: t.Optional(
      t.String({
        maxLength: 256,
        example: 'transfer',
        description:
          'The name of the ABI function with this selector. Omitted when no function in the `abi` has it.',
      }),
    ),
    arguments: t.Array(ObservedArgumentSchema, {
      maxItems: 32,
      description:
        'The decoded arguments of `function`, in ABI order. Empty when `function` is omitted. Only the first 32 arguments are returned.',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'EvmDataObservation',
    description:
      "The call an `evmData` criterion decoded from the transaction `data` with the criterion's `abi`. Parameters are checked against the first of the criterion's `conditions` whose `function` equals `function`.",
  },
)

export const ObservedMessageTextSchema = t.String({
  maxLength: 2048,
  example: 'Hello, world',
  description:
    'The message exactly as matched, including line breaks. When `encoding` is `hex`, the message bytes are not valid UTF-8 and are shown as a 0x-prefixed hex string instead.',
})

export const ObservedMessageEncodingSchema = t.UnionEnum(['utf8', 'hex'], {
  example: 'utf8',
  description:
    'How `message` represents the matched bytes: `utf8` for the text itself, or `hex` for a 0x-prefixed hex string when the bytes are not valid UTF-8.',
  default: undefined,
})

export const EvmMessageObservationSchema = t.Object(
  {
    type: t.Literal('evmMessage', { example: 'evmMessage', description: 'The criterion type.' }),
    message: ObservedMessageTextSchema,
    encoding: ObservedMessageEncodingSchema,
    truncated: t.Boolean({
      example: false,
      description:
        'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      type: 'evmMessage',
      message:
        'example.com wants you to sign in with your Ethereum account:\n0x742d35Cc6634C0532925a3b844Bc454e4438f44e\n\nSign in to Example.',
      encoding: 'utf8',
      truncated: false,
    },
    title: 'EvmMessageObservation',
    description: 'The message an `evmMessage` criterion matched its `match` expression against.',
  },
)

export const ObservedTypedDataFieldSchema = t.Object(
  {
    conditionIndex: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: "Zero-based index into the criterion's `conditions`.",
    }),
    value: t.Optional(
      t.String({
        maxLength: 256,
        example: '40',
        description:
          "The value at the condition's `path`, as text in the same format as `ObservedArgument.value`. Omitted when the message has no value at that path.",
      }),
    ),
    truncated: t.Boolean({
      example: false,
      description: 'Whether `value` was cut to its first 256 characters.',
    }),
  },
  {
    additionalProperties: false,
    example: { conditionIndex: 1, value: '40', truncated: false },
    title: 'ObservedTypedDataField',
    description: 'The value an `evmTypedDataField` condition read from the typed data message.',
  },
)

export const EvmTypedDataFieldObservationSchema = t.Object(
  {
    type: t.Literal('evmTypedDataField', {
      example: 'evmTypedDataField',
      description: 'The criterion type.',
    }),
    typesMatched: t.Boolean({
      example: true,
      description:
        "Whether the message's types matched the criterion's `types`. When `false`, no condition was checked and `fields` is empty.",
    }),
    fields: t.Array(ObservedTypedDataFieldSchema, {
      maxItems: 64,
      description:
        'The fields that decided the criterion. When the criterion is unmet, this is the field of the first failing condition only. When it is met, this is the field of every condition, in `conditions` order.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      type: 'evmTypedDataField',
      typesMatched: true,
      fields: [{ conditionIndex: 1, value: '40', truncated: false }],
    },
    title: 'EvmTypedDataFieldObservation',
    description:
      "The typed data fields an `evmTypedDataField` criterion compared. The message's types must match the criterion's `types` before any condition is checked.",
  },
)

export const EvmTypedDataVerifyingContractObservationSchema = t.Object(
  {
    type: t.Literal('evmTypedDataVerifyingContract', {
      example: 'evmTypedDataVerifyingContract',
      description: 'The criterion type.',
    }),
    address: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]{40}$',
        example: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
        description: "The domain's `verifyingContract`. Omitted when the domain has none.",
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      type: 'evmTypedDataVerifyingContract',
      address: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
    },
    title: 'EvmTypedDataVerifyingContractObservation',
    description:
      'The domain `verifyingContract` an `evmTypedDataVerifyingContract` criterion compared.',
  },
)

export const NetUSDChangeObservationSchema = t.Object(
  {
    type: t.Literal('netUSDChange', {
      example: 'netUSDChange',
      description: 'The criterion type.',
    }),
    skipped: t.Boolean({
      example: false,
      description:
        'Whether simulation was skipped because the operation targets a testnet. A skipped criterion is treated as met, as in the real operation, and `changeCents` is omitted.',
    }),
    changeCents: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12550,
        description:
          "The net USD change, in cents, of the transaction's asset transfers and exposure, as simulated at evaluation time. Present exactly when `skipped` is `false`.",
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'netUSDChange', skipped: false, changeCents: 12550 },
    title: 'NetUSDChangeObservation',
    description: 'The simulated net USD change a `netUSDChange` criterion compared.',
  },
)

export const SolAddressObservationSchema = t.Object(
  {
    type: t.Literal('solAddress', { example: 'solAddress', description: 'The criterion type.' }),
    addresses: t.Array(
      t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$', description: 'A transfer recipient.' }),
      {
        maxItems: 128,
        example: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'],
        description:
          'The recipient of each System Program transfer, in instruction order. Empty when the transaction has none.',
      },
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'solAddress', addresses: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'] },
    title: 'SolAddressObservation',
    description: 'The native SOL transfer recipients a `solAddress` criterion compared.',
  },
)

export const SolValueObservationSchema = t.Object(
  {
    type: t.Literal('solValue', { example: 'solValue', description: 'The criterion type.' }),
    solValues: t.Array(
      t.String({
        pattern: '^[0-9]+$',
        maxLength: 20,
        description: 'A transfer amount in lamports.',
      }),
      {
        maxItems: 128,
        example: ['1500000000'],
        description:
          'The amount of each System Program transfer, in lamports, in instruction order. Empty when the transaction has none.',
      },
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'solValue', solValues: ['1500000000'] },
    title: 'SolValueObservation',
    description: 'The native SOL transfer amounts a `solValue` criterion compared.',
  },
)

export const SplAddressObservationSchema = t.Object(
  {
    type: t.Literal('splAddress', { example: 'splAddress', description: 'The criterion type.' }),
    addresses: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description: 'A token transfer recipient.',
      }),
      {
        maxItems: 128,
        example: ['9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM'],
        description:
          'The recipient of each SPL token transfer, in instruction order. Empty when the transaction has none.',
      },
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'splAddress', addresses: ['9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM'] },
    title: 'SplAddressObservation',
    description:
      "The SPL token transfer recipients an `splAddress` criterion compared. For a raw transaction these are the recipients' token accounts (usually associated token accounts), not their wallet addresses. For `sendEndUserSolAsset` they are wallet addresses.",
  },
)

export const SplValueObservationSchema = t.Object(
  {
    type: t.Literal('splValue', { example: 'splValue', description: 'The criterion type.' }),
    splValues: t.Array(
      t.String({
        pattern: '^[0-9]+$',
        maxLength: 20,
        description: 'A transfer amount in atomic units.',
      }),
      {
        maxItems: 128,
        example: ['1500000'],
        description:
          "The amount of each `TransferChecked` instruction, in the token's atomic units (not scaled by decimals), in instruction order. Empty when the transaction has none.",
      },
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'splValue', splValues: ['1500000'] },
    title: 'SplValueObservation',
    description: 'The SPL token transfer amounts an `splValue` criterion compared.',
  },
)

export const MintAddressObservationSchema = t.Object(
  {
    type: t.Literal('mintAddress', { example: 'mintAddress', description: 'The criterion type.' }),
    addresses: t.Array(
      t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$', description: 'A token mint.' }),
      {
        maxItems: 128,
        example: ['EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'],
        description:
          'The mint of each SPL token transfer, in instruction order. Empty when the transaction has none.',
      },
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'mintAddress', addresses: ['EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'] },
    title: 'MintAddressObservation',
    description: 'The token mints of the SPL token transfers a `mintAddress` criterion compared.',
  },
)

export const ObservedInstructionSchema = t.Object(
  {
    index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: 'Zero-based index of the instruction in the transaction.',
    }),
    programId: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
      description: 'The program the instruction invokes.',
    }),
    instruction: t.Optional(
      t.String({
        maxLength: 256,
        example: 'transfer_checked',
        description:
          'The instruction name from the IDL. Omitted when no IDL in the criterion decodes the instruction.',
      }),
    ),
    arguments: t.Array(ObservedArgumentSchema, {
      maxItems: 32,
      description:
        'The decoded arguments, in IDL order. Empty when `instruction` is omitted. Only the first 32 arguments are returned.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      index: 1,
      programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
      instruction: 'transfer_checked',
      arguments: [{ name: 'amount', type: 'u64', value: '2000000', truncated: false }],
    },
    title: 'ObservedInstruction',
    description: 'A Solana instruction as decoded by a `solData` criterion.',
  },
)

export const SolDataObservationSchema = t.Object(
  {
    type: t.Literal('solData', { example: 'solData', description: 'The criterion type.' }),
    instructions: t.Array(ObservedInstructionSchema, {
      maxItems: 64,
      description:
        'The instructions that decided the criterion. When the criterion is unmet, this is the first instruction that matched no condition, only. When it is met, this is every instruction, in transaction order.',
    }),
    truncated: t.Boolean({
      example: false,
      description: 'Whether `instructions` was cut to its first 64 entries.',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'SolDataObservation',
    description:
      "The instructions a `solData` criterion decoded with the criterion's `idls`. The criterion is met when every instruction matches at least one of its `conditions`.",
  },
)

export const SolMessageObservationSchema = t.Object(
  {
    type: t.Literal('solMessage', { example: 'solMessage', description: 'The criterion type.' }),
    message: ObservedMessageTextSchema,
    encoding: ObservedMessageEncodingSchema,
    truncated: t.Boolean({
      example: false,
      description:
        'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
    }),
  },
  {
    additionalProperties: false,
    example: { type: 'solMessage', message: 'Hello, world', encoding: 'utf8', truncated: false },
    title: 'SolMessageObservation',
    description:
      "The message a `solMessage` criterion matched its `match` expression against, after decoding the request's base64 `message` when its `encoding` is `base64`.",
  },
)

export const ProgramIdObservationSchema = t.Object(
  {
    type: t.Literal('programId', { example: 'programId', description: 'The criterion type.' }),
    programIds: t.Array(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        description: 'An instruction program ID.',
      }),
      {
        maxItems: 128,
        example: [
          '11111111111111111111111111111111',
          'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
        ],
        description: 'The program ID of each instruction, in instruction order.',
      },
    ),
  },
  {
    additionalProperties: false,
    example: {
      type: 'programId',
      programIds: [
        '11111111111111111111111111111111',
        'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
      ],
    },
    title: 'ProgramIdObservation',
    description: 'The instruction program IDs a `programId` criterion compared.',
  },
)

export const SolNetworkObservationSchema = t.Object(
  {
    type: t.Literal('solNetwork', { example: 'solNetwork', description: 'The criterion type.' }),
    network: t.Optional(
      t.String({
        example: 'solana-devnet',
        description:
          "The request's `network`. Omitted when the request has none, which no `networks` value matches.",
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { type: 'solNetwork', network: 'solana-devnet' },
    title: 'SolNetworkObservation',
    description: 'The network a `solNetwork` criterion compared.',
  },
)

export const RateLimitCountUsageSchema = t.Object(
  {
    type: t.Literal('count', { example: 'count', description: 'The usage type.' }),
    windowCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 10,
      description: 'Operations counted in the current `window`.',
    }),
    pendingCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description:
        'Operations added by earlier units of this simulation request. They are not persisted. Always `0` when `evaluatedUnit` is absent.',
    }),
  },
  {
    additionalProperties: false,
    example: { type: 'count', windowCount: 10, pendingCount: 0 },
    title: 'RateLimitCountUsage',
    description:
      'Operation counts for a `maxCount` criterion. The criterion is met when `windowCount + pendingCount + 1 <= maxCount` and unmet when the sum exceeds `maxCount`, where `1` is this operation.',
  },
)

export const RateLimitValueUsageSchema = t.Object(
  {
    type: t.Literal('value', { example: 'value', description: 'The usage type.' }),
    windowCents: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 95000,
      description: 'USD value, in cents, counted in the current `window`.',
    }),
    pendingCents: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description:
        'USD value, in cents, added by earlier units of this simulation request. It is not persisted. Always `0` when `evaluatedUnit` is absent.',
    }),
    operationCents: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 12550,
      description: 'The absolute USD value, in cents, of this operation.',
    }),
  },
  {
    additionalProperties: false,
    example: { type: 'value', windowCents: 95000, pendingCents: 0, operationCents: 12550 },
    title: 'RateLimitValueUsage',
    description:
      'USD totals, in cents, for a `maxValueCents` criterion. The criterion is met when `windowCents + pendingCents + operationCents <= maxValueCents` and unmet when the sum exceeds `maxValueCents`.',
  },
)

export const RateLimitUsageSchema = t.Union(
  [RateLimitCountUsageSchema, RateLimitValueUsageSchema],
  {
    example: { type: 'count', windowCount: 10, pendingCount: 0 },
    description:
      'The usage totals the criterion compared, discriminated by `type`: `count` when the criterion sets `maxCount`, `value` when it sets `maxValueCents`.',
  },
)

export const RateLimitingObservationSchema = t.Object(
  {
    type: t.Literal('rateLimiting', {
      example: 'rateLimiting',
      description: 'The criterion type.',
    }),
    scope: t.UnionEnum(['project', 'end_user'], {
      example: 'project',
      description:
        'Whose operations the counter totals. `project` counts operations of every account in the project, not only the account in the request. `end_user` counts operations of the end user in the request.',
      default: undefined,
    }),
    usage: RateLimitUsageSchema,
  },
  {
    additionalProperties: false,
    example: {
      type: 'rateLimiting',
      scope: 'project',
      usage: { type: 'count', windowCount: 10, pendingCount: 0 },
    },
    title: 'RateLimitingObservation',
    description:
      'The rate-limit usage a `rateLimiting` criterion compared, read without being consumed. The criterion is met when the projected usage stays within the limit and unmet when it exceeds the limit. Totals can change before a real call.',
  },
)

export const PolicyCriterionObservationSchema = t.Union(
  [
    EthValueObservationSchema,
    EvmAddressObservationSchema,
    EvmNetworkObservationSchema,
    EvmDataObservationSchema,
    EvmMessageObservationSchema,
    EvmTypedDataFieldObservationSchema,
    EvmTypedDataVerifyingContractObservationSchema,
    NetUSDChangeObservationSchema,
    SolAddressObservationSchema,
    SolValueObservationSchema,
    SplAddressObservationSchema,
    SplValueObservationSchema,
    MintAddressObservationSchema,
    SolDataObservationSchema,
    SolMessageObservationSchema,
    ProgramIdObservationSchema,
    SolNetworkObservationSchema,
    RateLimitingObservationSchema,
  ],
  {
    example: { type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' },
    description:
      "The value taken from the operation that a criterion was compared against, discriminated by the criterion's `type`. Amounts use the criterion's units: integer strings of base units (wei, lamports, or token atomic units) and USD in integer cents, so a unit mistake in a rule shows as a difference in magnitude. A field is omitted when the operation has no such value; each field says when that happens.\nValues come only from the request, the prepared user operation it names, transaction simulation, and the rate-limit counters the criterion reads. These are never returned: signatures, raw transaction bytes, calldata or instruction data beyond the decoded selector, instruction and arguments, the operations or accounts that make up a rate-limit total, and simulation results other than the net USD change. A string longer than its `maxLength` is cut to its first `maxLength` characters and marked `truncated: true`.",
  },
)

export const MatchedPolicyRuleSchema = t.Object(
  {
    policy: EvaluatedPolicySchema,
    ruleIndex: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: "Zero-based index into the policy's `rules`.",
    }),
    rule: RuleSchema,
    observations: t.Optional(
      t.Array(PolicyCriterionObservationSchema, {
        description:
          'The value each criterion was compared against, index-aligned with `rule.criteria`: `observations[i]` belongs to `rule.criteria[i]` and has the same `type`. Either every criterion has an entry or the field is omitted. Empty when the rule has no criteria.',
      }),
    ),
  },
  {
    example: {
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
    description: 'The rule whose action decided the evaluation.',
  },
)

export const PolicyCriterionSchema = t.Union(
  [
    EthValueCriterionSchema,
    EvmAddressCriterionSchema,
    EvmNetworkCriterionSchema,
    EvmDataCriterionSchema,
    EvmMessageCriterionSchema,
    SignEvmTypedDataFieldCriterionSchema,
    SignEvmTypedDataVerifyingContractCriterionSchema,
    NetUSDChangeCriterionSchema,
    SolAddressCriterionSchema,
    SolValueCriterionSchema,
    SplAddressCriterionSchema,
    SplValueCriterionSchema,
    MintAddressCriterionSchema,
    SolDataCriterionSchema,
    SolMessageCriterionSchema,
    ProgramIdCriterionSchema,
    SolNetworkCriterionSchema,
  ],
  {
    example: {
      type: 'evmAddress',
      addresses: ['0x000000000000000000000000000000000000dEaD'],
      operator: 'in',
    },
    description: 'The unmet criterion, exactly as defined in the rule, discriminated by `type`.',
  },
)

export const UnmatchedPolicyRuleSchema = t.Object(
  {
    policy: EvaluatedPolicySchema,
    ruleIndex: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: "Zero-based index into the policy's `rules`.",
    }),
    criterionIndex: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: "Zero-based index into the rule's `criteria` of the first unmet criterion.",
    }),
    criterion: PolicyCriterionSchema,
    observed: t.Optional(PolicyCriterionObservationSchema),
  },
  {
    example: {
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
    description:
      'A rule that targeted the operation but did not match. Criteria are evaluated in order and evaluation stops at the first unmet one, so later criteria were not evaluated. `observed` is present when the service captured the value `criterion` was compared against.',
  },
)

export const EvaluatedUnitSchema = t.Object(
  {
    index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2,
      description:
        "Zero-based index of the unit. For user operations, this is the index into the operation's `calls`.",
    }),
    count: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      example: 3,
      description: 'The number of units the operation was split into.',
    }),
    address: t.Optional(
      t.String({
        pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
        example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        description: 'The Solana signing account of the unit. Omitted for user operations.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { index: 2, count: 3 },
    title: 'EvaluatedUnit',
    description:
      'The unit this result describes. Present only when the operation was evaluated as more than one unit: one unit per call for user operations, and one unit per signing account for Solana transactions. Each unit is evaluated against the policies separately, and `matchedRule`, `unmatchedRules`, `evaluatedPolicies`, and every observed value describe this unit only. When `action` is `reject`, this is the first unit that was rejected. When `action` is `accept`, every unit was accepted and this is the last one.',
  },
)

export const PolicySimulationResultSchema = t.Object(
  {
    action: t.UnionEnum(['accept', 'reject'], {
      example: 'reject',
      description: 'Whether the real operation would be accepted or rejected.',
      default: undefined,
    }),
    reason: t.UnionEnum(
      ['rule_accepted', 'rule_rejected', 'no_rule_matched', 'no_rule_for_operation'],
      {
        example: 'no_rule_matched',
        description:
          'Why the operation got its `action`. Each value implies exactly one `action`.\nWithin a policy, a matching `reject` rule overrides any matching `accept` rule, regardless of rule order.\nWith `accept`: `rule_accepted` means `matchedRule` matched all of its criteria, its action is `accept`, and no `reject` rule in the same policy matched. `no_rule_for_operation` means no rule targeted the operation, so it was accepted by default.\nWith `reject`: `rule_rejected` means `matchedRule` matched all of its criteria and its action is `reject`, so the rejection is caused by the entire rule. `no_rule_matched` means at least one rule targeted the operation but none matched, so it was rejected by default; `unmatchedRules` shows the criterion that disqualified each one.',
        default: undefined,
      },
    ),
    matchedRule: t.Optional(MatchedPolicyRuleSchema),
    unmatchedRules: t.Array(UnmatchedPolicyRuleSchema, {
      description:
        'Rules targeting the operation that were evaluated and did not match. Within a policy, `reject` rules are evaluated before `accept` rules, and evaluation stops at `matchedRule`. Rules that were not evaluated are omitted. When there is no `matchedRule`, every rule that targeted the operation appears here. Among matching rules with the same action, the first in policy order is `matchedRule`.',
    }),
    evaluatedPolicies: t.Array(EvaluatedPolicySchema, {
      description:
        'Policies iterated, in order: the project policy, then the account policy. Evaluation stops at the policy containing `matchedRule`. End-user operations consult only the project policy.',
    }),
    evaluatedUnit: t.Optional(EvaluatedUnitSchema),
  },
  {
    example: {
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
    description:
      'The action the real operation would take and why. `matchedRule` is present exactly when `reason` is `rule_accepted` or `rule_rejected`.',
  },
)

export const PausePolicyRequestSchema = t.Object({
  resumeAt: t.Optional(
    t.Date({
      example: '2026-09-30T12:00:00Z',
      description:
        'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
    }),
  ),
})

export const SolanaAccountSchema = t.Object({
  address: t.String({
    pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
    example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
    description: 'The base58 encoded Solana address.',
  }),
  name: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
      example: 'my-account',
      description:
        "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Solana accounts in the developer's CDP Project.",
    }),
  ),
  policies: t.Optional(
    t.Array(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
      {
        example: ['123e4567-e89b-12d3-a456-426614174000'],
        description:
          'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
      },
    ),
  ),
  createdAt: t.Optional(
    t.Date({
      example: '2025-03-25T12:00:00Z',
      description: 'The ISO 8601 UTC timestamp at which the account was created.',
    }),
  ),
  updatedAt: t.Optional(
    t.Date({
      example: '2025-03-26T12:00:00Z',
      description: 'The ISO 8601 UTC timestamp at which the account was last updated.',
    }),
  ),
})

export const ListSolanaTokenBalancesNetworkSchema = t.UnionEnum(['solana', 'solana-devnet'], {
  example: 'solana',
  description: 'The name of the supported Solana networks in human-readable format.',
  default: undefined,
})

export const SolanaTokenAmountSchema = t.Object(
  {
    amount: t.String({
      pattern: '^[0-9]+$',
      example: '1250000000',
      description:
        "The amount is denominated in the smallest indivisible unit of the token. For SOL, the smallest indivisible unit is lamports (10^-9 SOL). For SPL tokens, the smallest unit is defined by the token's decimals configuration.",
    }),
    decimals: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 9,
      description:
        "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- For native SOL, `decimals` is 9 (1 SOL = 10^9 lamports). - For SPL tokens, `decimals` is defined in the token's mint configuration.",
    }),
  },
  {
    example: { amount: '1250000000', decimals: 9 },
    description: 'Amount of a given Solana token.',
  },
)

export const SolanaTokenSchema = t.Object(
  {
    symbol: t.Optional(
      t.String({
        example: 'SOL',
        description:
          'The symbol of this token (ex: SOL, USDC, RAY).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor the native SOL token, this symbol is "SOL". For SPL tokens, this symbol is defined in the token\'s metadata.\nNot all tokens have a symbol. This field will only be populated when the token has metadata available.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Solana',
        description:
          'The name of this token (ex: "Solana", "USD Coin", "Raydium").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor the native SOL token, this name is "Solana". For SPL tokens, this name is defined in the token\'s metadata.\nNot all tokens have a name. This field will only be populated when the token has metadata available.',
      }),
    ),
    mintAddress: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'So11111111111111111111111111111111111111111',
      description:
        'The mint address of the token.\nFor native SOL, the mint address is `So11111111111111111111111111111111111111111`. For SPL tokens, this is the mint address where the token is defined.',
    }),
  },
  {
    example: {
      symbol: 'SOL',
      name: 'Solana',
      mintAddress: 'So11111111111111111111111111111111111111111',
    },
    description:
      'General information about a Solana token. Includes the mint address, and other identifying information.',
  },
)

export const SolanaTokenBalanceSchema = t.Object({
  amount: SolanaTokenAmountSchema,
  token: SolanaTokenSchema,
})

export const OnchainDataQuerySchema = t.Object(
  {
    sql: t.String({
      minLength: 1,
      maxLength: 100000,
      example:
        'SELECT block_number, transaction_hash FROM base.transactions WHERE block_number > 1000000 LIMIT 10',
      description: 'SQL query to execute against the indexed blockchain data.',
    }),
    cache: t.Optional(
      t.Object(
        {
          maxAgeMs: t.Optional(
            t.Integer({
              minimum: 500,
              maximum: 900000,
              example: 1000,
              description:
                'The maximum tolerable staleness of the query result cache in milliseconds. If a previous execution result of an identical query is older than this age, the query will be re-executed. If the data is less than this age, the result will be returned from cache.',
              default: 500,
            }),
          ),
        },
        {
          example: { maxAgeMs: 1000 },
          title: 'Query result cache configuration',
          description:
            'Enables control over how often queries need to be fully re-executed on the backing store.\nThis can be useful in scenarios where API calls might be made frequently, API latency is critical, and some freshness lag (ex: 750ms, 2s, 5s) is tolerable.\nBy default, each query result is returned from cache so long as the result is from an identical query and less than 500ms old. This freshness tolerance can be modified upwards, to a maximum of 900000ms (i.e. 900s, 15m).\n',
        },
      ),
    ),
  },
  { description: 'Request to execute a SQL query against indexed blockchain data.' },
)

export const OnchainDataResultSchema = t.Object(
  {
    result: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            example: {
              event_signature: 'Transfer(address,address,uint256)',
              from: '0x1234567890abcdef',
              to: '0x1234567890abcdef',
              amount: 1000000000000000000,
            },
            description: 'Row data with column names as keys.',
          },
        ),
        {
          example: [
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
          description: 'Query result as an array of objects representing rows.',
        },
      ),
    ),
    schema: t.Optional(
      t.Object(
        {
          columns: t.Optional(
            t.Array(
              t.Object(
                {
                  name: t.Optional(t.String({ description: 'Column name.' })),
                  type: t.Optional(
                    t.UnionEnum(
                      [
                        'String',
                        'UInt8',
                        'UInt16',
                        'UInt32',
                        'UInt64',
                        'UInt128',
                        'UInt256',
                        'Int8',
                        'Int16',
                        'Int32',
                        'Int64',
                        'Int128',
                        'Int256',
                        'Float32',
                        'Float64',
                        'Bool',
                        'Date',
                        'DateTime',
                        'DateTime64',
                        'UUID',
                      ],
                      { description: 'Column data type (ClickHouse types).', default: undefined },
                    ),
                  ),
                },
                {
                  example: {
                    name: 'event_signature',
                    type: 'String',
                    description: 'The signature of the event.',
                  },
                },
              ),
              { description: 'Column definitions.' },
            ),
          ),
        },
        {
          example: {
            columns: [
              { name: 'block_number', type: 'UInt64' },
              { name: 'transaction_hash', type: 'String' },
            ],
          },
          description:
            'Schema information for the query result. This is a derived schema from the query result, so types may not match the underlying table.\n',
        },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {
          cached: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether the result was served from the query result cache.',
            }),
          ),
          executionTimestamp: t.Optional(
            t.Date({
              example: '2025-01-01T00:00:00.000Z',
              description:
                'When the query result was executed against the backing store in RFC 3339 format.',
            }),
          ),
          executionTimeMs: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 145,
              description: 'Query execution time in milliseconds.',
            }),
          ),
          rowCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 2,
              description: 'Number of rows returned.',
            }),
          ),
        },
        {
          example: {
            cached: false,
            executionTimestamp: '2025-01-01T00:00:00.000Z',
            executionTimeMs: 145,
            rowCount: 2,
          },
          description: 'Metadata about query execution.',
        },
      ),
    ),
  },
  { description: 'Result of executing a SQL query.' },
)

export const OnchainDataColumnSchemaSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'event_signature', description: 'Column name.' })),
    type: t.Optional(t.String({ example: 'String', description: 'Column data type.' })),
    nullable: t.Optional(
      t.Boolean({ example: false, description: 'Whether this column can contain NULL values.' }),
    ),
    description: t.Optional(DescriptionSchema),
    indexOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'The order of the column in the index. A lower number means the column is more important for the index and should be first in the query.',
      }),
    ),
  },
  {
    example: {
      name: 'event_signature',
      type: 'String',
      nullable: false,
      description: 'The signature of the decoded event log.',
      indexOrder: 0,
    },
    description: 'Schema definition for a table column.',
  },
)

export const OnchainDataTableSchemaSchema = t.Object(
  {
    database: t.Optional(
      t.String({
        example: 'base',
        description: 'The blockchain network database this table belongs to.',
      }),
    ),
    table: t.Optional(t.String({ example: 'events', description: 'Table name.' })),
    columns: t.Optional(
      t.Array(OnchainDataColumnSchemaSchema, {
        example: [
          {
            name: 'event_signature',
            type: 'String',
            nullable: false,
            description: 'The signature of the decoded event log.',
            indexOrder: 0,
          },
        ],
        description: 'Column definitions for this table.',
      }),
    ),
  },
  {
    example: {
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
    description: 'Schema definition for a data table.',
  },
)

export const OnchainDataSchemaResponseSchema = t.Object(
  {
    tables: t.Optional(
      t.Array(OnchainDataTableSchemaSchema, {
        example: [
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
        description: 'List of available tables.',
      }),
    ),
  },
  { description: 'Schema information for available blockchain data tables.' },
)

export const AccountTokenAddressesResponseSchema = t.Object(
  {
    accountAddress: t.Optional(
      t.String({
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description: 'The account address that was queried.',
      }),
    ),
    tokenAddresses: t.Optional(
      t.Array(
        t.String({ pattern: '^0x[0-9a-fA-F]{40}$', description: 'Token contract address.' }),
        {
          example: [
            '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
            '0x4200000000000000000000000000000000000006',
            '0x0000000000000000000000000000000000000000',
          ],
          description: 'List of token contract addresses that the account has received.',
        },
      ),
    ),
    totalCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 15,
        description: 'Total number of unique token addresses discovered.',
      }),
    ),
  },
  { description: 'Response containing token addresses that an account has received.' },
)

export const OnchainActivityWebhookResponseLabelsSchema = t.Object(
  {
    network: t.UnionEnum(['base-mainnet', 'base-sepolia'], {
      example: 'base-mainnet',
      description: 'Blockchain network being monitored.',
      default: undefined,
    }),
    contract_address: t.String({
      example: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
      description: 'Smart contract address being monitored.',
    }),
    event_name: t.Optional(
      t.String({ example: 'Burn', description: 'Decoded contract event name being matched.' }),
    ),
    event_signature: t.Optional(
      t.String({
        example: 'Transfer(address,address,uint256)',
        description: 'Canonical event signature being matched.',
      }),
    ),
    transaction_from: t.Optional(
      t.String({
        example: '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD',
        description: 'Transaction sender address being matched.',
      }),
    ),
    transaction_to: t.Optional(
      t.String({
        example: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
        description: 'Transaction recipient address being matched.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Effective labels returned for `onchain.activity.detected` subscriptions.',
  },
)

export const WalletActivityDetectedWebhookResponseLabelsSchema = t.Union(
  [t.Unknown(), t.Unknown()],
  { description: 'Effective labels returned for `wallet.activity.detected` subscriptions.' },
)

export const WalletActivityMultiWebhookResponseLabelsSchema = t.Object(
  {
    network: t.UnionEnum(['base-mainnet', 'base-sepolia'], {
      example: 'base-mainnet',
      description: 'Blockchain network being monitored.',
      default: undefined,
    }),
    wallet_addresses: t.String({
      example: '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd',
      description: 'Comma-separated EVM wallet addresses being monitored.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Effective labels returned for `wallet.activity.multi` subscriptions.',
  },
)

export const HealthServiceSchema = t.UnionEnum(['payments_acceptance', 'webhooks'], {
  example: 'payments_acceptance',
  description: 'A CDP service whose health and maintenance status are tracked here.',
  default: undefined,
})

export const HealthWebhookResponseLabelsSchema = t.Object(
  { service: HealthServiceSchema },
  {
    additionalProperties: false,
    description: 'Effective labels returned for `health.*` subscriptions.',
  },
)

export const EntityWebhookResponseLabelsSchema = t.Object(
  {
    entity: t.String({
      example: 'entity_123e4567-e89b-12d3-a456-426614174000',
      description: 'Authenticated entity that owns the subscription.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Server-injected labels returned for entity-scoped subscriptions.',
  },
)

export const UserWebhookResponseLabelsSchema = t.Object(
  {
    user_uuid: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Authenticated user whose events are delivered.',
    }),
    sandbox: t.UnionEnum(['true', 'false'], {
      example: 'false',
      description:
        'Stringified boolean indicating whether the subscription receives sandbox user events.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description:
      'Labels returned for user-scoped subscriptions, including the server-injected user UUID.',
  },
)

export const ProjectWebhookResponseLabelsSchema = t.Object(
  {
    project: t.String({
      example: 'project_123e4567-e89b-12d3-a456-426614174000',
      description: 'Authenticated project that owns the subscription.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Server-injected labels returned for project-scoped subscriptions.',
  },
)

export const WebhookDescriptionSchema = t.String({
  minLength: 0,
  maxLength: 100,
  example: 'Subscription for token transfer events',
  description:
    'A human-readable description of the webhook subscription.\nMust be at most 100 characters.\n',
})

export const EventTypeSchema = t.UnionEnum(
  [
    'onchain.activity.detected',
    'wallet.activity.detected',
    'wallet.activity.multi',
    'wallet.transaction.created',
    'wallet.transaction.signed',
    'wallet.transaction.broadcast',
    'wallet.transaction.replaced',
    'wallet.transaction.pending',
    'wallet.transaction.confirmed',
    'wallet.transaction.failed',
    'wallet.delegation.created',
    'wallet.delegation.revoked',
    'wallet.typed_data.signed',
    'wallet.message.signed',
    'wallet.hash.signed',
    'payments.transfers.quoted',
    'payments.transfers.processing',
    'payments.transfers.completed',
    'payments.transfers.failed',
    'payments.transfers.expired',
    'payments.transfers.travel_rule_incomplete',
    'payments.transfers.travel_rule_completed',
    'payments.deposit_destinations.initiated',
    'payments.deposit_destinations.activated',
    'payments.deposit_destinations.deactivated',
    'onramp.transaction.created',
    'onramp.transaction.updated',
    'onramp.transaction.success',
    'onramp.transaction.failed',
    'offramp.transaction.created',
    'offramp.transaction.updated',
    'offramp.transaction.success',
    'offramp.transaction.failed',
    'acceptance.payment_session.created',
    'acceptance.payment_session.canceled',
    'acceptance.payment_session.authorization_pending',
    'acceptance.payment_session.authorization_succeeded',
    'acceptance.payment_session.authorization_failed',
    'acceptance.payment_session.capture_pending',
    'acceptance.payment_session.capture_succeeded',
    'acceptance.payment_session.capture_failed',
    'acceptance.payment_session.refund_pending',
    'acceptance.payment_session.refund_succeeded',
    'acceptance.payment_session.refund_failed',
    'acceptance.payment_session.void_pending',
    'acceptance.payment_session.void_succeeded',
    'acceptance.payment_session.void_failed',
    'acceptance.mandate.created',
    'acceptance.mandate.canceled',
    'acceptance.mandate.approval_initiated',
    'acceptance.mandate.approval_succeeded',
    'acceptance.mandate.approval_failed',
    'acceptance.mandate.revocation_initiated',
    'acceptance.mandate.revocation_succeeded',
    'acceptance.mandate.revocation_failed',
    'acceptance.disbursement.pending',
    'acceptance.disbursement.succeeded',
    'acceptance.disbursement.failed',
    'acceptance.top_up_link.created',
    'acceptance.top_up_link.funds_added',
    'health.status.updated',
    'health.maintenance.scheduled',
    'health.maintenance.started',
    'health.maintenance.completed',
    'health.maintenance.canceled',
    'customers.capability.changed',
    'customers.customer.deleted',
    'customers.requirement.changed',
  ],
  {
    example: 'onchain.activity.detected',
    description:
      'A webhook event type identifier following dot-separated format:\n`<domain>.<entity>.<verb>` (e.g., "onchain.activity.detected").\n',
    default: undefined,
  },
)

export const WebhookTargetSchema = t.Object(
  {
    url: UrlSchema,
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { Authorization: 'Bearer token123', 'Content-Type': 'application/json' },
        description: 'Additional headers to include in webhook requests.',
      }),
    ),
  },
  {
    example: {
      url: 'https://api.example.com/webhooks',
      headers: { Authorization: 'Bearer token123', 'Content-Type': 'application/json' },
    },
    description:
      'Target configuration for webhook delivery.\nSpecifies the destination URL and any custom headers to include in webhook requests.\n',
  },
)

export const WebhookResponseLabelsSchema = t.Record(t.String(), t.String(), {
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
  description:
    'Effective filters stored on the webhook subscription. The response includes\nclient-supplied labels plus labels defaulted or injected by the server.\n\n* `onchain.activity.detected`, `wallet.activity.detected`, and `wallet.activity.multi`\n  include `network`. It defaults to `base-mainnet` when omitted from the request.\n* `wallet.activity.multi` includes the requested comma-separated `wallet_addresses`.\n* `health.*` includes the requested `service`.\n* Project-scoped events include the authenticated `project`.\n* Entity-scoped events include the authenticated `entity`.\n* User-scoped events include the authenticated `user_uuid` and a `sandbox` value.\n',
})

export const WebhookSubscriptionResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'When the subscription was created.',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-01-16T14:00:00Z',
        description: 'When the subscription was last updated.',
      }),
    ),
    description: t.Optional(WebhookDescriptionSchema),
    eventTypes: t.Array(EventTypeSchema, {
      example: ['onchain.activity.detected'],
      description:
        'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\n',
    }),
    isEnabled: t.Boolean({ example: true, description: 'Whether the subscription is enabled.' }),
    metadata: t.Optional(
      t.Intersect(
        [
          MetadataSchema,
          t.Object({
            secret: t.Optional(
              t.String({
                format: 'uuid',
                example: '123e4567-e89b-12d3-a456-426614174000',
                description:
                  'Use the root-level `secret` field instead. Maintained for backward compatibility only.',
                deprecated: true,
              }),
            ),
          }),
        ],
        {
          example: { secret: '123e4567-e89b-12d3-a456-426614174000' },
          description: 'Additional metadata for the subscription.',
        },
      ),
    ),
    secret: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Secret for webhook signature validation.',
    }),
    subscriptionId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for the subscription.',
    }),
    target: WebhookTargetSchema,
    labels: t.Optional(WebhookResponseLabelsSchema),
  },
  {
    example: {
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
    description: 'Response containing webhook subscription details.',
  },
)

export const WebhookSubscriptionListResponseSchema = t.Intersect([
  t.Object(
    {
      subscriptions: t.Array(WebhookSubscriptionResponseSchema, {
        description: 'The list of webhook subscriptions.',
      }),
    },
    { description: 'Response containing a list of webhook subscriptions.' },
  ),
  ListResponseSchema,
])

export const OnchainActivityWebhookLabelsSchema = t.Object(
  {
    network: t.Optional(
      t.UnionEnum(['base-mainnet', 'base-sepolia'], {
        example: 'base-mainnet',
        description: 'Blockchain network to monitor.',
        default: undefined,
      }),
    ),
    contract_address: t.String({
      example: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
      description: 'Smart contract address to monitor.',
    }),
    event_name: t.Optional(
      t.String({ example: 'Burn', description: 'Decoded contract event name to match.' }),
    ),
    event_signature: t.Optional(
      t.String({
        example: 'Transfer(address,address,uint256)',
        description: 'Canonical event signature to match.',
      }),
    ),
    transaction_from: t.Optional(
      t.String({
        example: '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD',
        description: 'Transaction sender address to match.',
      }),
    ),
    transaction_to: t.Optional(
      t.String({
        example: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
        description: 'Transaction recipient address to match.',
      }),
    ),
  },
  {
    maxProperties: 20,
    additionalProperties: false,
    example: {
      network: 'base-mainnet',
      contract_address: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
      event_name: 'Burn',
    },
    description: 'Labels accepted for `onchain.activity.detected` subscriptions.',
  },
)

export const WalletActivityDetectedWebhookLabelsSchema = t.Union([t.Unknown(), t.Unknown()], {
  example: { network: 'base-mainnet', 'params.from': '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD' },
  description: 'Labels accepted for `wallet.activity.detected` subscriptions.',
})

export const WalletActivityMultiWebhookLabelsSchema = t.Object(
  {
    network: t.Optional(
      t.UnionEnum(['base-mainnet', 'base-sepolia'], {
        example: 'base-mainnet',
        description: 'Blockchain network to monitor.',
        default: undefined,
      }),
    ),
    wallet_addresses: t.String({
      pattern: '^0x[0-9a-fA-F]{40}(,0x[0-9a-fA-F]{40})*$',
      minLength: 42,
      maxLength: 4299,
      example:
        '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd,0x61040e143a77f165ba44543af4a079f2c809d14b',
      description:
        'Comma-separated EVM wallet addresses to monitor. Each address must be `0x`-prefixed and contain 40 hexadecimal characters. Maximum 100 addresses.',
    }),
  },
  {
    maxProperties: 20,
    additionalProperties: false,
    example: {
      network: 'base-mainnet',
      wallet_addresses: '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd',
    },
    description: 'Labels accepted for `wallet.activity.multi` subscriptions.',
  },
)

export const HealthWebhookLabelsSchema = t.Object(
  { service: HealthServiceSchema },
  {
    maxProperties: 20,
    additionalProperties: false,
    example: { service: 'webhooks' },
    description: 'Labels accepted for `health.*` subscriptions.',
  },
)

export const UserWebhookLabelsSchema = t.Object(
  {
    sandbox: t.Optional(
      t.UnionEnum(['true', 'false'], {
        example: 'true',
        description: 'Whether to receive sandbox events. Defaults to `"false"` when omitted.',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { sandbox: 'true' },
    description:
      "Labels accepted for `payment_link.*`, `invoicing.*`, and `checkout.*` subscriptions.\nOmit labels or use an empty object to receive production events by default.\nThe `sandbox` label must be supplied if you'd like to receive sandbox events.\n",
  },
)

export const WebhookMetadataSchema = t.Record(
  t.String(),
  t.String({ minLength: 1, maxLength: 50 }),
  {
    maxProperties: 10,
    example: { foo: 'bar', baz: 'qux' },
    description:
      'Optional subscription metadata. Up to 10 key/value pairs may be provided. Keys and values must each contain between 1 and 50 characters.',
  },
)

export const WebhookRequestLabelsSchema = t.Record(t.String(), t.String(), {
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
  description:
    "String-valued filters supplied when creating or updating a webhook subscription.\nThe subscription's `eventTypes` determine whether labels are required and which\nlabel keys are accepted. A subscription accepts at most 20 client-supplied labels.\n\n#### Label Behavior\n\nAn event must match ALL labels to fire to your subscription `targetURL`. When multiple labels are supplied, the event must match ALL labels to fire to your subscription `targetURL`.\n",
})

export const WebhookSubscriptionRequestSchema = t.Object(
  {
    description: t.Optional(WebhookDescriptionSchema),
    eventTypes: t.Array(EventTypeSchema, {
      example: ['onchain.activity.detected'],
      description:
        'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\nThe subscription will only receive events matching these types AND the label filter(s).\n',
    }),
    isEnabled: t.Boolean({ example: true, description: 'Whether the subscription is enabled.' }),
    target: WebhookTargetSchema,
    metadata: t.Optional(WebhookMetadataSchema),
    labels: t.Optional(WebhookRequestLabelsSchema),
  },
  {
    description:
      'Request to create a new webhook subscription with support for multi-label filtering.\n',
  },
)

export const WebhookSubscriptionUpdateRequestSchema = t.Object(
  {
    description: t.Optional(WebhookDescriptionSchema),
    eventTypes: t.Array(EventTypeSchema, {
      example: ['onchain.activity.detected'],
      description:
        'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
    }),
    isEnabled: t.Boolean({ example: false, description: 'Whether the subscription is enabled.' }),
    target: WebhookTargetSchema,
    metadata: t.Optional(WebhookMetadataSchema),
    labels: t.Optional(WebhookRequestLabelsSchema),
  },
  { description: 'Request to update an existing webhook subscription.\n' },
)

export const WebhookEventResponseDetailSchema = t.Object(
  {
    httpCode: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code returned by the webhook target.',
      }),
    ),
    elapsedTimeMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 142,
        description: 'Round-trip time of the webhook delivery in milliseconds.',
      }),
    ),
    body: t.Optional(
      t.String({ example: 'ok', description: 'Response body returned by the webhook target.' }),
    ),
    errorName: t.Optional(
      t.String({
        example: 'timeout',
        description: 'Error name if the delivery failed (e.g., timeout, connection_refused).',
      }),
    ),
  },
  {
    example: { httpCode: 200, elapsedTimeMs: 142, body: 'ok' },
    description: 'Details of the HTTP response received from the webhook target.',
  },
)

export const WebhookEventResponseSchema = t.Object(
  {
    eventId: t.String({
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'Unique identifier for the webhook event.',
    }),
    eventTypeName: t.String({
      example: 'onchain.activity.detected',
      description: 'The type of event that was delivered (e.g., "onchain.activity.detected").',
    }),
    status: t.UnionEnum(['pending', 'processing', 'succeeded', 'failed', 'retrying'], {
      example: 'succeeded',
      description: 'Current delivery status of the event.',
      default: undefined,
    }),
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'Timestamp when the event delivery attempt was created.',
    }),
    succeededAt: t.Optional(
      t.Date({
        example: '2025-01-15T10:30:02Z',
        description:
          'Timestamp when the event was successfully delivered. Only present if status is "succeeded".',
      }),
    ),
    retryCount: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Number of delivery retry attempts so far.',
    }),
    response: t.Optional(WebhookEventResponseDetailSchema),
  },
  {
    example: {
      eventId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      eventTypeName: 'onchain.activity.detected',
      status: 'succeeded',
      createdAt: '2025-01-15T10:30:00Z',
      succeededAt: '2025-01-15T10:30:02Z',
      retryCount: 0,
      response: { httpCode: 200, elapsedTimeMs: 142, body: 'ok' },
    },
    description: 'Details of a webhook event delivery attempt for a subscription.',
  },
)

export const WebhookEventListResponseSchema = t.Object(
  {
    events: t.Array(WebhookEventResponseSchema, {
      description: 'The list of webhook event delivery attempts.',
    }),
  },
  {
    example: {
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
    description: 'Response containing a list of webhook event delivery attempts.',
  },
)

export const WebhookMatchStatusSchema = t.UnionEnum(
  ['retrying', 'abandoned', 'succeeded', 'failed'],
  {
    example: 'succeeded',
    description:
      'Current state of the matched event.\n\n- `retrying`: The event is currently being retried. For when the next attempt will occur, see `nextAttemptAt`.\n- `abandoned`: The event was abandoned. This means the subscription was disabled during the retry lifecycle.\n- `succeeded`: The event was successfully delivered to the `target` URL.\n- `failed`: The event delivery failed due to reaching the maximum number of retry attempts or other non-retryable failure such as a subscription misconfiguration.',
    default: undefined,
  },
)

export const WebhookDeliveryAttemptSchema = t.Object(
  {
    result: t.UnionEnum(['success', 'retryable_failure', 'permanent_failure'], {
      example: 'success',
      description:
        'Outcome of the delivery attempt. The `result` indicates what the webhook system will do next.\n\n- `success`: The delivery succeeded.\n- `retryable_failure`: The delivery encountered a failure that is retryable, such as a timeout, 4xx or 5xx status code, or a transient connection error.\n- `permanent_failure`: The delivery encountered a non-retryable failure, such as a subscription configuration error or a disabled subscription. It will not be retried.\n',
      default: undefined,
    }),
    errorMessage: t.Optional(
      t.String({
        example: 'Connection timed out.',
        description: 'Error message describing the failure, when available.',
      }),
    ),
    attemptedAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description: 'Timestamp when this delivery was attempted.',
    }),
    statusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description:
          'HTTP status code returned by the webhook target. This is helpful for debugging delivery attempt errors.\n\nThis value is only supplied if there was a completed outgoing request to the `target` URL and a valid HTTP response was received.\n\nIf the delivery attempt experienced a network error, subscription configuration error, or other error that prevented a status code from being received, this field is omitted.\n',
      }),
    ),
    attemptNumber: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description:
        'Monotonically increasing attempt number for this matched event. The initial attempt is 1.\n\nA replayed match will have the same `eventId`, a new `matchId`, and a reset `attemptNumber` to 1.\n',
    }),
    requestHeaders: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ example: 'Authorization', description: 'Name of the header.' }),
          value: t.String({
            example: '********',
            description:
              'Header value. User-supplied headers are always redacted. System-supplied headers are redacted only when sensitive.\n',
          }),
        }),
        {
          example: [
            { name: 'Content-Type', value: 'application/json' },
            { name: 'X-Webhook-Auth', value: '********' },
          ],
          description:
            "Redacted list of headers sent in the request to the `target` URL.\n\nThis list contains both:\n  * The list of headers supplied by the user in the subscription's `headers` field (redacted).\n  * The headers added by the system, such as `Content-Type`, `X-Webhook-Auth`, etc.\n",
        },
      ),
    ),
    targetUrl: t.Optional(
      t.String({
        example: 'https://example.com/webhook',
        description: 'URL of the webhook target.',
      }),
    ),
  },
  { description: 'Outcome and timing of a single webhook delivery attempt.' },
)

export const WebhookMatchResponseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'Unique identifier for the webhook event.',
    }),
    matchId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'Unique identifier for the webhook match.',
    }),
    subscriptionId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for the webhook subscription.',
    }),
    eventType: t.String({
      example: 'onchain.activity.detected',
      description: 'The type of event that was delivered (e.g., "onchain.activity.detected").',
    }),
    status: WebhookMatchStatusSchema,
    createdAt: t.Date({
      example: '2025-01-15T10:30:00Z',
      description:
        'Timestamp when the underlying event was processed by the webhook system.\n\nIf an event is replayed, a new `createdAt` will be recorded at the time of replay.',
    }),
    occurredAt: t.Date({
      example: '2025-01-15T10:29:58Z',
      description:
        'Timestamp when the underlying event actually occurred.\n\nThis is different from `createdAt`, which is the timestamp the event reached the webhook system and matched the subscription.\n\nIf an event is replayed, the `occurredAt` timestamp will remain the same.',
    }),
    succeededAt: t.Optional(
      t.Date({
        example: '2025-01-15T10:30:02Z',
        description:
          'Timestamp when the matched event was successfully delivered to the `target` URL. Only present if `status` is `succeeded`.',
      }),
    ),
    attemptCount: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Number of delivery attempts so far.\n\nIncludes the initial attempt and all retry attempts.',
    }),
    payload: t.Optional(
      t.Object(
        {},
        {
          example: {
            eventId: '00000000-0000-0000-0000-000000000000',
            eventType: 'onchain.activity.detected',
            data: { foo: 'bar' },
          },
          description: 'The payload of the event.',
        },
      ),
    ),
    latestAttempt: t.Optional(WebhookDeliveryAttemptSchema),
    nextAttemptAt: t.Optional(
      t.Date({
        example: '2025-01-15T10:30:02Z',
        description:
          "Timestamp when the matched event will be retried. Only supplied if the matched event's `status` is `retrying`.",
      }),
    ),
  },
  {
    example: {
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
    description: 'Details of an event that matched a webhook subscription.',
  },
)

export const WebhookMatchListResponseSchema = t.Intersect(
  [
    t.Object({
      matches: t.Array(WebhookMatchResponseSchema, {
        description:
          'The list of webhook events that match the `subscriptionId` specified.\n\nEvents are sorted by `createdAt` in descending order (most recent first).',
      }),
    }),
    ListResponseSchema,
  ],
  {
    description:
      'Response containing a list of webhook events that match the `subscriptionId` specified.',
  },
)

export const WebhookDeliveryResponseSchema = t.Object(
  {
    deliveryId: t.String({
      example: '507f1f77bcf86cd799439011',
      description: 'Unique identifier for this delivery attempt.',
    }),
    matchId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'Unique identifier for the webhook match.',
    }),
    eventId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'Unique identifier for the matched webhook event.',
    }),
    subscriptionId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for the webhook subscription.',
    }),
    attempt: WebhookDeliveryAttemptSchema,
  },
  {
    example: {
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
    description: 'Details of a single webhook delivery attempt for an event and subscription.',
  },
)

export const WebhookDeliveryListResponseSchema = t.Intersect(
  [
    t.Object({
      deliveries: t.Array(WebhookDeliveryResponseSchema, {
        description:
          'The webhook delivery attempts, ordered by attemptedAt in descending order (most recent first).',
      }),
    }),
    ListResponseSchema,
  ],
  { description: 'Response containing a paginated list of webhook delivery attempts.' },
)

export const X402VerifyInvalidReasonSchema = t.UnionEnum(
  [
    'insufficient_funds',
    'invalid_scheme',
    'invalid_network',
    'invalid_x402_version',
    'invalid_payment_requirements',
    'invalid_payload',
    'invalid_exact_evm_payload_authorization_value',
    'invalid_exact_evm_payload_authorization_value_too_low',
    'invalid_exact_evm_payload_authorization_valid_after',
    'invalid_exact_evm_payload_authorization_valid_before',
    'invalid_exact_evm_payload_authorization_typed_data_message',
    'invalid_exact_evm_payload_authorization_from_address_kyt',
    'invalid_exact_evm_payload_authorization_to_address_kyt',
    'invalid_exact_evm_payload_signature',
    'invalid_exact_evm_payload_signature_address',
    'invalid_exact_evm_permit2_payload_allowance_required',
    'invalid_exact_evm_permit2_payload_signature',
    'invalid_exact_evm_permit2_payload_deadline',
    'invalid_exact_evm_permit2_payload_valid_after',
    'invalid_exact_evm_permit2_payload_spender',
    'invalid_exact_evm_permit2_payload_recipient',
    'invalid_exact_evm_permit2_payload_amount',
    'invalid_exact_svm_payload_transaction',
    'invalid_exact_svm_payload_transaction_amount_mismatch',
    'invalid_exact_svm_payload_transaction_create_ata_instruction',
    'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_payee',
    'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_asset',
    'invalid_exact_svm_payload_transaction_instructions',
    'invalid_exact_svm_payload_transaction_instructions_length',
    'invalid_exact_svm_payload_transaction_instructions_compute_limit_instruction',
    'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction',
    'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction_too_high',
    'invalid_exact_svm_payload_transaction_instruction_not_spl_token_transfer_checked',
    'invalid_exact_svm_payload_transaction_instruction_not_token_2022_transfer_checked',
    'invalid_exact_svm_payload_transaction_not_a_transfer_instruction',
    'invalid_exact_svm_payload_transaction_cannot_derive_receiver_ata',
    'invalid_exact_svm_payload_transaction_receiver_ata_not_found',
    'invalid_exact_svm_payload_transaction_sender_ata_not_found',
    'invalid_exact_svm_payload_transaction_simulation_failed',
    'invalid_exact_svm_payload_transaction_transfer_to_incorrect_ata',
    'invalid_exact_svm_payload_transaction_fee_payer_included_in_instruction_accounts',
    'invalid_exact_svm_payload_transaction_fee_payer_transferring_funds',
    'invalid_batch_settlement_evm_scheme',
    'invalid_batch_settlement_evm_network_mismatch',
    'invalid_batch_settlement_evm_payload_type',
    'invalid_batch_settlement_evm_channel_not_found',
    'invalid_batch_settlement_evm_deposit_simulation_failed',
    'invalid_batch_settlement_evm_channel_id_mismatch',
    'invalid_batch_settlement_evm_channel_state_read_failed',
    'invalid_batch_settlement_evm_cumulative_below_claimed',
    'invalid_batch_settlement_evm_cumulative_exceeds_balance',
    'invalid_batch_settlement_evm_eip2612_amount_mismatch',
    'invalid_batch_settlement_evm_eip2612_asset_mismatch',
    'invalid_batch_settlement_evm_eip2612_deadline_expired',
    'invalid_batch_settlement_evm_eip2612_invalid_format',
    'invalid_batch_settlement_evm_eip2612_invalid_signature',
    'invalid_batch_settlement_evm_eip2612_owner_mismatch',
    'invalid_batch_settlement_evm_eip2612_spender_mismatch',
    'invalid_batch_settlement_evm_erc20_approval_asset_mismatch',
    'invalid_batch_settlement_evm_erc20_approval_from_mismatch',
    'invalid_batch_settlement_evm_erc20_approval_invalid_format',
    'invalid_batch_settlement_evm_erc20_approval_unavailable',
    'invalid_batch_settlement_evm_erc20_approval_wrong_spender',
    'invalid_batch_settlement_evm_erc3009_authorization_required',
    'invalid_batch_settlement_evm_insufficient_balance',
    'invalid_batch_settlement_evm_deposit_payload',
    'invalid_batch_settlement_evm_receive_authorization_signature',
    'invalid_batch_settlement_evm_refund_payload',
    'invalid_batch_settlement_evm_voucher_payload',
    'invalid_batch_settlement_evm_voucher_signature',
    'invalid_batch_settlement_evm_missing_eip712_domain',
    'invalid_batch_settlement_evm_payload_authorization_valid_after',
    'invalid_batch_settlement_evm_payload_authorization_valid_before',
    'invalid_batch_settlement_evm_permit2_allowance_required',
    'invalid_batch_settlement_evm_permit2_amount_mismatch',
    'invalid_batch_settlement_evm_permit2_authorization_required',
    'invalid_batch_settlement_evm_permit2_deadline_expired',
    'invalid_batch_settlement_evm_permit2_invalid_signature',
    'invalid_batch_settlement_evm_permit2_invalid_spender',
    'invalid_batch_settlement_evm_receiver_authorizer_mismatch',
    'invalid_batch_settlement_evm_receiver_mismatch',
    'invalid_batch_settlement_evm_rpc_read_failed',
    'invalid_batch_settlement_evm_token_mismatch',
    'invalid_batch_settlement_evm_withdraw_delay_mismatch',
    'invalid_batch_settlement_evm_withdraw_delay_out_of_range',
    'invalid_exact_evm_scheme',
    'invalid_exact_evm_network_mismatch',
    'invalid_exact_evm_payload',
    'invalid_exact_evm_payload_missing_signature',
    'invalid_exact_evm_failed_to_get_network_config',
    'invalid_exact_evm_missing_eip712_domain',
    'invalid_exact_evm_recipient_mismatch',
    'invalid_exact_evm_authorization_value',
    'invalid_exact_evm_required_amount',
    'invalid_exact_evm_payload_authorization_value_mismatch',
    'invalid_exact_evm_failed_to_check_nonce',
    'invalid_exact_evm_nonce_already_used',
    'invalid_exact_evm_failed_to_get_balance',
    'invalid_exact_evm_insufficient_balance',
    'invalid_exact_evm_signature_format',
    'invalid_exact_evm_failed_to_verify_signature',
    'invalid_exact_evm_signature',
    'invalid_exact_evm_token_name_mismatch',
    'invalid_exact_evm_token_version_mismatch',
    'invalid_exact_evm_eip3009_not_supported',
    'invalid_exact_evm_transaction_simulation_failed',
    'invalid_exact_evm_verification_failed',
    'invalid_exact_evm_failed_to_parse_signature',
    'invalid_exact_evm_failed_to_check_deployment',
    'invalid_exact_evm_failed_to_execute_transfer',
    'invalid_exact_evm_failed_to_get_receipt',
    'invalid_exact_evm_transaction_failed',
    'invalid_exact_evm_payload_undeployed_smart_wallet',
    'smart_wallet_deployment_failed',
    'unsupported_payload_type',
    'invalid_erc20_approval_extension_format',
    'erc20_approval_tx_failed',
    'erc20_approval_from_mismatch',
    'erc20_approval_asset_mismatch',
    'erc20_approval_spender_not_permit2',
    'erc20_approval_tx_parse_failed',
    'erc20_approval_tx_wrong_target',
    'erc20_approval_tx_wrong_selector',
    'erc20_approval_tx_wrong_spender',
    'erc20_approval_tx_signer_mismatch',
    'erc20_approval_tx_invalid_signature',
    'invalid_exact_evm_unsupported_scheme',
    'invalid_exact_evm_extra_field',
    'invalid_exact_evm_payload_recipient_mismatch',
    'invalid_exact_evm_insufficient_funds',
    'invalid_exact_evm_transaction_state',
    'invalid_permit2_spender',
    'invalid_permit2_recipient_mismatch',
    'permit2_deadline_expired',
    'permit2_not_yet_valid',
    'permit2_amount_mismatch',
    'permit2_token_mismatch',
    'invalid_permit2_signature',
    'permit2_allowance_required',
    'permit2_invalid_amount',
    'permit2_invalid_destination',
    'permit2_invalid_owner',
    'permit2_payment_too_early',
    'permit2_invalid_nonce',
    'permit2_2612_amount_mismatch',
    'permit2_simulation_failed',
    'permit2_insufficient_balance',
    'permit2_proxy_not_deployed',
    'erc20_approval_insufficient_eth_for_gas',
    'erc20_approval_broadcast_failed',
    'invalid_exact_solana_unsupported_scheme',
    'invalid_exact_solana_network_mismatch',
    'invalid_exact_solana_payload_missing_fee_payer',
    'invalid_exact_solana_fee_payer_not_managed_by_facilitator',
    'invalid_exact_solana_payload_transaction',
    'invalid_exact_solana_payload_transaction_could_not_be_decoded',
    'invalid_exact_solana_payload_transaction_instructions_length',
    'invalid_exact_solana_payload_unknown_fourth_instruction',
    'invalid_exact_solana_payload_unknown_fifth_instruction',
    'invalid_exact_solana_payload_unknown_sixth_instruction',
    'invalid_exact_solana_payload_transaction_instructions_compute_limit_instruction',
    'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction',
    'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction_too_high',
    'invalid_exact_solana_payload_no_transfer_instruction',
    'invalid_exact_solana_payload_transaction_fee_payer_transferring_funds',
    'invalid_exact_solana_payload_mint_mismatch',
    'invalid_exact_solana_payload_recipient_mismatch',
    'invalid_exact_solana_payload_amount_insufficient',
    'invalid_exact_solana_invalid_fee_payer',
    'invalid_exact_solana_transaction_signing_failed',
    'invalid_exact_solana_transaction_simulation_failed',
    'invalid_exact_solana_payload_memo_mismatch',
    'invalid_exact_solana_payload_memo_count',
    'invalid_exact_solana_verification_failed',
    'invalid_exact_solana_fee_payer_mismatch',
    'invalid_exact_solana_transaction_failed',
    'invalid_exact_solana_transaction_confirmation_failed',
    'duplicate_settlement',
    'invalid_exact_solana_extra_field',
    'batch_settlement_cumulative_amount_mismatch',
    'batch_settlement_channel_busy',
    'missing_batch_settlement_channel',
    'batch_settlement_charge_exceeds_signed_cumulative',
    'batch_settlement_refund_no_balance',
    'batch_settlement_refund_amount_invalid',
    'batch_settlement_refund_amount_exceeds_balance',
    'amount_too_low',
    'invalid_amount',
    'kyt_risk_detected',
    'permit2_disabled',
    'preflight_validation_failed',
    'request_blocked_by_location',
    'self_send_not_allowed',
    'invalid_bazaar_extension',
    'node_failure',
    'unknown_error',
  ],
  {
    example: 'insufficient_funds',
    description: 'The reason the payment is invalid on the x402 protocol.',
    default: undefined,
  },
)

export const X402VerifyPaymentRejectionSchema = t.Object(
  {
    isValid: t.Boolean({ example: false, description: 'Indicates whether the payment is valid.' }),
    invalidReason: X402VerifyInvalidReasonSchema,
    invalidMessage: t.Optional(
      t.String({
        example: 'Insufficient funds',
        description: 'The message describing the invalid reason.',
      }),
    ),
    payer: t.Optional(BlockchainAddressSchema),
  },
  {
    example: {
      isValid: false,
      invalidReason: 'insufficient_funds',
      invalidMessage: 'Insufficient funds',
      payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    },
    description: 'The result when x402 payment verification fails.',
  },
)

export const X402SettleErrorReasonSchema = t.UnionEnum(
  [
    'insufficient_funds',
    'invalid_scheme',
    'invalid_network',
    'invalid_x402_version',
    'invalid_payment_requirements',
    'invalid_payload',
    'invalid_exact_evm_payload_authorization_value',
    'invalid_exact_evm_payload_authorization_value_too_low',
    'invalid_exact_evm_payload_authorization_valid_after',
    'invalid_exact_evm_payload_authorization_valid_before',
    'invalid_exact_evm_payload_authorization_typed_data_message',
    'invalid_exact_evm_payload_authorization_from_address_kyt',
    'invalid_exact_evm_payload_authorization_to_address_kyt',
    'invalid_exact_evm_payload_signature',
    'invalid_exact_evm_payload_signature_address',
    'invalid_exact_evm_permit2_payload_allowance_required',
    'invalid_exact_evm_permit2_payload_signature',
    'invalid_exact_evm_permit2_payload_deadline',
    'invalid_exact_evm_permit2_payload_valid_after',
    'invalid_exact_evm_permit2_payload_spender',
    'invalid_exact_evm_permit2_payload_recipient',
    'invalid_exact_evm_permit2_payload_amount',
    'invalid_exact_svm_payload_transaction',
    'invalid_exact_svm_payload_transaction_amount_mismatch',
    'invalid_exact_svm_payload_transaction_create_ata_instruction',
    'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_payee',
    'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_asset',
    'invalid_exact_svm_payload_transaction_instructions',
    'invalid_exact_svm_payload_transaction_instructions_length',
    'invalid_exact_svm_payload_transaction_instructions_compute_limit_instruction',
    'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction',
    'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction_too_high',
    'invalid_exact_svm_payload_transaction_instruction_not_spl_token_transfer_checked',
    'invalid_exact_svm_payload_transaction_instruction_not_token_2022_transfer_checked',
    'invalid_exact_svm_payload_transaction_not_a_transfer_instruction',
    'invalid_exact_svm_payload_transaction_cannot_derive_receiver_ata',
    'invalid_exact_svm_payload_transaction_receiver_ata_not_found',
    'invalid_exact_svm_payload_transaction_sender_ata_not_found',
    'invalid_exact_svm_payload_transaction_simulation_failed',
    'invalid_exact_svm_payload_transaction_transfer_to_incorrect_ata',
    'invalid_exact_svm_payload_transaction_fee_payer_included_in_instruction_accounts',
    'invalid_exact_svm_payload_transaction_fee_payer_transferring_funds',
    'settle_exact_evm_transaction_confirmation_timed_out',
    'settle_exact_node_failure',
    'settle_exact_failed_onchain',
    'settle_exact_svm_block_height_exceeded',
    'settle_exact_svm_transaction_confirmation_timed_out',
    'settlement_pending',
    'invalid_batch_settlement_evm_unknown_settle_action',
    'invalid_batch_settlement_evm_claim_payload',
    'invalid_batch_settlement_evm_settle_payload',
    'invalid_batch_settlement_evm_authorizer_address_mismatch',
    'invalid_batch_settlement_evm_claim_simulation_failed',
    'invalid_batch_settlement_evm_claim_transaction_failed',
    'invalid_batch_settlement_evm_deposit_transaction_failed',
    'invalid_batch_settlement_evm_refund_simulation_failed',
    'invalid_batch_settlement_evm_refund_transaction_failed',
    'invalid_batch_settlement_evm_settle_simulation_failed',
    'invalid_batch_settlement_evm_settle_transaction_failed',
    'invalid_batch_settlement_evm_transaction_reverted',
    'invalid_batch_settlement_evm_wait_for_receipt_failed',
    'invalid_batch_settlement_evm_erc20_approval_broadcast_failed',
    'invalid_batch_settlement_evm_channel_id_mismatch',
    'invalid_batch_settlement_evm_channel_state_read_failed',
    'invalid_batch_settlement_evm_cumulative_below_claimed',
    'invalid_batch_settlement_evm_cumulative_exceeds_balance',
    'invalid_batch_settlement_evm_eip2612_amount_mismatch',
    'invalid_batch_settlement_evm_eip2612_asset_mismatch',
    'invalid_batch_settlement_evm_eip2612_deadline_expired',
    'invalid_batch_settlement_evm_eip2612_invalid_format',
    'invalid_batch_settlement_evm_eip2612_invalid_signature',
    'invalid_batch_settlement_evm_eip2612_owner_mismatch',
    'invalid_batch_settlement_evm_eip2612_spender_mismatch',
    'invalid_batch_settlement_evm_erc20_approval_asset_mismatch',
    'invalid_batch_settlement_evm_erc20_approval_from_mismatch',
    'invalid_batch_settlement_evm_erc20_approval_invalid_format',
    'invalid_batch_settlement_evm_erc20_approval_unavailable',
    'invalid_batch_settlement_evm_erc20_approval_wrong_spender',
    'invalid_batch_settlement_evm_erc3009_authorization_required',
    'invalid_batch_settlement_evm_insufficient_balance',
    'invalid_batch_settlement_evm_deposit_payload',
    'invalid_batch_settlement_evm_receive_authorization_signature',
    'invalid_batch_settlement_evm_refund_payload',
    'invalid_batch_settlement_evm_voucher_payload',
    'invalid_batch_settlement_evm_voucher_signature',
    'invalid_batch_settlement_evm_missing_eip712_domain',
    'invalid_batch_settlement_evm_payload_authorization_valid_after',
    'invalid_batch_settlement_evm_payload_authorization_valid_before',
    'invalid_batch_settlement_evm_permit2_allowance_required',
    'invalid_batch_settlement_evm_permit2_amount_mismatch',
    'invalid_batch_settlement_evm_permit2_authorization_required',
    'invalid_batch_settlement_evm_permit2_deadline_expired',
    'invalid_batch_settlement_evm_permit2_invalid_signature',
    'invalid_batch_settlement_evm_permit2_invalid_spender',
    'invalid_batch_settlement_evm_receiver_authorizer_mismatch',
    'invalid_batch_settlement_evm_receiver_mismatch',
    'invalid_batch_settlement_evm_rpc_read_failed',
    'invalid_batch_settlement_evm_token_mismatch',
    'invalid_batch_settlement_evm_withdraw_delay_mismatch',
    'invalid_batch_settlement_evm_withdraw_delay_out_of_range',
    'invalid_batch_settlement_evm_scheme',
    'invalid_batch_settlement_evm_network_mismatch',
    'invalid_batch_settlement_evm_payload_type',
    'invalid_batch_settlement_evm_channel_not_found',
    'invalid_batch_settlement_evm_deposit_simulation_failed',
    'invalid_exact_evm_scheme',
    'invalid_exact_evm_network_mismatch',
    'invalid_exact_evm_payload',
    'invalid_exact_evm_payload_missing_signature',
    'invalid_exact_evm_failed_to_get_network_config',
    'invalid_exact_evm_missing_eip712_domain',
    'invalid_exact_evm_recipient_mismatch',
    'invalid_exact_evm_authorization_value',
    'invalid_exact_evm_required_amount',
    'invalid_exact_evm_payload_authorization_value_mismatch',
    'invalid_exact_evm_failed_to_check_nonce',
    'invalid_exact_evm_nonce_already_used',
    'invalid_exact_evm_failed_to_get_balance',
    'invalid_exact_evm_insufficient_balance',
    'invalid_exact_evm_signature_format',
    'invalid_exact_evm_failed_to_verify_signature',
    'invalid_exact_evm_signature',
    'invalid_exact_evm_token_name_mismatch',
    'invalid_exact_evm_token_version_mismatch',
    'invalid_exact_evm_eip3009_not_supported',
    'invalid_exact_evm_transaction_simulation_failed',
    'invalid_exact_evm_verification_failed',
    'invalid_exact_evm_failed_to_parse_signature',
    'invalid_exact_evm_failed_to_check_deployment',
    'invalid_exact_evm_failed_to_execute_transfer',
    'invalid_exact_evm_failed_to_get_receipt',
    'invalid_exact_evm_transaction_failed',
    'invalid_exact_evm_payload_undeployed_smart_wallet',
    'smart_wallet_deployment_failed',
    'unsupported_payload_type',
    'invalid_erc20_approval_extension_format',
    'erc20_approval_tx_failed',
    'erc20_approval_from_mismatch',
    'erc20_approval_asset_mismatch',
    'erc20_approval_spender_not_permit2',
    'erc20_approval_tx_parse_failed',
    'erc20_approval_tx_wrong_target',
    'erc20_approval_tx_wrong_selector',
    'erc20_approval_tx_wrong_spender',
    'erc20_approval_tx_signer_mismatch',
    'erc20_approval_tx_invalid_signature',
    'invalid_exact_evm_unsupported_scheme',
    'invalid_exact_evm_extra_field',
    'invalid_exact_evm_payload_recipient_mismatch',
    'invalid_exact_evm_insufficient_funds',
    'invalid_exact_evm_transaction_state',
    'invalid_permit2_spender',
    'invalid_permit2_recipient_mismatch',
    'permit2_deadline_expired',
    'permit2_not_yet_valid',
    'permit2_amount_mismatch',
    'permit2_token_mismatch',
    'invalid_permit2_signature',
    'permit2_allowance_required',
    'permit2_invalid_amount',
    'permit2_invalid_destination',
    'permit2_invalid_owner',
    'permit2_payment_too_early',
    'permit2_invalid_nonce',
    'permit2_2612_amount_mismatch',
    'permit2_simulation_failed',
    'permit2_insufficient_balance',
    'permit2_proxy_not_deployed',
    'erc20_approval_insufficient_eth_for_gas',
    'erc20_approval_broadcast_failed',
    'invalid_exact_solana_unsupported_scheme',
    'invalid_exact_solana_network_mismatch',
    'invalid_exact_solana_payload_missing_fee_payer',
    'invalid_exact_solana_fee_payer_not_managed_by_facilitator',
    'invalid_exact_solana_payload_transaction',
    'invalid_exact_solana_payload_transaction_could_not_be_decoded',
    'invalid_exact_solana_payload_transaction_instructions_length',
    'invalid_exact_solana_payload_unknown_fourth_instruction',
    'invalid_exact_solana_payload_unknown_fifth_instruction',
    'invalid_exact_solana_payload_unknown_sixth_instruction',
    'invalid_exact_solana_payload_transaction_instructions_compute_limit_instruction',
    'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction',
    'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction_too_high',
    'invalid_exact_solana_payload_no_transfer_instruction',
    'invalid_exact_solana_payload_transaction_fee_payer_transferring_funds',
    'invalid_exact_solana_payload_mint_mismatch',
    'invalid_exact_solana_payload_recipient_mismatch',
    'invalid_exact_solana_payload_amount_insufficient',
    'invalid_exact_solana_invalid_fee_payer',
    'invalid_exact_solana_transaction_signing_failed',
    'invalid_exact_solana_transaction_simulation_failed',
    'invalid_exact_solana_payload_memo_mismatch',
    'invalid_exact_solana_payload_memo_count',
    'invalid_exact_solana_verification_failed',
    'invalid_exact_solana_fee_payer_mismatch',
    'invalid_exact_solana_transaction_failed',
    'invalid_exact_solana_transaction_confirmation_failed',
    'duplicate_settlement',
    'invalid_exact_solana_extra_field',
    'batch_settlement_cumulative_amount_mismatch',
    'batch_settlement_channel_busy',
    'missing_batch_settlement_channel',
    'batch_settlement_charge_exceeds_signed_cumulative',
    'batch_settlement_refund_no_balance',
    'batch_settlement_refund_amount_invalid',
    'batch_settlement_refund_amount_exceeds_balance',
    'amount_too_low',
    'invalid_amount',
    'kyt_risk_detected',
    'permit2_disabled',
    'preflight_validation_failed',
    'request_blocked_by_location',
    'self_send_not_allowed',
    'invalid_bazaar_extension',
    'unknown_error',
  ],
  {
    example: 'insufficient_funds',
    description: 'The reason the payment settlement errored on the x402 protocol.',
    default: undefined,
  },
)

export const X402SettlePaymentRejectionSchema = t.Object(
  {
    success: t.Boolean({
      example: false,
      description: 'Indicates whether the payment settlement is successful.',
    }),
    errorReason: X402SettleErrorReasonSchema,
    errorMessage: t.Optional(
      t.String({
        example: 'Insufficient funds',
        description: 'The message describing the error reason.',
      }),
    ),
    payer: t.Optional(BlockchainAddressSchema),
    transaction: t.Optional(
      t.String({
        pattern: '^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$',
        example: '0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9',
        description:
          'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.\nPopulated even though `success` is `false` when `errorReason` is `settlement_pending`: the transaction broadcast successfully but its receipt could not be retrieved, so the hash is returned for the caller to reconcile before retrying.',
      }),
    ),
    network: t.Optional(
      t.String({ example: 'base', description: 'The network where the settlement occurred.' }),
    ),
  },
  {
    example: {
      success: false,
      errorReason: 'insufficient_funds',
      payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    },
    description: 'The result when x402 payment settlement fails.',
  },
)

export const X402SupportedPaymentKindSchema = t.Object(
  {
    x402Version: X402VersionSchema,
    scheme: t.UnionEnum(['exact', 'upto', 'batch-settlement'], {
      example: 'exact',
      description:
        'The scheme of the payment protocol.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
      default: undefined,
    }),
    network: t.UnionEnum(
      [
        'base-sepolia',
        'base',
        'solana-devnet',
        'solana',
        'eip155:8453',
        'eip155:84532',
        'eip155:137',
        'eip155:42161',
        'eip155:143',
        'eip155:480',
        'eip155:4801',
        'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
        'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
      ],
      {
        example: 'base',
        description:
          'The network of the blockchain. The format corresponds to the `x402Version` of the enclosing `x402SupportedPaymentKind`: v1 uses human-readable names (see `X402V1Network`); v2 uses CAIP-2 chain IDs (see `X402V2Network`).',
        default: undefined,
      },
    ),
    extra: t.Optional(
      t.Object(
        {},
        {
          example: { feePayer: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT' },
          description:
            'The optional additional scheme-specific payment info.\nCommon scheme-specific fields:\n  - `exact` on Solana: `feePayer` (the base58-encoded Solana address that pays transaction fees) and `transactionVersions` (the Solana transaction message versions the facilitator settles, as JSON numbers; currently `[0]`, version 0).\n  - `upto` on EVM: `facilitatorAddress` — the EVM address of the facilitator that the client must bind into the Permit2 witness when constructing the payment payload.\n  - `batch-settlement` on EVM: `receiverAuthorizer` (the EVM address authorized to sign claim batches) and `delegatedRefund` (`true` when cooperative refunds are bound to the authenticated caller).',
        },
      ),
    ),
  },
  {
    description:
      'The supported payment kind for the x402 protocol. A kind is comprised of a scheme and a network, which together uniquely identify a way to move money on the x402 protocol. For more details, please see [x402 Schemes](https://github.com/coinbase/x402?tab=readme-ov-file#schemes).',
  },
)

export const X402ResourceQualitySchema = t.Object(
  {
    l30DaysTotalCalls: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'Total number of paid calls to a resource in the last 30 days.',
      }),
    ),
    l30DaysUniquePayers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 15,
        description: 'Number of unique payers to a resource in the last 30 days.',
      }),
    ),
    lastCalledAt: t.Optional(
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description: 'Timestamp of the most recent paid call to a resource.',
      }),
    ),
  },
  {
    example: {
      l30DaysTotalCalls: 42,
      l30DaysUniquePayers: 15,
      lastCalledAt: '2024-01-15T10:30:00Z',
    },
    description: 'Quality metrics for a discovered x402 resource.',
  },
)

export const X402DiscoveryResourceSchema = t.Object(
  {
    resource: t.String({
      example: 'https://api.example.com/weather/forecast',
      description: 'The URL of the resource.',
    }),
    description: t.Optional(
      t.String({
        example: 'Real-time weather forecast data',
        description: 'A human-readable description of the resource.',
      }),
    ),
    type: t.UnionEnum(['http', 'mcp'], {
      example: 'http',
      description: 'Communication protocol (e.g., "http", "mcp").',
      default: undefined,
    }),
    x402Version: X402VersionSchema,
    lastUpdated: t.Optional(
      t.Date({ example: '2024-01-15T10:30:00Z', description: 'Timestamp of the last update.' }),
    ),
    accepts: t.Optional(
      t.Array(X402PaymentRequirementsSchema, {
        example: [
          {
            scheme: 'exact',
            network: 'eip155:8453',
            amount: '1000000',
            payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
            maxTimeoutSeconds: 60,
          },
        ],
        description: 'Payment requirements accepted by the resource.',
      }),
    ),
    extensions: t.Optional(
      t.Object(
        {},
        {
          example: { bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } },
          description:
            'Map of x402 protocol extensions supported by the resource, keyed by extension name.',
        },
      ),
    ),
    quality: t.Optional(X402ResourceQualitySchema),
    serviceName: t.Optional(
      t.String({
        example: 'Weather API',
        description:
          'Display name of the service this resource belongs to. This is a free-form\nlabel for grouping and presentation only — it is not a stable identifier, and two resources\nsharing the same `serviceName` are not guaranteed to belong to the same logical service.\n',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['weather', 'data'],
        description:
          'Low-cardinality string labels associated with the resource for client-side\nfiltering and display. Values are free-form (no controlled vocabulary) and case-sensitive.\nOrder is not significant and duplicates are not expected.\n',
      }),
    ),
    bundleSlugs: t.Optional(
      t.Array(t.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', maxLength: 64 }), {
        maxItems: 50,
        example: ['defi-trading'],
        description:
          'Slugs of the curated x402 bundles this resource belongs to. A bundle is an ordered, named grouping of curated resources covering a common agent workflow. Present only for Coinbase-curated resources (`curated: true`); omitted when the resource is not curated or is not a member of any bundle.',
      }),
    ),
    iconUrl: t.Optional(UrlSchema),
    curated: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether this resource is a Coinbase-curated endpoint. Curated endpoints have passed the\npartner-admission and verification bar and surface higher in search and listing results.\nOmitted (treated as `false`) when the resource is not curated.\n',
      }),
    ),
    skillUrl: t.Optional(UrlSchema),
  },
  {
    description:
      "A single discovered x402 resource. Its fields come from three sources:\n\n- **x402 protocol** — negotiated from the resource's payment-required response: `resource`,\n  `type`, `x402Version`, `accepts`, `extensions`.\n- **Provider-supplied** — metadata published by the resource owner: `description`,\n  `serviceName`, `tags`.\n- **Coinbase-derived** — added during ingestion and curation: `iconUrl`, `quality`,\n  `lastUpdated`, and (for Coinbase-curated endpoints only) `curated`, `skillUrl` (a\n  Coinbase-authored SKILL.md), and `bundleSlugs`.\n",
  },
)

export const X402DiscoveryResourcesResponseSchema = t.Object(
  {
    x402Version: X402VersionSchema,
    items: t.Array(X402DiscoveryResourceSchema, {
      example: [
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
          extensions: { bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } },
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
      description: 'List of discovered x402 resources.',
    }),
    pagination: t.Object(
      {
        limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 100,
            description: 'The number of discovered x402 resources to return per page.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'The offset of the first discovered x402 resource to return.',
          }),
        ),
        total: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1000,
            description: 'The total number of discovered x402 resources.',
          }),
        ),
      },
      {
        example: { limit: 100, offset: 0, total: 1000 },
        description: 'Pagination information for the response.',
      },
    ),
  },
  { description: 'Response containing discovered x402 resources.' },
)

export const X402DiscoveryMerchantResponseSchema = t.Object(
  {
    x402Version: X402VersionSchema,
    payTo: BlockchainAddressSchema,
    resources: t.Array(X402DiscoveryResourceSchema, {
      example: [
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
          extensions: { bazaar: { info: { input: { type: 'http', method: 'POST' } }, schema: {} } },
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
      description:
        "List of discovered x402 resources associated with the merchant's payTo address. This list is empty when no active resources are found.",
    }),
    pagination: t.Object(
      {
        limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 20,
            description: 'The number of resources returned per page.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'The offset of the first resource returned.',
          }),
        ),
        total: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              "The total number of resources associated with the merchant's payTo address.",
          }),
        ),
      },
      {
        example: { limit: 20, offset: 0, total: 10 },
        description: 'Pagination information for the response.',
      },
    ),
  },
  {
    description:
      'Response containing x402 resources associated with a merchant payment address. The resources list is empty when no active resources are found.',
  },
)

export const X402SearchResourcesResponseSchema = t.Object(
  {
    resources: t.Array(X402DiscoveryResourceSchema, {
      example: [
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
          extensions: { bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } },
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
      description: 'List of x402 resources matching the search query and filters.',
    }),
    partialResults: t.Boolean({
      example: false,
      description:
        'Indicates whether the result set was truncated because there were more results than the requested limit.',
    }),
    searchMethod: t.Optional(
      t.UnionEnum(['text', 'vector', 'hybrid'], {
        example: 'text',
        description:
          'The search method used to retrieve the results (e.g., "text", "vector", "hybrid").',
        default: undefined,
      }),
    ),
    x402Version: X402VersionSchema,
  },
  { description: 'Response from a search for x402 resources.' },
)

export const X402McpRequestSchema = t.Object(
  {
    jsonrpc: t.Literal('2.0', { example: '2.0', description: 'JSON-RPC version, must be "2.0".' }),
    id: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
        example: 1,
        description: 'Request identifier.',
      }),
    ),
    method: t.String({ example: 'tools/list', description: 'The MCP method to invoke.' }),
    params: t.Optional(
      t.Object({}, { example: {}, description: 'Optional parameters for the method.' }),
    ),
  },
  { description: 'A JSON-RPC 2.0 request for the Model Context Protocol.' },
)

export const X402McpErrorSchema = t.Object(
  {
    code: t.Integer({ maximum: 9007199254740991, example: -32600, description: 'Error code.' }),
    message: t.String({ example: 'Invalid Request', description: 'Error message.' }),
    data: t.Optional(t.Object({}, { example: {}, description: 'Additional error data.' })),
  },
  {
    example: { code: -32600, message: 'Invalid Request', data: {} },
    description: 'JSON-RPC 2.0 error object.',
  },
)

export const X402McpResponseSchema = t.Object(
  {
    jsonrpc: t.Literal('2.0', { example: '2.0', description: 'JSON-RPC version.' }),
    id: t.Optional(
      t.Union([
        t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
          example: 1,
          description: 'Request identifier (matches the request ID, null for notifications).',
        }),
        t.Null(),
      ]),
    ),
    result: t.Optional(
      t.Object(
        {},
        {
          example: { tools: [] },
          description: 'The result of the method call (present on success).',
        },
      ),
    ),
    error: t.Optional(X402McpErrorSchema),
  },
  { description: 'A JSON-RPC 2.0 response for the Model Context Protocol.' },
)

export const X402BundleSchema = t.Object(
  {
    slug: t.String({
      pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
      maxLength: 64,
      example: 'defi-trading',
      description:
        'The stable, unique, URL-safe identifier for the bundle. Used as the path segment in `GET /v2/x402/discovery/bundles/{bundleSlug}`.',
    }),
    name: t.String({
      example: 'DeFi Trading',
      description: 'The human-readable display name of the bundle.',
    }),
    description: t.Optional(
      t.String({
        example: 'Endpoints for discovering prices, routing swaps, and settling trades onchain.',
        description: 'A human-readable description of the workflow the bundle covers.',
      }),
    ),
  },
  {
    description:
      'A curated workflow bundle: an ordered, named grouping of curated x402 resources that together cover a common agent workflow. This metadata shape is returned by the bundle list endpoint; the per-bundle detail endpoint additionally returns the joined member resources.',
  },
)

export const X402BundlesResponseSchema = t.Object(
  {
    bundles: t.Array(X402BundleSchema, {
      maxItems: 50,
      example: [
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
      description:
        'The list of available curated bundles. This list is empty when no bundles are defined.',
    }),
  },
  {
    description:
      'Response containing the available curated x402 bundles. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.',
  },
)

export const X402BundleResponseSchema = t.Intersect(
  [
    X402BundleSchema,
    t.Object({
      resources: t.Array(X402DiscoveryResourceSchema, {
        maxItems: 50,
        example: [
          {
            resource: 'https://api.example.com/prices',
            description: 'Real-time token prices.',
            type: 'http',
            x402Version: 2,
            curated: true,
            skillUrl: 'https://skills.cdp.coinbase.com/prices-api/SKILL.md',
          },
        ],
        description:
          "The bundle's member resources in bundle-defined order. Each entry is the full discovery metadata for a curated endpoint belonging to this bundle. Bundle membership is capped at 50 resources.",
      }),
    }),
  ],
  {
    description:
      "Response containing a single curated bundle's metadata and its ordered member resources. Members are the bundle's curated endpoints joined to their full discovery metadata, in bundle-defined order. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.",
  },
)

export const X402ValidateRequestSchema = t.Object(
  {
    resource: HttpsUrlSchema,
    method: t.Optional(
      t.UnionEnum(['GET', 'POST'], {
        example: 'GET',
        description:
          'The HTTP method used to probe the endpoint. Only GET and POST are supported; other verbs are intentionally rejected because x402 resources are expected to respond to these methods.',
        default: 'GET',
      }),
    ),
  },
  {
    example: { resource: 'https://api.example.com/weather/forecast', method: 'GET' },
    description: "Request to validate an x402 endpoint's bazaar-discovery configuration.",
  },
)

export const X402ValidateCheckSchema = t.Object(
  {
    check: t.UnionEnum(['reachable', 'returns_402', 'has_bazaar_extension', 'parse'], {
      example: 'returns_402',
      description:
        'The name of the preflight check. New values may be added in future versions; clients should handle unknown values gracefully.',
      default: undefined,
    }),
    passed: t.Boolean({ example: true, description: 'Whether the check passed.' }),
    detail: t.String({
      example: 'Endpoint responded with HTTP 402 Payment Required.',
      description: 'A human-readable explanation of the check result.',
    }),
    expected: t.Optional(
      t.String({ example: '402', description: 'The value the check expected, when applicable.' }),
    ),
    actual: t.Optional(
      t.String({ example: '402', description: 'The value the check observed, when applicable.' }),
    ),
    severity: t.UnionEnum(['required', 'advisory'], {
      example: 'required',
      description:
        'Whether this check is a hard indexing requirement or a quality recommendation. A `required` check affects validity when it fails. An `advisory` check (for example, a missing output schema) is a suggestion to improve discoverability and does not make the endpoint invalid.',
      default: undefined,
    }),
  },
  {
    example: {
      check: 'returns_402',
      passed: true,
      detail: 'Endpoint responded with HTTP 402 Payment Required.',
      expected: '402',
      actual: '402',
      severity: 'required',
    },
    description: 'The result of a single preflight check performed against the x402 endpoint.',
  },
)

export const X402ValidateSimulationSchema = t.Object(
  {
    outcome: t.UnionEnum(['accepted', 'rejected'], {
      example: 'accepted',
      description:
        'The simulated facilitator outcome: `accepted` if the facilitator would index the resource, or `rejected` if it would reject it.',
      default: undefined,
    }),
    rejectionReason: t.Optional(
      t.String({
        example: 'Resource is missing a supported payment scheme.',
        description:
          'The reason the resource would be rejected, present only when `outcome` is `rejected`.',
      }),
    ),
  },
  {
    example: { outcome: 'accepted' },
    description: 'The simulated facilitator decision for the x402 endpoint.',
  },
)

export const X402ValidateIndexSchema = t.Object(
  {
    active: t.Boolean({
      example: true,
      description: 'Whether the indexed resource is active and served in discovery results.',
    }),
    lastCrawledAt: t.Union([
      t.Date({
        example: '2026-06-01T12:00:00Z',
        description:
          'When the endpoint was last crawled, or `null` if it has been indexed but not yet crawled.',
      }),
      t.Null(),
    ]),
    quality: t.Optional(X402ResourceQualitySchema),
  },
  {
    example: {
      active: true,
      lastCrawledAt: '2026-06-01T12:00:00Z',
      quality: {
        l30DaysTotalCalls: 42,
        l30DaysUniquePayers: 15,
        lastCalledAt: '2026-06-01T12:00:00Z',
      },
    },
    description: 'Bazaar index status for a validated x402 endpoint.',
  },
)

export const X402ValidateResponseSchema = t.Object(
  {
    valid: t.Boolean({
      example: true,
      description:
        'Whether the endpoint is valid: all preflight checks passed and the facilitator would index the resource.',
    }),
    statusCode: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 402,
        description:
          'The HTTP status code returned by the endpoint, or `null` if the endpoint was not reachable.',
      }),
      t.Null(),
    ]),
    x402Version: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'The x402 protocol version advertised by the endpoint, or `null` if it could not be determined. Intentionally a bare integer rather than the `X402Version` enum so the validator can surface unsupported or malformed version values returned by non-conforming endpoints.',
      }),
      t.Null(),
    ]),
    preflight: t.Array(X402ValidateCheckSchema, {
      description:
        'All check results in run order. Well-known check names are `reachable`, `returns_402`, `has_bazaar_extension`, and `parse`. Additional checks may be added in future versions.',
    }),
    paymentRequirements: t.Union([X402PaymentRequirementsSchema, t.Null()]),
    bazaarExtension: t.Union([
      t.Object(
        {},
        {
          example: { info: { input: { type: 'http', method: 'GET' } }, schema: {} },
          description:
            "The `extensions.bazaar` block from the endpoint's discovery metadata, or `null` if the bazaar extension was absent or the endpoint was not reachable. Lets sellers verify the discovery configuration their endpoint is advertising.",
        },
      ),
      t.Null(),
    ]),
    simulation: X402ValidateSimulationSchema,
    index: t.Union([X402ValidateIndexSchema, t.Null()]),
  },
  {
    example: {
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
    description: "Response from validating an x402 endpoint's bazaar-discovery configuration.",
  },
)

export const InitiateOnrampVerificationRequestSchema = t.Object(
  {
    channel: t.UnionEnum(['sms', 'email'], {
      example: 'sms',
      description: 'The OTP delivery channel.',
      default: undefined,
    }),
    destination: t.Union([PhoneNumberSchema, EmailSchema], {
      example: '+12055555555',
      description: 'The phone number or email address to send the OTP to.',
    }),
  },
  { description: 'Request body for initiating an onramp OTP verification.' },
)

export const OnrampVerificationIdSchema = t.String({
  pattern: '^onramp_verification_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  example: 'onramp_verification_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  description:
    'A unique identifier for an onramp verification record, in the format `onramp_verification_<uuid>`.',
})

export const OnrampVerificationInitiationSchema = t.Object(
  {
    verificationId: OnrampVerificationIdSchema,
    otpExpiresAt: t.Date({
      example: '2025-04-24T00:10:00Z',
      description: 'The deadline for submitting the OTP code (10 minutes from now).',
    }),
  },
  { description: 'The result of initiating an onramp OTP verification.' },
)

export const SubmitOnrampVerificationRequestSchema = t.Object(
  {
    otpCode: t.String({
      pattern: '^\\d{6}$',
      example: '123456',
      description: 'The 6-digit OTP code the user received.',
    }),
  },
  { description: 'Request body for submitting an OTP code to complete an onramp verification.' },
)

export const OnrampVerificationConfirmationSchema = t.Object(
  {
    verificationId: OnrampVerificationIdSchema,
    verificationExpiresAt: t.Date({
      example: '2025-06-23T00:00:00Z',
      description: 'The date and time when this verification expires for order placement.',
    }),
  },
  { description: 'The result of successfully submitting an onramp OTP verification.' },
)

export const OnrampOrderPaymentMethodTypeIdSchema = t.UnionEnum(
  ['GUEST_CHECKOUT_APPLE_PAY', 'GUEST_CHECKOUT_GOOGLE_PAY'],
  {
    example: 'GUEST_CHECKOUT_APPLE_PAY',
    description: 'The type of payment method to be used to complete an onramp order.',
    default: undefined,
  },
)

export const OnrampUserAuthTokenSchema = t.String({
  example: 'eyJ2ZXJpZmljYXRpb25JZHMiOlsidl9hYmMxMjMiLCJ2X2RlZjQ1NiJdfQ==',
  description:
    'A reusable, PII-free token issued after a user completes verification in the embedded onramp flow. It encodes only the underlying verification IDs, no personal information. Pass it on subsequent orders to take a returning user straight to the pay button, skipping OTP when checking out to the same wallet.\n\nIn the embedded flow, `phoneNumber`, `email`, `phoneNumberVerifiedAt`, and `agreementAcceptedAt` are handled by Coinbase in the hosted popup and may be omitted from the request even though they are required for the standard partner-verified flow. Reuse is best-effort: an invalid, expired, or different-wallet token still requires the user to verify. Valid for 60 days.',
})

export const OnrampOrderFeeSchema = t.Object(
  {
    type: t.UnionEnum(['FEE_TYPE_NETWORK', 'FEE_TYPE_EXCHANGE'], {
      example: 'FEE_TYPE_NETWORK',
      description: 'The type of fee.',
      default: undefined,
    }),
    amount: t.String({ example: '0.95', description: 'The amount of the fee.' }),
    currency: t.String({ example: 'USDC', description: 'The currency of the fee.' }),
  },
  { description: 'A fee associated with an order.' },
)

export const OnrampOrderStatusSchema = t.UnionEnum(
  [
    'ONRAMP_ORDER_STATUS_PENDING_AUTH',
    'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION',
    'ONRAMP_ORDER_STATUS_PENDING_PAYMENT',
    'ONRAMP_ORDER_STATUS_PROCESSING',
    'ONRAMP_ORDER_STATUS_COMPLETED',
    'ONRAMP_ORDER_STATUS_FAILED',
  ],
  {
    example: 'ONRAMP_ORDER_STATUS_COMPLETED',
    description: 'The status of an onramp order.',
    default: undefined,
  },
)

export const OnrampOrderSchema = t.Object(
  {
    orderId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'The ID of the onramp order.',
    }),
    paymentTotal: t.String({
      example: '100.75',
      description: 'The total amount of fiat to be paid, inclusive of any fees.',
    }),
    paymentSubtotal: t.String({
      example: '100',
      description: 'The amount of fiat to be converted to crypto.',
    }),
    paymentCurrency: t.String({
      example: 'USD',
      description: 'The fiat currency to be converted to crypto.',
    }),
    paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
    purchaseAmount: t.String({
      example: '100.000000',
      description: 'The amount of crypto to be purchased.',
    }),
    purchaseCurrency: t.String({
      example: 'USDC',
      description: 'The crypto currency to be purchased.',
    }),
    fees: t.Array(OnrampOrderFeeSchema, {
      example: [
        { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
        { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
      ],
      description: 'The fees associated with the order.',
    }),
    exchangeRate: t.String({
      example: '1',
      description:
        'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
    }),
    destinationAddress: BlockchainAddressSchema,
    destinationNetwork: t.String({
      example: 'base',
      description: 'The network to send the crypto on.',
    }),
    status: OnrampOrderStatusSchema,
    txHash: t.Optional(
      t.String({
        example: '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
        description:
          'The transaction hash of the order (only available once crypto has been sent).',
      }),
    ),
    createdAt: t.String({
      example: '2025-04-24T00:00:00Z',
      description: 'The date and time the order was created.',
    }),
    updatedAt: t.String({
      example: '2025-04-24T00:00:00Z',
      description: 'The date and time the order was last updated.',
    }),
    partnerUserRef: t.Optional(
      t.String({ example: 'user123', description: 'The partner user reference ID.' }),
    ),
    partnerId: t.Optional(
      t.String({
        example: '1f1c19e8-d0e9-6443-b706-92a4d033d043',
        description:
          'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
      }),
    ),
  },
  { description: 'An Onramp order.' },
)

export const OnrampPaymentLinkTypeSchema = t.UnionEnum(
  [
    'PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON',
    'PAYMENT_LINK_TYPE_GOOGLE_PAY_BUTTON',
    'PAYMENT_LINK_TYPE_EMBEDDED_ORDER',
  ],
  {
    example: 'PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON',
    description: 'The type of payment link.',
    default: undefined,
  },
)

export const OnrampPaymentLinkSchema = t.Object(
  { url: UrlSchema, paymentLinkType: OnrampPaymentLinkTypeSchema },
  {
    description:
      'A payment link to pay for an order.\n\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp-&-offramp/onramp-apis/onramp-overview) for details on how to integrate with the different payment link types.',
  },
)

export const OnrampQuotePaymentMethodTypeIdSchema = t.UnionEnum(
  ['CARD', 'ACH', 'APPLE_PAY', 'GOOGLE_PAY', 'PAYPAL', 'FIAT_WALLET', 'CRYPTO_WALLET'],
  {
    example: 'CARD',
    description: 'The type of payment method used to generate the onramp quote.',
    default: undefined,
  },
)

export const UriSchema = t.String({
  format: 'uri',
  pattern: '^.*://.*$',
  minLength: 5,
  maxLength: 2048,
  example: 'foo://bar',
  description: 'A valid URI.',
})

export const OnrampSessionRequestSchema = t.Object(
  {
    purchaseCurrency: t.String({
      example: 'USDC',
      description:
        "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`) of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
    }),
    destinationNetwork: t.String({
      example: 'base',
      description:
        "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
    }),
    destinationAddress: BlockchainAddressSchema,
    paymentAmount: t.Optional(
      t.String({
        example: '100.00',
        description:
          'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount of the payment currency.',
      }),
    ),
    purchaseAmount: t.Optional(
      t.String({
        example: '10.000000',
        description:
          'A string representing the amount of crypto the user wishes to purchase. When using this parameter, the returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase currency.',
      }),
    ),
    paymentCurrency: t.Optional(
      t.String({ example: 'USD', description: 'The fiat currency to be converted to crypto.' }),
    ),
    paymentMethod: t.Optional(OnrampQuotePaymentMethodTypeIdSchema),
    country: t.Optional(
      t.String({ example: 'US', description: 'The ISO 3166-1 two letter country code (e.g. US).' }),
    ),
    subdivision: t.Optional(
      t.String({
        example: 'NY',
        description: 'The ISO 3166-2 two letter state code (e.g. NY). Only required for US.',
      }),
    ),
    redirectUrl: t.Optional(UriSchema),
    clientIp: t.Optional(
      t.String({
        example: '127.0.0.1',
        description: 'The IP address of the end user requesting the onramp transaction.',
      }),
    ),
    partnerUserRef: t.Optional(
      t.String({
        example: 'user-1234',
        description:
          'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
      }),
    ),
  },
  {
    description:
      'Common request parameters shared by [Create Onramp Session](#operation/createOnrampSession) and [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge).',
  },
)

export const OnrampSessionSchema = t.Object(
  { onrampUrl: UrlSchema },
  {
    example: { onrampUrl: 'https://pay.coinbase.com/buy?sessionToken=abc123F' },
    description: 'An onramp session containing a ready-to-use onramp URL.',
  },
)

export const OnrampQuoteSchema = t.Object(
  {
    paymentTotal: t.String({
      example: '100.75',
      description: 'The total amount of fiat to be paid, inclusive of any fees.',
    }),
    paymentSubtotal: t.String({
      example: '100.00',
      description: 'The amount of fiat to be converted to crypto.',
    }),
    paymentCurrency: t.String({
      example: 'USD',
      description: 'The fiat currency to be converted to crypto.',
    }),
    purchaseAmount: t.String({
      example: '100.000000',
      description: 'The amount of crypto to be purchased.',
    }),
    purchaseCurrency: t.String({
      example: 'USDC',
      description: 'The crypto currency to be purchased.',
    }),
    destinationNetwork: t.String({
      example: 'base',
      description: 'The network to send the crypto on.',
    }),
    fees: t.Array(OnrampOrderFeeSchema, {
      example: [
        { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
        { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
      ],
      description: 'The fees associated with the quote.',
    }),
    exchangeRate: t.String({
      example: '1',
      description:
        'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
    }),
  },
  {
    example: {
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
    description: 'Quote information with pricing details for the crypto purchase.',
  },
)

export const OnrampMobileChallengeTokenSchema = t.String({
  minLength: 16,
  maxLength: 2048,
  example: 'MWYwNWQwODktZTZlYy02OTdlLTgzZTYtMTI3NzcyOWJhNjM3',
  description:
    'An opaque server-issued token used in the App2App onramp handoff. Treat it as an opaque string — do not attempt to parse or decode its contents.',
})

export const OnrampMobileChallengeSchema = t.Object(
  {
    challenge: OnrampMobileChallengeTokenSchema,
    expiresAt: t.Date({
      example: '2025-04-24T00:05:00Z',
      description:
        'The time at which the challenge expires. Challenges are short-lived; submit the attestation to [Create Onramp Mobile Session](#operation/createOnrampMobileSession) before this time or request a new challenge.',
    }),
  },
  {
    description: 'A server-issued challenge for platform attestation in an App2App onramp handoff.',
  },
)

export const IosAssertionPayloadSchema = t.Object(
  {
    keyId: t.String({
      example: 'abc123def456',
      description:
        'The key identifier of the iOS App Attest key previously registered via the attestation registration endpoint. This is the `keyId` returned by `DCAppAttestService.generateKey()`.',
    }),
    assertion: t.String({
      example: 'eyJhbGci...',
      description:
        'Base64-encoded App Attest assertion generated by `DCAppAttestService.generateAssertion(keyId, clientDataHash: SHA256(challenge))`.',
    }),
  },
  { description: 'iOS App Attest assertion payload for verifying a signed challenge.' },
)

export const AndroidIntegrityPayloadSchema = t.Object(
  {
    integrityToken: t.String({
      example: 'eyJhbGci...',
      description:
        'Play Integrity token obtained from `StandardIntegrityManager.requestToken()`, proving this request originates from a genuine, unmodified installation of the partner app. Request the token with `requestHash` set to the challenge string returned by [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge). Pass that string through unchanged. Do not hash it.',
    }),
  },
  { description: 'Android Play Integrity Standard API payload for verifying a signed challenge.' },
)

export const CreateOnrampMobileSessionRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  description: 'Request body for creating an onramp mobile session.',
})

export const IosAttestationChallengeSchema = t.Object(
  {
    challenge: t.String({
      pattern: '^[A-Za-z0-9+/]+=*$',
      minLength: 44,
      maxLength: 44,
      example: 'YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY=',
      description:
        'Base64-encoded cryptographically secure random challenge (32 bytes). This challenge is one-time use and must be included in the iOS attestation request.',
    }),
    expiresAt: t.Date({
      example: '2026-02-03T10:35:00Z',
      description: 'Timestamp when the challenge expires. Challenges are valid for 5 minutes.',
    }),
  },
  {
    description:
      'A cryptographic challenge for iOS App Attest attestation. Used only by iOS clients - Android uses a different flow with Play Integrity Standard API tokens.',
  },
)

export const IosBundleIdSchema = t.String({
  pattern: '^[a-zA-Z0-9.-]+$',
  example: 'com.example.app',
  description:
    "iOS application bundle identifier (`CFBundleIdentifier`), as configured in the app's Xcode project / Info.plist, or shown for the App ID in Apple Developer. Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), and periods (.), typically in reverse-DNS form (e.g. `com.example.app`). Underscores are not permitted.",
})

export const IosAttestationPayloadSchema = t.Object(
  {
    keyId: t.String({
      example: 'abc123def456',
      description: 'The key identifier generated by DCAppAttestService.',
    }),
    attestation: t.String({
      pattern: '^[A-Za-z0-9+/]+=*$',
      example: 'b2F1dGhEYXRhQUFDSmdhVWRpY0FBQ1VqZw==',
      description: 'Base64-encoded attestation object from DCAppAttestService.attestKey().',
    }),
    bundleId: IosBundleIdSchema,
  },
  {
    example: {
      keyId: 'abc123def456',
      attestation: 'b2F1dGhEYXRhQUFDSmdhVWRpY0FBQ1VqZw==',
      bundleId: 'com.example.myapp',
    },
    description: 'iOS App Attest payload for verification.',
  },
)

export const IosAttestationRegistrationRequestSchema = t.Object(
  {
    challenge: t.String({
      pattern: '^[A-Za-z0-9+/]+=*$',
      example: 'YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY=',
      description: 'The challenge received from the challenge endpoint.',
    }),
    ios: IosAttestationPayloadSchema,
  },
  {
    description:
      'Request to register device public key for iOS App Attest attestation. This endpoint is iOS-only. Android devices use Play Integrity Standard API tokens sent directly in request headers instead.',
  },
)

export const IosAttestationRegistrationResponseSchema = t.Object(
  {
    keyId: t.String({
      example: 'abc123def456',
      description:
        'The key identifier that was registered. Include this value in subsequent [Create Onramp Mobile Session](#operation/createOnrampMobileSession) requests as `ios.keyId`.',
    }),
    platform: t.Literal('ios', {
      example: 'ios',
      description: 'The mobile platform that was attested (iOS only).',
    }),
    appId: t.String({
      example: 'ABCDE12345.com.example.myapp',
      description:
        'The verified Apple application identifier in `teamID.bundleID` format. This is not a CDP project ID.',
    }),
    attestedAt: t.Date({
      example: '2026-02-03T10:30:00Z',
      description: 'Timestamp when the attestation was performed.',
    }),
  },
  {
    description:
      'Response confirming successful attestation verification and device key registration. The device public key is now stored for validating future assertion signatures.',
  },
)

export const OnrampUserIdTypeSchema = t.Literal('phone_number', {
  example: 'phone_number',
  description:
    'The type of user identifier:\n- `phone_number`: A phone number in E.164 format associated with an onramp user.\n',
})

export const OnrampLimitTypeSchema = t.UnionEnum(['weekly_spending', 'lifetime_transactions'], {
  example: 'weekly_spending',
  description:
    "The type of limit:\n- `weekly_spending`: Rolling 7-day spending limit. The limit applies to the sum of all completed transactions \n  within a sliding 168-hour (7-day) window. As time passes, older transactions naturally expire from the window. \n  $500 is the default limit.\n- `lifetime_transactions`: All-time transaction count limit. Tracks the total number of completed transactions \n  across the user's entire history with no time-based expiration. Once the limit is reached, no further \n  transactions are allowed. 15 is the default limit.\n",
  default: undefined,
})

export const OnrampUserLimitSchema = t.Object(
  {
    limitType: OnrampLimitTypeSchema,
    currency: t.Optional(
      t.String({
        example: 'USD',
        description:
          'The currency of the limit amounts. Only present for spending limits, not for count-based limits.',
      }),
    ),
    limit: t.String({ example: '2500', description: 'The maximum limit value.' }),
    remaining: t.String({
      example: '2000',
      description: 'The remaining amount or count available.',
    }),
  },
  { description: 'A single limit with remaining capacity.' },
)

export const OnrampLimitUpgradeStatusSchema = t.UnionEnum(
  ['unrequested', 'resubmit', 'pending', 'active', 'inactive'],
  {
    example: 'unrequested',
    description:
      'The status of verification:\n- `unrequested`: The limit upgrade has not been submitted.\n- `resubmit`: One or more identity fields must be resubmitted.\n- `pending`: The submitted identity fields are pending review.\n- `active`: The limit upgrade is active.\n- `inactive`: The limit upgrade was rejected and cannot be resubmitted.\n',
    default: undefined,
  },
)

export const OnrampLimitUpgradeIdentityFieldKeySchema = t.UnionEnum(['ssnLast4', 'dateOfBirth'], {
  example: 'ssnLast4',
  description:
    'The identity field key for limit upgrades. These keys correspond to the fields\nin the limits upgrade request:\n- `ssnLast4`: Last 4 digits of the Social Security Number\n- `dateOfBirth`: Date of birth\n',
  default: undefined,
})

export const OnrampLimitUpgradeSchema = t.Object(
  {
    limitType: OnrampLimitTypeSchema,
    maxUpgrade: t.String({
      example: '2500',
      description:
        'The maximum limit value possible after completing the upgrade. Risk factors may impact the actual limit value that takes effect. For `lifetime_transactions`, `2147483647` represents an unlimited number of transactions.',
    }),
  },
  { description: 'Describes a limit value associated with an upgrade.' },
)

export const OnrampLimitUpgradeOptionSchema = t.Object(
  {
    status: OnrampLimitUpgradeStatusSchema,
    fields: t.Array(OnrampLimitUpgradeIdentityFieldKeySchema, {
      example: ['ssnLast4', 'dateOfBirth'],
      description:
        'The identity fields associated with the current status. Contains fields to submit for `unrequested` and `resubmit`, fields pending review for `pending`, and is empty for `active` and `inactive`.',
    }),
    limitUpgrades: t.Array(OnrampLimitUpgradeSchema, {
      example: [
        { limitType: 'weekly_spending', maxUpgrade: '2500' },
        { limitType: 'lifetime_transactions', maxUpgrade: '2147483647' },
      ],
      description: 'The limit values associated with this upgrade.',
    }),
  },
  { description: 'Describes the current status and potential limit changes for a limit upgrade.' },
)

export const OnrampLimitUpgradeInteractionModeSchema = t.UnionEnum(['api', 'embedded'], {
  example: 'api',
  description:
    'The interaction mode for the limit upgrade request:\n- `api`: Submit identity fields directly in the API request.\n- `embedded`: Return a Coinbase-hosted URL where the user enters identity fields.\n',
  default: undefined,
})

export const OnrampLimitUpgradeIdentityFieldsSchema = t.Object(
  {
    ssnLast4: t.Optional(
      t.String({
        example: '5678',
        description: 'Last 4 digits of the Social Security Number (no dashes or spaces).',
      }),
    ),
    dateOfBirth: t.Optional(DateOfBirthSchema),
  },
  {
    example: { ssnLast4: '5678', dateOfBirth: { day: '15', month: '08', year: '1990' } },
    description:
      "Populate the properties that correspond to the `fields` array from the user's `OnrampLimitUpgradeOption`.",
  },
)

export const OnrampLimitUpgradeRequestSchema = t.Object(
  {
    userId: t.String({
      example: '+12055555555',
      description:
        'The user identifier value. For `phone_number` type, this must be in E.164 format.',
    }),
    userIdType: OnrampUserIdTypeSchema,
    interactionMode: t.Optional(OnrampLimitUpgradeInteractionModeSchema),
    fields: t.Optional(OnrampLimitUpgradeIdentityFieldsSchema),
  },
  {
    example: {
      userId: '+12055555555',
      userIdType: 'phone_number',
      fields: { ssnLast4: '5678', dateOfBirth: { day: '15', month: '08', year: '1990' } },
    },
    description: 'Request to request a limits upgrade for a user.',
  },
)

export const OnrampLimitUpgradeEmbeddedResponseSchema = t.Object(
  {
    upgradeUrl: UrlSchema,
    expiresAt: t.Date({
      example: '2026-06-21T00:05:00Z',
      description:
        'The time at which the hosted limit upgrade URL expires. Request a new upgrade URL after this time.',
    }),
  },
  { description: 'A Coinbase-hosted URL for collecting limit upgrade identity fields.' },
)

export const PaymentMethodBaseSchema = t.Object(
  {
    paymentMethodId: PaymentMethodIdSchema,
    active: t.Boolean({
      example: true,
      description: 'Whether the payment method is active and can be used in transfers.',
    }),
    createdAt: t.Date({
      example: '2024-01-15T10:30:00Z',
      description: 'The timestamp when the payment method was created.',
    }),
    updatedAt: t.Date({
      example: '2024-01-15T10:30:00Z',
      description: 'The timestamp when the payment method was last updated.',
    }),
  },
  { description: 'Common properties shared by all payment method types.' },
)

export const FedwireDetailsSchema = t.Object(
  {
    asset: t.String({
      example: 'usd',
      description: 'The asset for this payment method. Always `usd` for Fedwire.',
    }),
    bankName: t.String({ example: 'ALLY BANK', description: 'The name of the bank.' }),
    accountLast4: t.String({
      pattern: '^[0-9]{4}$',
      example: '1234',
      description: 'The last 4 digits of the bank account number.',
    }),
    routingNumber: t.String({
      pattern: '^[0-9]{9}$',
      example: '124003116',
      description: 'The ABA routing number of the bank.',
    }),
  },
  {
    example: {
      asset: 'usd',
      bankName: 'ALLY BANK',
      accountLast4: '1234',
      routingNumber: '124003116',
    },
    description: 'Details specific to Fedwire (domestic USD wire) payment methods.',
  },
)

export const FedwirePaymentMethodSchema = t.Intersect(
  [
    PaymentMethodBaseSchema,
    t.Object({
      paymentRail: t.Literal('fedwire', {
        example: 'fedwire',
        description: 'The payment rail for this payment method.',
      }),
      fedwire: FedwireDetailsSchema,
    }),
  ],
  {
    example: {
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
    title: 'FedwirePaymentMethod',
    description: 'A Fedwire (domestic USD wire) payment method linked to your entity.',
  },
)

export const SwiftDetailsSchema = t.Object(
  {
    asset: t.String({
      example: 'eur',
      description: 'The asset for this payment method (e.g., `eur`, `gbp`).',
    }),
    bankName: t.String({ example: 'Deutsche Bank', description: 'The name of the bank.' }),
    accountLast4: t.String({
      pattern: '^[A-Z0-9]{4}$',
      example: '5678',
      description:
        'The last 4 characters of the account identifier. For IBAN-based accounts (e.g., EU), this is the last 4 characters of the IBAN. For account number-based accounts (e.g., US), this is the last 4 digits of the account number.',
    }),
    ibanLast4: t.Optional(
      t.String({
        pattern: '^[A-Z0-9]{4}$',
        example: '5678',
        description:
          'Deprecated: use `accountLast4` instead. The last 4 characters of the account identifier.',
        deprecated: true,
      }),
    ),
    bic: t.String({
      pattern: '^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$',
      example: 'DEUTDEFF',
      description: 'The Bank Identifier Code (BIC) / SWIFT code.',
    }),
  },
  {
    example: {
      asset: 'eur',
      bankName: 'Deutsche Bank',
      accountLast4: '5678',
      ibanLast4: '5678',
      bic: 'DEUTDEFF',
    },
    description: 'Details specific to SWIFT (international wire) payment methods.',
  },
)

export const SwiftPaymentMethodSchema = t.Intersect(
  [
    PaymentMethodBaseSchema,
    t.Object({
      paymentRail: t.Literal('swift', {
        example: 'swift',
        description: 'The payment rail for this payment method.',
      }),
      swift: SwiftDetailsSchema,
    }),
  ],
  {
    example: {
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
    title: 'SwiftPaymentMethod',
    description: 'A SWIFT (international wire) payment method linked to your entity.',
  },
)

export const SepaDetailsSchema = t.Object(
  {
    asset: t.String({
      example: 'eur',
      description: 'The asset for this payment method. Always `eur` for SEPA.',
    }),
    bankName: t.String({ example: 'ING Bank', description: 'The name of the bank.' }),
    ibanLast4: t.String({
      pattern: '^[A-Z0-9]{4}$',
      example: '4300',
      description: 'The last 4 characters of the IBAN.',
    }),
    bic: t.String({
      pattern: '^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$',
      example: 'INGBNL2A',
      description: 'The Bank Identifier Code (BIC) / SWIFT code.',
    }),
  },
  {
    example: { asset: 'eur', bankName: 'ING Bank', ibanLast4: '4300', bic: 'INGBNL2A' },
    description: 'Details specific to SEPA (Single Euro Payments Area) payment methods.',
  },
)

export const SepaPaymentMethodSchema = t.Intersect(
  [
    PaymentMethodBaseSchema,
    t.Object({
      paymentRail: t.Literal('sepa', {
        example: 'sepa',
        description: 'The payment rail for this payment method.',
      }),
      sepa: SepaDetailsSchema,
    }),
  ],
  {
    example: {
      paymentMethodId: 'paymentMethod_abc12345-6789-0abc-def0-123456789abc',
      paymentRail: 'sepa',
      active: true,
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      sepa: { asset: 'eur', bankName: 'ING Bank', ibanLast4: '4300', bic: 'INGBNL2A' },
    },
    title: 'SepaPaymentMethod',
    description: 'A SEPA (Single Euro Payments Area) payment method linked to your entity.',
  },
)

export const PaymentMethodsPaymentMethodSchema = t.Union(
  [FedwirePaymentMethodSchema, SwiftPaymentMethodSchema, SepaPaymentMethodSchema],
  {
    description:
      'A payment method linked to your entity. Payment methods represent external financial instruments that can be used as a target for transfers.\n\nThe `paymentRail` field indicates which type-specific details object is present. Type-specific fields are nested under a key matching the rail name (e.g., `fedwire`, `swift`).',
  },
)

export const OnchainActivityEventParametersSchema = t.Record(t.String(), t.String(), {
  example: {
    from: '0xF33a96b5932D9E9B9A0eDA447AbD8C9d48d2e0c8',
    to: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
    value: '474891138228179365',
  },
  description:
    'Decoded event parameters from the contract event. Keys correspond to the named arguments in the event signature (e.g., `from`, `to`, `value` for an ERC-20 `Transfer`). Values are returned as strings to preserve precision for large integers and to avoid loss for address types. The exact set of keys depends on the contract event.',
})

export const OnchainActivityDetectedEventSchema = t.Object(
  {
    block_number: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 46218191,
      description: 'The block number containing the transaction that emitted the event.',
    }),
    contract_address: t.String({
      example: '0x940181a94A35A4569E4529A3CDfB74e38FD98631',
      description: 'The contract address that emitted the event.',
    }),
    event_name: t.String({
      example: 'Transfer',
      description: 'The name of the decoded contract event.',
    }),
    event_signature: t.String({
      example: 'Transfer(address,address,uint256)',
      description:
        'The canonical event signature used to decode the log, including parameter types (e.g., `Transfer(address,address,uint256)`).',
    }),
    log_index: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 29,
      description: 'The zero-based index of the log within the transaction.',
    }),
    network: t.String({
      example: 'base-mainnet',
      description: 'The blockchain network where the activity was detected.',
    }),
    parameters: OnchainActivityEventParametersSchema,
    timestamp: t.Date({
      example: '2026-05-19T21:22:10Z',
      description: 'The block timestamp of the transaction (ISO 8601 format).',
    }),
    transaction_from: t.String({
      example: '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD',
      description: 'The address that initiated the transaction (the transaction sender).',
    }),
    transaction_hash: t.String({
      example: '0xa58e4471bcce875b1ea49cc0864a620d3a484b9b7c1b0b4fd18ce83f5b30e5e0',
      description: 'The hash of the transaction that emitted the event.',
    }),
    transaction_to: t.String({
      example: '0x61040E143A77F165Ba44543AF4A079F2C809D14b',
      description: 'The address the transaction was sent to (typically a contract address).',
    }),
  },
  {
    example: {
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
    description:
      'The payload delivered when onchain activity matching your subscription filters is detected. Each event corresponds to a single decoded contract log emitted onchain. The set of keys in `parameters` varies by the contract event being decoded (e.g., `Transfer(address,address,uint256)`).',
  },
)

export const OnchainActivityEventDataSchema = t.Object(
  {
    network: t.String({
      example: 'base-mainnet',
      description: 'The blockchain network where the activity was detected.',
    }),
    blockNumber: t.Optional(
      t.String({
        example: '12345678',
        description: 'The block number containing the transaction.',
      }),
    ),
    blockTimestamp: t.Optional(
      t.Date({ example: '2025-06-01T11:59:55Z', description: 'The timestamp of the block.' }),
    ),
    transactionHash: t.String({
      example: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
      description: 'The transaction hash of the detected activity.',
    }),
    logIndex: t.Optional(
      t.String({ example: '0', description: 'The log index within the transaction.' }),
    ),
    contractAddress: t.Optional(
      t.String({
        example: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        description: 'The contract address that emitted the event.',
      }),
    ),
    eventName: t.Optional(
      t.String({ example: 'Transfer', description: 'The name of the decoded contract event.' }),
    ),
  },
  {
    example: {
      network: 'base-mainnet',
      blockNumber: '12345678',
      blockTimestamp: '2025-06-01T11:59:55Z',
      transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
      logIndex: '0',
      contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
      eventName: 'Transfer',
    },
    description:
      'Decoded blockchain event data for the wallet activity webhook. The exact fields depend on the type of onchain activity detected. Common fields include network, block info, and transaction hash. Additional fields are event-specific (e.g., `from`, `to`, `value` for transfers).',
  },
)

export const WalletActivityEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
    }),
    timestamp: t.Date({
      example: '2025-06-01T12:00:00Z',
      description: 'When this event occurred (ISO 8601 format).',
    }),
    data: OnchainActivityEventDataSchema,
  },
  { description: 'Common fields included in every wallet activity webhook event payload.' },
)

export const WalletActivityDetectedEventSchema = t.Intersect([
  WalletActivityEventBaseSchema,
  t.Object({
    eventType: t.Literal('wallet.activity.detected', {
      example: 'wallet.activity.detected',
      description: 'The type of webhook event.',
    }),
  }),
])

export const WalletActivityMultiEventSchema = t.Intersect([
  WalletActivityEventBaseSchema,
  t.Object({
    eventType: t.Literal('wallet.activity.multi', {
      example: 'wallet.activity.multi',
      description: 'The type of webhook event.',
    }),
  }),
])

export const WalletEvmTransactionCreatedPayloadSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    created_at: t.Date({
      example: '2025-06-01T10:00:00Z',
      description: 'When the transaction was created (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.created` on EVM networks. Includes the originating `address`.',
  },
)

export const WalletApiKeyEventPayloadSchema = t.Not(t.Union([t.Unknown(), t.Unknown()]), {
  description:
    'Payload for API Key Wallet events. These events carry no end-user payload fields, so neither `user_id` nor `delegation_id` is present.',
})

export const WalletSolanaTransactionCreatedPayloadSchema = t.Not(t.Unknown(), {
  description:
    'Payload for `wallet.transaction.created` on Solana. Solana transaction events do not include an `address`.',
})

export const WalletUserEventPayloadSchema = t.Not(t.Unknown(), {
  description:
    'Payload for User Wallet events. The wallet is owned by an end user, identified by `user_id`. User Wallet actions do not include `delegation_id`.',
})

export const WalletDelegatedEventPayloadSchema = t.Object(
  {
    user_id: t.String({
      example: 'user_12345',
      description: 'The user ID that owns the User Wallet.',
    }),
    delegation_id: t.String({
      example: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The delegation grant ID used to authorize the action.',
    }),
  },
  {
    description:
      'Payload for delegated User Wallet events, where a User Wallet action was authorized via a delegation grant. Includes `user_id` and the `delegation_id` of the active grant.',
  },
)

export const WalletTransactionCreatedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmTransactionCreatedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionCreatedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionCreatedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionCreatedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionCreatedPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect([WalletSolanaTransactionCreatedPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, Solana)',
    }),
  ],
  {
    description:
      'Delivered when a transaction is created. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const WalletEvmSigningPayloadSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    signed_at: t.Date({
      example: '2025-06-01T10:01:00Z',
      description: 'When the signing occurred (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for EVM wallet signing events. Carries the EVM signing `address` and timestamp; no network or transaction identifier.',
  },
)

export const WalletSolanaSigningPayloadSchema = t.Object(
  {
    address: BlockchainAddressSchema,
    signed_at: t.Date({
      example: '2025-06-01T10:01:00Z',
      description: 'When the signing occurred (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for Solana wallet signing events. Carries the Solana signing `address` and timestamp; no network or transaction identifier.',
  },
)

export const WalletTransactionSignedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, Solana)',
    }),
  ],
  {
    description:
      'Delivered when a transaction is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const WalletEvmTransactionBroadcastPayloadSchema = t.Object(
  {
    transaction_hash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The onchain transaction hash.',
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    broadcast_at: t.Date({
      example: '2025-06-01T10:02:00Z',
      description: 'When the transaction was broadcast (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.broadcast` on EVM networks. Includes `transaction_hash` and `address`.',
  },
)

export const WalletSolanaTransactionBroadcastPayloadSchema = t.Object(
  {
    transaction_signature: t.String({
      example:
        '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
      description: 'The Solana transaction signature.',
    }),
    network: NetworkSchema,
    broadcast_at: t.Date({
      example: '2025-06-01T10:02:00Z',
      description: 'When the transaction was broadcast (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.broadcast` on Solana. Includes `transaction_signature` and omits `address`.',
  },
)

export const WalletTransactionBroadcastEventSchema = t.Union(
  [
    t.Intersect([WalletEvmTransactionBroadcastPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionBroadcastPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionBroadcastPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionBroadcastPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionBroadcastPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect(
      [WalletSolanaTransactionBroadcastPayloadSchema, WalletDelegatedEventPayloadSchema],
      { title: 'User Wallet (Delegated Signing, Solana)' },
    ),
  ],
  {
    description:
      'Delivered when a transaction is broadcast to the network. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const WalletTransactionReplacedPayloadSchema = t.Object(
  {
    transaction_hash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The onchain transaction hash of the replaced transaction.',
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    replaced_at: t.Date({
      example: '2025-06-01T10:03:00Z',
      description: 'When the transaction was replaced (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.replaced`. EVM-only; Solana transactions are not replaceable.',
  },
)

export const WalletTransactionReplacedEventSchema = t.Union(
  [
    t.Intersect([WalletTransactionReplacedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet',
    }),
    t.Intersect([WalletTransactionReplacedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet',
    }),
    t.Intersect([WalletTransactionReplacedPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing)',
    }),
  ],
  {
    description:
      'Delivered when a pending transaction is replaced (e.g. a fee bump). EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  },
)

export const WalletTransactionPendingPayloadSchema = t.Object(
  {
    transaction_hash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The onchain transaction hash.',
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    pending_since: t.Date({
      example: '2025-06-01T10:04:00Z',
      description: 'When the transaction entered the pending state (ISO 8601 format).',
    }),
    max_fee_per_gas: t.String({
      example: '30000000000',
      description: 'EIP-1559 max fee per gas in wei.',
    }),
    max_priority_fee_per_gas: t.String({
      example: '1500000000',
      description: 'EIP-1559 max priority fee per gas in wei.',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.pending`. EVM-only. EIP-1559 fee fields are included.',
  },
)

export const WalletTransactionPendingEventSchema = t.Union(
  [
    t.Intersect([WalletTransactionPendingPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet',
    }),
    t.Intersect([WalletTransactionPendingPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet',
    }),
    t.Intersect([WalletTransactionPendingPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing)',
    }),
  ],
  {
    description:
      'Delivered when a transaction enters the pending state. EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  },
)

export const WalletEvmTransactionConfirmedPayloadSchema = t.Object(
  {
    transaction_hash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The onchain transaction hash.',
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    confirmed_at: t.Date({
      example: '2025-06-01T10:05:00Z',
      description: 'When the transaction was confirmed (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.confirmed` on EVM networks. Includes `transaction_hash` and `address`.',
  },
)

export const WalletSolanaTransactionConfirmedPayloadSchema = t.Object(
  {
    transaction_signature: t.String({
      example:
        '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
      description: 'The Solana transaction signature.',
    }),
    network: NetworkSchema,
    confirmed_at: t.Date({
      example: '2025-06-01T10:05:00Z',
      description: 'When the transaction was confirmed (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.confirmed` on Solana. Includes `transaction_signature` and omits `address`.',
  },
)

export const WalletTransactionConfirmedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmTransactionConfirmedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionConfirmedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionConfirmedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionConfirmedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionConfirmedPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect(
      [WalletSolanaTransactionConfirmedPayloadSchema, WalletDelegatedEventPayloadSchema],
      { title: 'User Wallet (Delegated Signing, Solana)' },
    ),
  ],
  {
    description:
      'Delivered when a transaction is confirmed onchain. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const WalletEvmTransactionFailedPayloadSchema = t.Object(
  {
    transaction_hash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The onchain transaction hash.',
    }),
    address: BlockchainAddressSchema,
    network: NetworkSchema,
    failed_at: t.Date({
      example: '2025-06-01T10:06:00Z',
      description: 'When the transaction failed (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.failed` on EVM networks. Includes `transaction_hash` and `address`.',
  },
)

export const WalletSolanaTransactionFailedPayloadSchema = t.Object(
  {
    transaction_signature: t.String({
      example:
        '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
      description: 'The Solana transaction signature.',
    }),
    network: NetworkSchema,
    failed_at: t.Date({
      example: '2025-06-01T10:06:00Z',
      description: 'When the transaction failed (ISO 8601 format).',
    }),
  },
  {
    description:
      'Payload for `wallet.transaction.failed` on Solana. Includes `transaction_signature` and omits `address`.',
  },
)

export const WalletTransactionFailedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmTransactionFailedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionFailedPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionFailedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaTransactionFailedPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmTransactionFailedPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect([WalletSolanaTransactionFailedPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, Solana)',
    }),
  ],
  {
    description:
      'Delivered when a transaction fails. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const WalletDelegationCreatedEventSchema = t.Object(
  {
    delegation_id: t.String({
      example: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The unique identifier for the delegation grant.',
    }),
    user_id: t.String({
      example: 'user_12345',
      description: 'The user ID that owns the delegation.',
    }),
    expires_at: t.Date({
      example: '2025-07-01T10:00:00Z',
      description: 'When the delegation expires (ISO 8601 format).',
    }),
    created_at: t.Date({
      example: '2025-06-01T10:00:00Z',
      description: 'When the delegation was created (ISO 8601 format).',
    }),
  },
  {
    example: {
      delegation_id: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      user_id: 'user_12345',
      expires_at: '2025-07-01T10:00:00Z',
      created_at: '2025-06-01T10:00:00Z',
    },
    description: 'Delivered when a delegation grant is created for a User Wallet.',
  },
)

export const WalletDelegationRevokedEventSchema = t.Object(
  {
    delegation_id: t.String({
      example: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The unique identifier for the delegation grant.',
    }),
    user_id: t.String({
      example: 'user_12345',
      description: 'The user ID that owns the delegation.',
    }),
    revoked_at: t.Date({
      example: '2025-06-01T11:00:00Z',
      description: 'When the delegation was revoked (ISO 8601 format).',
    }),
  },
  {
    example: {
      delegation_id: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      user_id: 'user_12345',
      revoked_at: '2025-06-01T11:00:00Z',
    },
    description: 'Delivered when a delegation grant is revoked.',
  },
)

export const WalletTypedDataSignedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing)',
    }),
  ],
  {
    description:
      'Delivered when EIP-712 typed data is signed. EVM-only. Uses the EVM signing payload. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  },
)

export const WalletMessageSignedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, Solana)',
    }),
  ],
  {
    description:
      'Delivered when a message is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const WalletHashSignedEventSchema = t.Union(
  [
    t.Intersect([WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema], {
      title: 'API Key Wallet (Solana)',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema], {
      title: 'User Wallet (Solana)',
    }),
    t.Intersect([WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, EVM)',
    }),
    t.Intersect([WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema], {
      title: 'User Wallet (Delegated Signing, Solana)',
    }),
  ],
  {
    description:
      'Delivered when a raw hash is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  },
)

export const PaymentsTransfersEventBaseSchema = t.Object(
  {
    eventID: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
    }),
    eventType: t.String({
      example: 'payments.transfers.completed',
      description: 'The type of webhook event.',
    }),
    timestamp: t.Date({
      example: '2026-01-01T00:05:00Z',
      description:
        'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
    }),
    data: TransferSchema,
  },
  {
    description:
      'Common envelope fields included in every payments transfers webhook event payload.',
  },
)

export const PaymentsTransfersQuotedEventSchema = t.Intersect([
  PaymentsTransfersEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.transfers.quoted', {
      example: 'payments.transfers.quoted',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsTransfersProcessingEventSchema = t.Intersect([
  PaymentsTransfersEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.transfers.processing', {
      example: 'payments.transfers.processing',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsTransfersCompletedEventSchema = t.Intersect([
  PaymentsTransfersEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.transfers.completed', {
      example: 'payments.transfers.completed',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsTransfersFailedEventSchema = t.Intersect(
  [
    PaymentsTransfersEventBaseSchema,
    t.Object({
      eventType: t.Literal('payments.transfers.failed', {
        example: 'payments.transfers.failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const PaymentsTransfersExpiredEventSchema = t.Intersect([
  PaymentsTransfersEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.transfers.expired', {
      example: 'payments.transfers.expired',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsTransfersTravelRuleIncompleteEventSchema = t.Intersect([
  PaymentsTransfersEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.transfers.travel_rule_incomplete', {
      example: 'payments.transfers.travel_rule_incomplete',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsTransfersTravelRuleCompletedEventSchema = t.Intersect([
  PaymentsTransfersEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.transfers.travel_rule_completed', {
      example: 'payments.transfers.travel_rule_completed',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsDepositDestinationsEventDataSchema = t.Object(
  { depositDestinationId: DepositDestinationIdSchema },
  {
    additionalProperties: false,
    example: { depositDestinationId: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' },
    description:
      'The ID of the deposit destination associated with this event. Use the ID to retrieve the full destination details.',
  },
)

export const PaymentsDepositDestinationsEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-42d3-a456-426614174000',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
    }),
    eventType: t.String({
      example: 'payments.deposit_destinations.initiated',
      description: 'The type of webhook event.',
    }),
    timestamp: t.Date({
      example: '2026-01-01T00:05:00Z',
      description:
        'The UTC ISO 8601 timestamp at which the underlying lifecycle transition occurred, not the time at which this webhook was delivered.',
    }),
    data: PaymentsDepositDestinationsEventDataSchema,
  },
  {
    description:
      'Common envelope fields included in every payments deposit destinations webhook event payload.',
  },
)

export const PaymentsDepositDestinationsInitiatedEventSchema = t.Intersect([
  PaymentsDepositDestinationsEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.deposit_destinations.initiated', {
      example: 'payments.deposit_destinations.initiated',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsDepositDestinationsActivatedEventSchema = t.Intersect([
  PaymentsDepositDestinationsEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.deposit_destinations.activated', {
      example: 'payments.deposit_destinations.activated',
      description: 'The type of webhook event.',
    }),
  }),
])

export const PaymentsDepositDestinationsDeactivatedEventSchema = t.Intersect([
  PaymentsDepositDestinationsEventBaseSchema,
  t.Object({
    eventType: t.Literal('payments.deposit_destinations.deactivated', {
      example: 'payments.deposit_destinations.deactivated',
      description: 'The type of webhook event.',
    }),
  }),
])

export const MoneyAmountSchema = t.Object(
  {
    currency: t.String({
      example: 'USD',
      description: 'Currency code (e.g., "USD", "USDC", "ETH").',
    }),
    value: t.String({ example: '100.00', description: 'The amount as a string.' }),
  },
  { example: { currency: 'USD', value: '5.00' }, description: 'A monetary amount with currency.' },
)

export const OnrampTransactionPayloadSchema = t.Object(
  {
    eventType: t.String({
      example: 'onramp.transaction.updated',
      description: 'The webhook event type.',
    }),
    transactionId: t.String({
      example: '1f087a54-ff1f-62e8-9f85-aa77ac0499a5',
      description: 'Unique transaction identifier.',
    }),
    status: t.UnionEnum(
      [
        'ONRAMP_TRANSACTION_STATUS_UNSPECIFIED',
        'ONRAMP_TRANSACTION_STATUS_CREATED',
        'ONRAMP_TRANSACTION_STATUS_IN_PROGRESS',
        'ONRAMP_TRANSACTION_STATUS_SUCCESS',
        'ONRAMP_TRANSACTION_STATUS_FAILED',
        'ONRAMP_TRANSACTION_STATUS_AWAITING_AUTH',
        'ONRAMP_TRANSACTION_STATUS_AWAITING_PAYMENT',
      ],
      {
        example: 'ONRAMP_TRANSACTION_STATUS_IN_PROGRESS',
        description: 'Current status of the transaction.',
        default: undefined,
      },
    ),
    purchaseCurrency: t.Optional(
      t.String({
        example: 'USDC',
        description: 'The crypto currency purchased (e.g., "USDC", "ETH").',
      }),
    ),
    purchaseNetwork: t.Optional(
      t.String({
        example: 'ethereum',
        description: 'The blockchain network for the purchase (e.g., "ethereum", "base").',
      }),
    ),
    purchaseAmount: t.Optional(MoneyAmountSchema),
    paymentTotal: t.Optional(MoneyAmountSchema),
    paymentTotalUsd: t.Optional(MoneyAmountSchema),
    paymentSubtotal: t.Optional(MoneyAmountSchema),
    coinbaseFee: t.Optional(MoneyAmountSchema),
    networkFee: t.Optional(MoneyAmountSchema),
    exchangeRate: t.Optional(MoneyAmountSchema),
    txHash: t.Optional(
      t.String({
        example: '0x',
        description: 'The onchain transaction hash of the send (0x-prefixed for EVM).',
      }),
    ),
    createdAt: t.Optional(
      t.Date({ example: '2025-09-02T02:34:13Z', description: 'When the transaction was created.' }),
    ),
    completedAt: t.Optional(
      t.Date({
        example: '0001-01-01T00:00:00Z',
        description: 'When the transaction completed (uses send_started_at for early success).',
      }),
    ),
    country: t.Optional(t.String({ example: 'US', description: "The user's country code." })),
    userId: t.Optional(
      t.String({
        example: '4132b63ee21128686458155b28570289',
        description: 'Hashed user identifier (entity hash for guest, user ID for authed).',
      }),
    ),
    paymentMethod: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'CARD',
          'ACH_BANK_ACCOUNT',
          'APPLE_PAY',
          'FIAT_WALLET',
          'CRYPTO_ACCOUNT',
          'GUEST_CHECKOUT_CARD',
          'PAYPAL',
          'RTP',
          'GUEST_CHECKOUT_APPLE_PAY',
          'GUEST_CHECKOUT_GOOGLE_PAY',
        ],
        { example: 'CARD', description: 'The payment method used.', default: undefined },
      ),
    ),
    walletAddress: t.Optional(
      t.String({
        example: '0xe0512E358C347cc2b1A42d057065CE642068b7Ba',
        description: 'The destination wallet address.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'ONRAMP_TRANSACTION_TYPE_UNSPECIFIED',
          'ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND',
          'ONRAMP_TRANSACTION_TYPE_SEND',
        ],
        {
          example: 'ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND',
          description: 'The type of onramp transaction.',
          default: undefined,
        },
      ),
    ),
    userType: t.Optional(
      t.UnionEnum(['USER_TYPE_UNSPECIFIED', 'USER_TYPE_AUTHED', 'USER_TYPE_GUEST'], {
        example: 'USER_TYPE_GUEST',
        description: 'Whether the user is authed or guest.',
        default: undefined,
      }),
    ),
    partnerUserRef: t.Optional(
      t.String({
        example: 'example_user_ref',
        description: 'The partnerUserId provided when initializing the onramp session.',
      }),
    ),
    contractAddress: t.Optional(
      t.String({
        example: '',
        description: 'The token contract address (populated when asset metadata is available).',
      }),
    ),
    failureReason: t.Optional(
      t.UnionEnum(
        ['FAILURE_REASON_UNSPECIFIED', 'FAILURE_REASON_BUY_FAILED', 'FAILURE_REASON_SEND_FAILED'],
        {
          example: 'FAILURE_REASON_UNSPECIFIED',
          description: 'The reason for failure (if applicable).',
          default: undefined,
        },
      ),
    ),
    endPartnerName: t.Optional(
      t.String({ example: '', description: 'The name of the developer app.' }),
    ),
    errorCode: t.Optional(
      t.String({
        example: 'ERROR_CODE_UNSPECIFIED',
        description: 'Error code for the transaction failure (if applicable).',
      }),
    ),
    partnerId: t.Optional(
      t.String({
        example: '1f1c19e8-d0e9-6443-b706-92a4d033d043',
        description:
          'The Onramp-issued identifier of the end partner this transaction was scoped to via the X-Onramp-Partner-Id header on the session that initiated it. Only present for transactions created by an aggregator on behalf of a registered end partner.',
      }),
    ),
  },
  {
    description:
      'Webhook payload for standard onramp transactions (guest checkout and authed flow). Serialized from the OnrampTransaction proto via protojson with eventType appended.',
  },
)

export const OrderFeeSchema = t.Object(
  {
    feeType: t.Optional(
      t.UnionEnum(['FEE_TYPE_UNSPECIFIED', 'FEE_TYPE_NETWORK', 'FEE_TYPE_EXCHANGE'], {
        example: 'FEE_TYPE_NETWORK',
        description: 'The type of fee.',
        default: undefined,
      }),
    ),
    feeAmount: t.Optional(t.String({ example: '0.5', description: 'The amount of the fee.' })),
    feeCurrency: t.Optional(t.String({ example: 'USD', description: 'The currency of the fee.' })),
  },
  { description: 'A fee associated with a Headless Onramp API order.' },
)

export const OnrampOrderPayloadSchema = t.Object(
  {
    eventType: t.String({
      example: 'onramp.transaction.success',
      description: 'The webhook event type.',
    }),
    orderId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique order identifier.',
    }),
    paymentTotal: t.Optional(
      t.String({ example: '100.75', description: 'The total fiat amount paid.' }),
    ),
    paymentSubtotal: t.Optional(
      t.String({
        example: '100',
        description: 'The fiat amount converted to crypto (excluding fees).',
      }),
    ),
    paymentCurrency: t.Optional(
      t.String({ example: 'USD', description: 'The fiat currency used for payment.' }),
    ),
    paymentMethod: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'CARD',
          'ACH_BANK_ACCOUNT',
          'APPLE_PAY',
          'FIAT_WALLET',
          'CRYPTO_ACCOUNT',
          'GUEST_CHECKOUT_CARD',
          'PAYPAL',
          'RTP',
          'GUEST_CHECKOUT_APPLE_PAY',
          'GUEST_CHECKOUT_GOOGLE_PAY',
        ],
        {
          example: 'GUEST_CHECKOUT_APPLE_PAY',
          description: 'The payment method used.',
          default: undefined,
        },
      ),
    ),
    purchaseAmount: t.Optional(
      t.String({ example: '100.000000', description: 'The amount of crypto purchased.' }),
    ),
    purchaseCurrency: t.Optional(
      t.String({ example: 'USDC', description: 'The crypto currency purchased.' }),
    ),
    fees: t.Optional(
      t.Array(OrderFeeSchema, {
        example: [
          { feeType: 'FEE_TYPE_NETWORK', feeAmount: '0.5', feeCurrency: 'USD' },
          { feeType: 'FEE_TYPE_EXCHANGE', feeAmount: '0.25', feeCurrency: 'USD' },
        ],
        description: 'Breakdown of fees for the order.',
      }),
    ),
    exchangeRate: t.Optional(
      t.String({ example: '1', description: 'The exchange rate used for conversion.' }),
    ),
    destinationAddress: t.Optional(
      t.String({
        example: '0x1234567890abcdef1234567890abcdef12345678',
        description: 'The destination wallet address.',
      }),
    ),
    destinationNetwork: t.Optional(
      t.String({ example: 'base', description: 'The blockchain network for delivery.' }),
    ),
    status: t.UnionEnum(
      [
        'ONRAMP_ORDER_STATUS_UNSPECIFIED',
        'ONRAMP_ORDER_STATUS_PENDING_AUTH',
        'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION',
        'ONRAMP_ORDER_STATUS_PENDING_PAYMENT',
        'ONRAMP_ORDER_STATUS_PROCESSING',
        'ONRAMP_ORDER_STATUS_COMPLETED',
        'ONRAMP_ORDER_STATUS_FAILED',
      ],
      {
        example: 'ONRAMP_ORDER_STATUS_COMPLETED',
        description: 'The status of the order.',
        default: undefined,
      },
    ),
    txHash: t.Optional(
      t.String({
        example: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
        description: 'The onchain transaction hash (available once crypto is sent).',
      }),
    ),
    createdAt: t.Optional(
      t.Date({ example: '2025-09-10T10:30:00Z', description: 'When the order was created.' }),
    ),
    updatedAt: t.Optional(
      t.Date({ example: '2025-09-10T10:35:00Z', description: 'When the order was last updated.' }),
    ),
    partnerUserRef: t.Optional(
      t.String({ example: 'example_user_ref', description: 'The partner user reference ID.' }),
    ),
    partnerId: t.Optional(
      t.String({
        example: '1f1c19e8-d0e9-6443-b706-92a4d033d043',
        description:
          'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
      }),
    ),
  },
  {
    description:
      'Webhook payload for Headless Onramp API orders (Apple Pay / Google Pay). Serialized from the OnrampOrder proto via protojson with eventType appended.',
  },
)

export const OnrampTransactionEventSchema = t.Union(
  [OnrampTransactionPayloadSchema, OnrampOrderPayloadSchema],
  {
    description:
      'Webhook payload for all onramp transaction events (created, updated, success, failed). Shape depends on transaction type — standard flow (guest checkout / authorized) uses OnrampTransactionPayload, Headless API (Apple Pay / Google Pay) uses OnrampOrderPayload. Distinguish by presence of `orderId` (Headless) vs `transactionId` (standard).',
  },
)

export const OnrampTransactionCreatedEventSchema = OnrampTransactionEventSchema

export const OnrampTransactionUpdatedEventSchema = OnrampTransactionEventSchema

export const OnrampTransactionSuccessEventSchema = OnrampTransactionEventSchema

export const OnrampTransactionFailedEventSchema = OnrampTransactionEventSchema

export const OfframpTransactionPayloadSchema = t.Object(
  {
    eventType: t.String({
      example: 'offramp.transaction.updated',
      description: 'The webhook event type.',
    }),
    transactionId: t.String({
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description: 'Unique transaction identifier.',
    }),
    status: t.UnionEnum(
      [
        'TRANSACTION_STATUS_UNSPECIFIED',
        'TRANSACTION_STATUS_CREATED',
        'TRANSACTION_STATUS_EXPIRED',
        'TRANSACTION_STATUS_STARTED',
        'TRANSACTION_STATUS_SUCCESS',
        'TRANSACTION_STATUS_FAILED',
      ],
      {
        example: 'TRANSACTION_STATUS_STARTED',
        description: 'Current status of the offramp transaction.',
        default: undefined,
      },
    ),
    asset: t.Optional(
      t.String({
        example: 'ETH',
        description: 'The crypto currency being sold (e.g., "ETH", "USDC").',
      }),
    ),
    network: t.Optional(
      t.String({
        example: 'ethereum',
        description: 'The blockchain network (e.g., "ethereum", "base").',
      }),
    ),
    sellAmount: t.Optional(MoneyAmountSchema),
    total: t.Optional(MoneyAmountSchema),
    minimumTotal: t.Optional(MoneyAmountSchema),
    subtotal: t.Optional(MoneyAmountSchema),
    coinbaseFee: t.Optional(MoneyAmountSchema),
    exchangeRate: t.Optional(MoneyAmountSchema),
    unitPrice: t.Optional(MoneyAmountSchema),
    fromAddress: t.Optional(
      t.String({
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description: 'The address crypto was received from.',
      }),
    ),
    toAddress: t.Optional(
      t.String({
        example: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        description: 'The address crypto was sent to (Coinbase deposit address).',
      }),
    ),
    createdAt: t.Optional(
      t.Date({ example: '2025-09-02T02:34:13Z', description: 'When the transaction was created.' }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2025-09-02T02:40:00Z',
        description: 'When the transaction was last updated.',
      }),
    ),
    txHash: t.Optional(
      t.String({
        example: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
        description: 'The onchain transaction hash of the crypto send.',
      }),
    ),
    redirectUrl: t.Optional(
      t.String({
        example: 'https://partner.com/offramp/complete',
        description: 'The URL the user was redirected to after confirming the offramp.',
      }),
    ),
    paymentMethod: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'CARD',
          'ACH_BANK_ACCOUNT',
          'APPLE_PAY',
          'FIAT_WALLET',
          'CRYPTO_ACCOUNT',
          'GUEST_CHECKOUT_CARD',
          'PAYPAL',
          'RTP',
          'GUEST_CHECKOUT_APPLE_PAY',
          'GUEST_CHECKOUT_GOOGLE_PAY',
        ],
        {
          example: 'ACH_BANK_ACCOUNT',
          description: 'The payment method type used for cashout.',
          default: undefined,
        },
      ),
    ),
    partnerUserRef: t.Optional(
      t.String({
        example: 'example_user_ref',
        description: 'The partnerUserId provided when initializing the offramp session.',
      }),
    ),
  },
  {
    description:
      'Webhook payload for offramp transactions. Serialized from the OfframpTransaction proto via protojson with eventType appended.',
  },
)

export const OfframpTransactionCreatedEventSchema = OfframpTransactionPayloadSchema

export const OfframpTransactionUpdatedEventSchema = OfframpTransactionPayloadSchema

export const OfframpTransactionSuccessEventSchema = OfframpTransactionPayloadSchema

export const OfframpTransactionFailedEventSchema = OfframpTransactionPayloadSchema

export const PaymentSessionSummarySchema = t.Object(
  {
    paymentSessionId: PaymentSessionIdSchema,
    entityId: t.String({
      example: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the entity that owns the payment session.',
    }),
    amount: t.String({
      example: '1.00',
      description: 'A decimal representation of the payment amount, denominated in `asset`.',
    }),
    asset: AssetSchema,
    source: t.Optional(PaymentSessionSourceSchema),
    target: PaymentSessionTargetSchema,
    autoCapture: t.Boolean({
      example: false,
      description:
        'When true, a capture is automatically created after a successful authorization.',
    }),
    expiries: PaymentExpiriesSchema,
    status: PaymentSessionStatusSchema,
    balances: PaymentSessionBalancesSchema,
    externalReferenceId: t.Optional(
      t.String({
        maxLength: 256,
        example: 'merchant-order-abc123',
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
      }),
    ),
    customerDisplay: t.Optional(CustomerDisplaySchema),
    metadata: t.Optional(MetadataSchema),
    createdAt: t.Date({
      example: '2025-06-15T12:00:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the payment session was created.',
    }),
    updatedAt: t.Date({
      example: '2025-06-15T12:05:00.000Z',
      description: 'The UTC ISO 8601 timestamp at which the payment session was last updated.',
    }),
  },
  {
    example: {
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
    description:
      'A summary of the payment session included in webhook payloads. Contains the session identity, amount, asset, payer and recipient information, execution behavior, expiry deadlines, current status, running balance totals, and any metadata originally provided when the session was created.',
  },
)

export const PaymentSessionEventDataSchema = t.Object(
  {
    paymentSession: PaymentSessionSummarySchema,
    authorization: t.Optional(
      t.Object(
        {
          authorizationId: AuthorizationIdSchema,
          status: PaymentActionStatusSchema,
          amount: t.String({
            example: '1.00',
            description:
              "A decimal representation of the authorized amount, denominated in the session's `asset`.",
          }),
          externalReferenceId: t.Optional(ExternalReferenceIdSchema),
          customerDisplay: t.Optional(OperationCustomerDisplaySchema),
          error: t.Optional(PaymentErrorSchema),
          onchainTransactions: t.Optional(
            t.Array(OnchainTransactionSchema, {
              example: [
                {
                  transactionHash:
                    '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                  network: 'base',
                },
              ],
              description: 'The onchain transactions associated with this authorization.',
            }),
          ),
          metadata: t.Optional(MetadataSchema),
          source: t.Optional(PaymentSessionSourceSchema),
          createdAt: t.Date({
            example: '2025-06-15T12:00:30.000Z',
            description: 'The UTC ISO 8601 timestamp at which the authorization was created.',
          }),
          updatedAt: t.Date({
            example: '2025-06-15T12:01:00.000Z',
            description: 'The UTC ISO 8601 timestamp at which the authorization was last updated.',
          }),
        },
        {
          example: {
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
          description:
            'Present when the event was triggered by an authorization status transition (`pending`, `succeeded`, or `failed`).',
        },
      ),
    ),
    capture: t.Optional(
      t.Object(
        {
          captureId: CaptureIdSchema,
          status: PaymentActionStatusSchema,
          amount: t.String({
            example: '1.00',
            description:
              "A decimal representation of the captured amount, denominated in the session's `asset`.",
          }),
          externalReferenceId: t.Optional(ExternalReferenceIdSchema),
          customerDisplay: t.Optional(OperationCustomerDisplaySchema),
          finalCapture: t.Boolean({
            example: true,
            description:
              'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
          }),
          error: t.Optional(PaymentErrorSchema),
          onchainTransactions: t.Optional(
            t.Array(OnchainTransactionSchema, {
              example: [
                {
                  transactionHash:
                    '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                  network: 'base',
                },
              ],
              description: 'The onchain transactions associated with this capture.',
            }),
          ),
          metadata: t.Optional(MetadataSchema),
          createdAt: t.Date({
            example: '2025-06-15T12:04:30.000Z',
            description: 'The UTC ISO 8601 timestamp at which the capture was created.',
          }),
          updatedAt: t.Date({
            example: '2025-06-15T12:05:00.000Z',
            description: 'The UTC ISO 8601 timestamp at which the capture was last updated.',
          }),
        },
        {
          example: {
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
          description:
            'Present when the event was triggered by a capture status transition (`pending`, `succeeded`, or `failed`).',
        },
      ),
    ),
    void: t.Optional(
      t.Object(
        {
          voidId: VoidIdSchema,
          status: PaymentActionStatusSchema,
          amount: t.String({
            example: '1.00',
            description:
              "A decimal representation of the voided amount, denominated in the session's `asset`.",
          }),
          externalReferenceId: t.Optional(ExternalReferenceIdSchema),
          customerDisplay: t.Optional(OperationCustomerDisplaySchema),
          error: t.Optional(PaymentErrorSchema),
          onchainTransactions: t.Optional(
            t.Array(OnchainTransactionSchema, {
              example: [
                {
                  transactionHash:
                    '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                  network: 'base',
                },
              ],
              description: 'The onchain transactions associated with this void.',
            }),
          ),
          metadata: t.Optional(MetadataSchema),
          createdAt: t.Date({
            example: '2025-06-15T12:09:30.000Z',
            description: 'The UTC ISO 8601 timestamp at which the void was created.',
          }),
          updatedAt: t.Date({
            example: '2025-06-15T12:10:00.000Z',
            description: 'The UTC ISO 8601 timestamp at which the void was last updated.',
          }),
        },
        {
          example: {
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
          description:
            'Present when the event was triggered by a void status transition (`pending`, `succeeded`, or `failed`).',
        },
      ),
    ),
    refund: t.Optional(
      t.Object(
        {
          refundId: RefundIdSchema,
          status: PaymentActionStatusSchema,
          amount: t.String({
            example: '0.50',
            description:
              "A decimal representation of the refunded amount, denominated in the session's `asset`.",
          }),
          externalReferenceId: t.Optional(ExternalReferenceIdSchema),
          customerDisplay: t.Optional(OperationCustomerDisplaySchema),
          reason: t.Optional(
            t.String({
              example: 'Customer returned the item.',
              description: 'The reason for the refund, if provided when the refund was created.',
            }),
          ),
          error: t.Optional(PaymentErrorSchema),
          onchainTransactions: t.Optional(
            t.Array(OnchainTransactionSchema, {
              example: [
                {
                  transactionHash:
                    '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
                  network: 'base',
                },
              ],
              description: 'The onchain transactions associated with this refund.',
            }),
          ),
          metadata: t.Optional(MetadataSchema),
          createdAt: t.Date({
            example: '2025-06-15T12:14:30.000Z',
            description: 'The UTC ISO 8601 timestamp at which the refund was created.',
          }),
          updatedAt: t.Date({
            example: '2025-06-15T12:15:00.000Z',
            description: 'The UTC ISO 8601 timestamp at which the refund was last updated.',
          }),
        },
        {
          example: {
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
          description:
            'Present when the event was triggered by a refund status transition (`pending`, `succeeded`, or `failed`).',
        },
      ),
    ),
  },
  {
    example: {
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
    description:
      "The data payload for a payment session webhook event. Always contains the `paymentSession` summary reflecting the session's current state. When the event was triggered by an action (authorization, capture, void, or refund), the corresponding optional field is present with the action details. For session-level events (created, canceled) no action field is included — the `paymentSession.status` value is sufficient.",
  },
)

export const PaymentSessionEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
    }),
    timestamp: t.Date({
      example: '2025-06-01T12:00:00Z',
      description: 'When this event occurred (ISO 8601 format).',
    }),
    data: PaymentSessionEventDataSchema,
  },
  { description: 'Common fields included in every PaymentSessionEvent payload.' },
)

export const AcceptancePaymentSessionCreatedEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.created', {
        example: 'acceptance.payment_session.created',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionCanceledEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.canceled', {
        example: 'acceptance.payment_session.canceled',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionAuthorizationPendingEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.authorization_pending', {
        example: 'acceptance.payment_session.authorization_pending',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionAuthorizationSucceededEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.authorization_succeeded', {
        example: 'acceptance.payment_session.authorization_succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
          createdAt: '2025-06-15T12:01:00.000Z',
          updatedAt: '2025-06-15T12:02:00.000Z',
        },
      },
    },
  },
)

export const AcceptancePaymentSessionAuthorizationFailedEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.authorization_failed', {
        example: 'acceptance.payment_session.authorization_failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionCapturePendingEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.capture_pending', {
        example: 'acceptance.payment_session.capture_pending',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionCaptureSucceededEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.capture_succeeded', {
        example: 'acceptance.payment_session.capture_succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
              transactionHash: '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
              network: 'base',
            },
          ],
          createdAt: '2025-06-15T12:20:00.000Z',
          updatedAt: '2025-06-15T12:21:00.000Z',
        },
      },
    },
  },
)

export const AcceptancePaymentSessionCaptureFailedEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.capture_failed', {
        example: 'acceptance.payment_session.capture_failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionRefundPendingEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.refund_pending', {
        example: 'acceptance.payment_session.refund_pending',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionRefundSucceededEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.refund_succeeded', {
        example: 'acceptance.payment_session.refund_succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
              transactionHash: '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
              network: 'base',
            },
          ],
          createdAt: '2025-06-15T12:40:00.000Z',
          updatedAt: '2025-06-15T12:41:00.000Z',
        },
      },
    },
  },
)

export const AcceptancePaymentSessionRefundFailedEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.refund_failed', {
        example: 'acceptance.payment_session.refund_failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionVoidPendingEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.void_pending', {
        example: 'acceptance.payment_session.void_pending',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptancePaymentSessionVoidSucceededEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.void_succeeded', {
        example: 'acceptance.payment_session.void_succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
              transactionHash: '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
              network: 'base',
            },
          ],
          createdAt: '2025-06-15T12:30:00.000Z',
          updatedAt: '2025-06-15T12:31:00.000Z',
        },
      },
    },
  },
)

export const AcceptancePaymentSessionVoidFailedEventSchema = t.Intersect(
  [
    PaymentSessionEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.payment_session.void_failed', {
        example: 'acceptance.payment_session.void_failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const MandateEventDataSchema = t.Object(
  {
    mandate: MandateSchema,
    approval: t.Optional(ApprovalSchema),
    revocation: t.Optional(RevocationSchema),
  },
  {
    example: {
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
    description:
      'The `data` payload for every mandate webhook event. Always contains the full `mandate`. Action events also carry the relevant sub-resource: `approval` on the three `approval_*` events, `revocation` on the three `revocation_*` events. The `created` and `canceled` events carry only the `mandate`.\n\n`mandate.status` reflects only the latest action. Read `mandate.canceledAt` and `mandate.revokedAt` to know what has durably happened: the on-chain spending allowance is gone precisely when `revokedAt` is set, and canceling alone does not remove it.',
  },
)

export const MandateEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
    }),
    timestamp: t.Date({
      example: '2025-06-01T12:00:00Z',
      description: 'When this event occurred (ISO 8601 format).',
    }),
    data: MandateEventDataSchema,
  },
  { description: 'Common fields included in every mandate webhook event payload.' },
)

export const AcceptanceMandateCreatedEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.created', {
        example: 'acceptance.mandate.created',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
    description: 'The `acceptance.mandate.created` event. `data` carries the full `mandate`.',
  },
)

export const AcceptanceMandateCanceledEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.canceled', {
        example: 'acceptance.mandate.canceled',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
    description:
      'The `acceptance.mandate.canceled` event. `data` carries the full `mandate`, now in `canceled` status with `canceledAt` set. The on-chain spending allowance is unaffected; it is gone only if `mandate.revokedAt` is set.',
  },
)

export const AcceptanceMandateApprovalInitiatedEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.approval_initiated', {
        example: 'acceptance.mandate.approval_initiated',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
    description:
      'The `acceptance.mandate.approval_initiated` event. `data` carries the full `mandate` and the `approval`.',
  },
)

export const AcceptanceMandateApprovalSucceededEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.approval_succeeded', {
        example: 'acceptance.mandate.approval_succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
          createdAt: '2025-06-15T12:04:00.000Z',
          updatedAt: '2025-06-15T12:05:00.000Z',
        },
      },
    },
    description:
      'The `acceptance.mandate.approval_succeeded` event. `data` carries the full `mandate` and the `approval`.',
  },
)

export const AcceptanceMandateApprovalFailedEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.approval_failed', {
        example: 'acceptance.mandate.approval_failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
    description:
      'The `acceptance.mandate.approval_failed` event. `data` carries the full `mandate` and the failed `approval`.',
  },
)

export const AcceptanceMandateRevocationInitiatedEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.revocation_initiated', {
        example: 'acceptance.mandate.revocation_initiated',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
    description:
      'The `acceptance.mandate.revocation_initiated` event. `data` carries the full `mandate` and the `revocation`. Emitted when a wallet revocation is submitted to the network.',
  },
)

export const AcceptanceMandateRevocationSucceededEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.revocation_succeeded', {
        example: 'acceptance.mandate.revocation_succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
              transactionHash: '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
              network: 'base',
            },
          ],
          createdAt: '2026-08-21T14:10:00.000Z',
          updatedAt: '2026-08-21T14:12:00.000Z',
        },
      },
    },
    description:
      'The `acceptance.mandate.revocation_succeeded` event. `data` carries the full `mandate` and the `revocation`. The spending allowance has been removed on-chain, `mandate.revokedAt` is set, and `mandate.status` becomes `revocation_succeeded`. This is terminal. It applies regardless of whether the mandate was previously canceled (`canceledAt` remains set).',
  },
)

export const AcceptanceMandateRevocationFailedEventSchema = t.Intersect(
  [
    MandateEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.mandate.revocation_failed', {
        example: 'acceptance.mandate.revocation_failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
    description:
      'The `acceptance.mandate.revocation_failed` event. `data` carries the full `mandate` and the failed `revocation`, including its `error`. `mandate.status` becomes `revocation_failed`; the allowance was not removed (`revokedAt` stays unset), so the mandate stays usable if it was usable before. Retry with a new wallet revocation.',
  },
)

export const DisbursementEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description:
        'The unique identifier for this webhook event. Use it to deduplicate deliveries.',
    }),
    timestamp: t.Date({
      example: '2025-06-01T12:00:00Z',
      description: 'The UTC ISO 8601 timestamp when the event occurred.',
    }),
    data: DisbursementSchema,
  },
  { description: 'Fields shared by disbursement webhook events.' },
)

export const AcceptanceDisbursementPendingEventSchema = t.Intersect(
  [
    DisbursementEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.disbursement.pending', {
        example: 'acceptance.disbursement.pending',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptanceDisbursementSucceededEventSchema = t.Intersect(
  [
    DisbursementEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.disbursement.succeeded', {
        example: 'acceptance.disbursement.succeeded',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const AcceptanceDisbursementFailedEventSchema = t.Intersect(
  [
    DisbursementEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.disbursement.failed', {
        example: 'acceptance.disbursement.failed',
        description: 'The type of webhook event.',
      }),
    }),
  ],
  {
    example: {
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
  },
)

export const TopUpLinkEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for this webhook event. Use this for idempotency.',
    }),
    timestamp: t.Date({
      example: '2026-09-11T20:00:00Z',
      description: 'When this event occurred (ISO 8601 format).',
    }),
  },
  { description: 'Common fields included in every Top-Up Link webhook event payload.' },
)

export const TopUpLinkCreatedEventDataSchema = t.Object(
  { topUpLink: TopUpLinkSchema },
  {
    example: {
      topUpLink: {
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
    },
    description:
      'The `data` payload for the `acceptance.top_up_link.created` event. Carries the complete immutable `topUpLink` resource as created, including the resolved `customerDisplay.merchantName`. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.',
  },
)

export const AcceptanceTopUpLinkCreatedEventSchema = t.Intersect(
  [
    TopUpLinkEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.top_up_link.created', {
        example: 'acceptance.top_up_link.created',
        description: 'The type of webhook event.',
      }),
      data: TopUpLinkCreatedEventDataSchema,
    }),
  ],
  {
    example: {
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
    description:
      "The `acceptance.top_up_link.created` event. Emitted when a Top-Up Link is created. `data.topUpLink` carries the complete immutable resource. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback.",
  },
)

export const TopUpLinkFundsAddedEventDataSchema = t.Object(
  {
    topUpLinkId: TopUpLinkIdSchema,
    toppedUpAmount: TopUpLinkAmountSchema,
    asset: TopUpLinkAssetSchema,
  },
  {
    example: {
      topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
      toppedUpAmount: '100.00',
      asset: 'usdc',
    },
    description:
      'The `data` payload for the `acceptance.top_up_link.funds_added` event. The event reports the purchase that spent the link. `eventId` (from `TopUpLinkEventBase`) uniquely identifies and deduplicates this event; `topUpLinkId` associates it with the link the purchase spent.',
  },
)

export const AcceptanceTopUpLinkFundsAddedEventSchema = t.Intersect(
  [
    TopUpLinkEventBaseSchema,
    t.Object({
      eventType: t.Literal('acceptance.top_up_link.funds_added', {
        example: 'acceptance.top_up_link.funds_added',
        description: 'The type of webhook event.',
      }),
      data: TopUpLinkFundsAddedEventDataSchema,
    }),
  ],
  {
    example: {
      eventType: 'acceptance.top_up_link.funds_added',
      eventId: '223e4567-e89b-12d3-a456-426614174001',
      timestamp: '2026-09-11T20:08:42Z',
      data: {
        topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
        toppedUpAmount: '100.00',
        asset: 'usdc',
      },
    },
    description:
      "The `acceptance.top_up_link.funds_added` event. Emitted when a purchase credits funds through a link, which spends it. A link funds a single purchase, so it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts. `topUpLinkId` associates the event with the link the purchase spent.",
  },
)

export const HealthOperationSchema = t.UnionEnum(
  [
    'payment_session_authorize_wallet',
    'payment_session_authorize_coinbase',
    'payment_session_authorize_x402',
    'payment_session_capture',
    'payment_session_void',
    'payment_session_refund',
    'disbursement',
    'account_linking',
  ],
  {
    example: 'payment_session_capture',
    description:
      'A finer-grained operation within a service. Optional — omitted when a health status or maintenance window applies to the service as a whole.',
    default: undefined,
  },
)

export const HealthStatusValueSchema = t.UnionEnum(
  ['operational', 'degraded_performance', 'partial_outage', 'major_outage', 'under_maintenance'],
  {
    example: 'major_outage',
    description:
      'The operational status of a service or operation. `operational`, `degraded_performance`, `partial_outage`, and `major_outage` form a severity ladder that can move up or down between adjacent levels as an organic issue develops or recovers.',
    default: undefined,
  },
)

export const HealthStatusSchema = t.Object(
  {
    service: HealthServiceSchema,
    operation: t.Optional(HealthOperationSchema),
    status: HealthStatusValueSchema,
    startedAt: t.Date({
      example: '2026-04-21T14:30:00.000Z',
      description: 'The time this status took effect.',
    }),
    message: t.Optional(
      t.String({
        example: 'Elevated error rates observed.',
        description: 'A human-readable description of the status.',
      }),
    ),
  },
  {
    example: {
      service: 'payments_acceptance',
      operation: 'payment_session_capture',
      status: 'major_outage',
      startedAt: '2026-04-21T14:30:00.000Z',
      message: 'Elevated error rates observed.',
    },
    description:
      "The health status of a service or operation. See `HealthStatusValue` for the severity ladder this moves along, and `under_maintenance`'s special computed-status behavior.",
  },
)

export const HealthStatusUpdatedEventSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
      description:
        'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
    }),
    timestamp: t.Date({
      example: '2026-04-21T14:32:00.000Z',
      description:
        "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
    }),
    eventType: t.Literal('health.status.updated', {
      example: 'health.status.updated',
      description: 'The type of webhook event.',
    }),
    data: HealthStatusSchema,
  },
  {
    example: {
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
  },
)

export const MaintenanceEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60',
      description:
        'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
    }),
    timestamp: t.Date({
      example: '2026-04-21T14:32:00.000Z',
      description:
        "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
    }),
  },
  { description: 'Common fields included in every maintenance event payload.' },
)

export const MaintenanceStatusSchema = t.UnionEnum(
  ['scheduled', 'started', 'completed', 'canceled'],
  {
    example: 'scheduled',
    description:
      'The lifecycle status of a maintenance window: `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. `completed` and `canceled` are terminal.',
    default: undefined,
  },
)

export const MaintenanceWindowSchema = t.Object(
  {
    service: HealthServiceSchema,
    operation: t.Optional(HealthOperationSchema),
    startsAt: t.Date({
      example: '2026-04-22T02:00:00.000Z',
      description:
        'The start time of the maintenance window: in the future for a `scheduled` window, in the past for one that has already `started`.',
    }),
    expectedDurationSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 7200,
        description: 'The expected duration of the maintenance window, in seconds.',
      }),
    ),
    status: MaintenanceStatusSchema,
    message: t.Optional(
      t.String({
        example: 'Scheduled maintenance window.',
        description: 'A human-readable description of the maintenance window.',
      }),
    ),
  },
  {
    example: {
      service: 'payments_acceptance',
      operation: 'account_linking',
      startsAt: '2026-04-22T02:00:00.000Z',
      expectedDurationSeconds: 7200,
      status: 'scheduled',
      message: 'Scheduled maintenance window.',
    },
    description:
      "A maintenance window for a service or operation, moving through `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. While `started`, it moves the affected service or operation's effective `HealthStatus` to `under_maintenance`.",
  },
)

export const HealthMaintenanceScheduledEventSchema = t.Intersect(
  [
    MaintenanceEventBaseSchema,
    t.Object({
      eventType: t.Literal('health.maintenance.scheduled', {
        example: 'health.maintenance.scheduled',
        description: 'The type of webhook event.',
      }),
      data: t.Intersect(
        [MaintenanceWindowSchema, t.Object({ status: t.Optional(t.Literal('scheduled')) })],
        {
          description:
            "Announces a future maintenance window. Does not change the affected service's or operation's current recorded status.",
        },
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const HealthMaintenanceStartedEventSchema = t.Intersect(
  [
    MaintenanceEventBaseSchema,
    t.Object({
      eventType: t.Literal('health.maintenance.started', {
        example: 'health.maintenance.started',
        description: 'The type of webhook event.',
      }),
      data: t.Intersect(
        [MaintenanceWindowSchema, t.Object({ status: t.Optional(t.Literal('started')) })],
        {
          description:
            "Fired when a previously scheduled maintenance window begins. The affected service's or operation's effective health status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority.",
        },
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const HealthMaintenanceCompletedEventSchema = t.Intersect(
  [
    MaintenanceEventBaseSchema,
    t.Object({
      eventType: t.Literal('health.maintenance.completed', {
        example: 'health.maintenance.completed',
        description: 'The type of webhook event.',
      }),
      data: t.Intersect(
        [MaintenanceWindowSchema, t.Object({ status: t.Optional(t.Literal('completed')) })],
        {
          description:
            "Fired when a maintenance window ends normally. The affected service's or operation's effective health status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
        },
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const HealthMaintenanceCanceledEventSchema = t.Intersect(
  [
    MaintenanceEventBaseSchema,
    t.Object({
      eventType: t.Literal('health.maintenance.canceled', {
        example: 'health.maintenance.canceled',
        description: 'The type of webhook event.',
      }),
      data: t.Intersect(
        [MaintenanceWindowSchema, t.Object({ status: t.Optional(t.Literal('canceled')) })],
        {
          description:
            'Fired when a previously scheduled maintenance window is canceled before it starts.',
        },
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const CustomersEventBaseSchema = t.Object(
  {
    eventId: t.String({
      format: 'uuid',
      example: '3a7f8b2e-1c4d-4e9a-b5f6-d8a2c0e7f194',
      description:
        'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
    }),
    eventType: t.String({
      example: 'customers.customer.deleted',
      description: 'The type of webhook event.',
    }),
    timestamp: t.Date({
      example: '2026-04-01T12:00:02Z',
      description:
        'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
    }),
  },
  { description: 'Common envelope fields included in every Customers webhook event payload.' },
)

export const CustomersCapabilityChangedEventSchema = t.Intersect([
  CustomersEventBaseSchema,
  t.Object({
    eventType: t.Literal('customers.capability.changed', {
      example: 'customers.capability.changed',
      description: 'The type of webhook event.',
    }),
    data: t.Object(
      {
        customerId: CustomerIdSchema,
        capabilities: t.Array(
          t.Object(
            { code: CapabilityNameSchema, status: CapabilityStatusSchema },
            {
              example: { code: 'custodyFiat', status: 'active' },
              description:
                'A single capability whose status changed. Carries only `{code, status}`.',
            },
          ),
          {
            minItems: 1,
            example: [
              { code: 'custodyFiat', status: 'inactive' },
              { code: 'custodyStablecoin', status: 'inactive' },
              { code: 'transferFiat', status: 'inactive' },
            ],
            description: 'The set of capabilities whose status changed in this event.',
          },
        ),
      },
      {
        example: {
          customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb',
          capabilities: [{ code: 'custodyFiat', status: 'active' }],
        },
        description:
          'Payload body for the `customers.capability.changed` event. Emitted when the status of a capability changes. Several capabilities may change in a single event, with each change represented by a distinct entry in the `capabilities` array.',
      },
    ),
  }),
])

export const CustomersCustomerDeletedEventSchema = t.Intersect([
  CustomersEventBaseSchema,
  t.Object({
    eventType: t.Literal('customers.customer.deleted', {
      example: 'customers.customer.deleted',
      description: 'The type of webhook event.',
    }),
    data: t.Object(
      { customerId: CustomerIdSchema },
      {
        example: { customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb' },
        description:
          'Payload body for the `customers.customer.deleted` event. Emitted when the Customer record is deleted; this transition is terminal.',
      },
    ),
  }),
])

export const RequirementFieldNameSchema = t.UnionEnum(
  [
    'firstName',
    'lastName',
    'dateOfBirth',
    'ssnLast4',
    'fullSsn',
    'addressLine1',
    'addressLine2',
    'addressCity',
    'addressSubdivision',
    'addressPostalCode',
    'addressCountryCode',
    'email',
    'phoneNumber',
    'citizenship',
    'purposeOfAccount',
    'sourceOfFunds',
    'employmentStatus',
    'occupation',
    'expectedVolume',
    'tos',
    'taxAttestation',
  ],
  {
    example: 'ssnLast4',
    description:
      'Flat camelCase field name of a customer data requirement\n(e.g., `ssnLast4`, `addressCity`).\n',
    default: undefined,
  },
)

export const CustomersRequirementChangedEventSchema = t.Intersect([
  CustomersEventBaseSchema,
  t.Object({
    eventType: t.Literal('customers.requirement.changed', {
      example: 'customers.requirement.changed',
      description: 'The type of webhook event.',
    }),
    data: t.Object(
      {
        customerId: CustomerIdSchema,
        requirements: t.Array(
          t.Object(
            {
              field: RequirementFieldNameSchema,
              status: t.UnionEnum(['due', 'past_due', 'pending', 'rejected', 'cleared'], {
                example: 'rejected',
                description:
                  'The new status of the requirement after the change. `due`, `past_due`, `pending`, and `rejected` match `RequirementStatus`. `cleared` means verification passed and the requirement no longer appears on `GET /v2/customers/{customerId}`. When `status` is `rejected`, resubmit that field on the Customer.',
                default: undefined,
              }),
              impact: t.Optional(
                t.Array(CapabilityNameSchema, {
                  example: ['tradeCrypto'],
                  description:
                    'Capability codes gated by this requirement, sorted alphabetically. Matches `impact` on the corresponding `GET /v2/customers/{customerId}` requirement entry. Omit when `status` is `cleared`.',
                }),
              ),
            },
            {
              example: { field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] },
              description:
                'A single requirement whose status changed. Carries `{field, status}` and, when the requirement still gates capabilities, `impact`.',
            },
          ),
          {
            minItems: 1,
            example: [
              { field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] },
              { field: 'ssnLast4', status: 'cleared' },
            ],
            description: 'The set of requirements whose status changed in this event.',
          },
        ),
      },
      {
        example: {
          customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb',
          requirements: [
            { field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] },
            { field: 'ssnLast4', status: 'cleared' },
          ],
        },
        description:
          'Payload body for the `customers.requirement.changed` event. Emitted when the status of one or more requirements changes. Several requirements may change in a single event, with each change represented by a distinct entry in the `requirements` array.',
      },
    ),
  }),
])
