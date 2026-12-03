import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountTypeSchema = type("'prime' | 'business' | 'cdp'").describe(
  'The type of the Account.\n\n- `prime`: a linked Coinbase Prime account.\n- `business`: a linked Coinbase Business account.\n- `cdp`: a CDP-native account created via this API. Used for accounts created on\n  behalf of an Entity and for Customer-owned accounts.',
)

export type AccountType = typeof AccountTypeSchema.infer

export const AccountIdSchema = type('string')
  .and(/^account_[a-f0-9\-]{36}$/)
  .describe('The ID of the Account, which is a UUID prefixed by the string `account_`.')

export type AccountId = typeof AccountIdSchema.infer

export const OwnerSchema = type('string')
  .and(/^(entity|customer)_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .describe(
    'The Owner ID of the Account.\n\nOwner IDs are UUIDs prefixed with the Owner Type as follows:\n\n* **Entity**: `entity_` - If the Owner is your Entity, e.g. `entity_af2937b0-9846-4fe7-bfe9-ccc22d935114`.\n\n* **Customer**: `customer_` - If the Owner is one of your Customers,\n  e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`. Customer ownership requires the\n  Customer to have the `custodyCrypto`, `custodyFiat`, and `custodyStablecoin`\n  capabilities enabled.',
  )

export type Owner = typeof OwnerSchema.infer

export const AccountNameSchema = type('string')
  .and(/^[a-zA-Z0-9 -]{1,64}$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'An optional name for the account. Must be 1-64 characters and can only contain alphanumeric characters, hyphens, and spaces.',
  )

export type AccountName = typeof AccountNameSchema.infer

export const AccountSchema = type({
  accountId: AccountIdSchema,
  type: AccountTypeSchema,
  owner: OwnerSchema,
  'name?': AccountNameSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the account was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the account was last updated.'),
})

export type Account = typeof AccountSchema.infer

export const ListResponseSchema = type({
  'nextPageToken?': type('string').describe('The token for the next page of items, if any.'),
})

export type ListResponse = typeof ListResponseSchema.infer

export const ErrorTypeSchema = type
  .enumerated(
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
  )
  .describe(
    'The code that indicates the type of error that occurred. These error codes can be used to determine how to handle the error.',
  )

export type ErrorType = typeof ErrorTypeSchema.infer

export const UrlSchema = type('string.url')
  .and(/^https?:\/\/.*$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('A valid HTTP or HTTPS URL.')

export type Url = typeof UrlSchema.infer

export const CapabilityNameSchema = type(
  "'custodyCrypto' | 'custodyFiat' | 'custodyStablecoin' | 'tradeCrypto' | 'tradeStablecoin' | 'transferCrypto' | 'transferFiat' | 'transferStablecoin'",
).describe(
  'The name of a capability. Capabilities represent granular functional permissions\nthat determine what actions a customer can perform. Each capability must be\nexplicitly requested before use.\n',
)

export type CapabilityName = typeof CapabilityNameSchema.infer

export const ErrorSchema = type({
  errorType: ErrorTypeSchema,
  errorMessage: type('string').describe('The error message.'),
  'correlationId?': type('string').describe(
    'A unique identifier for the request that generated the error. This can be used to help debug issues with the API.',
  ),
  'errorLink?': UrlSchema.describe('A link to the corresponding error documentation.'),
  'unauthorizedCapabilities?': type(CapabilityNameSchema)
    .array()
    .describe(
      "The capability code(s) that were not authorized for the customer on\nthis request. Present only when `errorType` is\n`customer_not_authorized`; absent for every other error type.\n\nUse this list to render onboarding UX for the listed capabilities, or\nfetch `GET /v2/customers/{customerId}` and inspect each entry's\n`status` / `requirements` to discover what (if anything) can be\nsubmitted to resolve the block.\n",
    ),
}).describe(
  'An error response including the code for the type of error and a human-readable message describing the error.',
)

export type Error = typeof ErrorSchema.infer

export const ComplianceSchema = type({
  'requesterIpAddress?': type('string').describe(
    'IPv4 or IPv6 address of the individual (i.e., end-customer) that\ninitiated this request. NOT the IP of the partner server making the\nAPI call.\n',
  ),
}).describe(
  'Compliance context for a request. Carries per-request compliance signals,\nsuch as the IP address of the individual (i.e., end-customer) that\ninitiated the request.\n\nThis object is request-only — it is never echoed back in responses.\nInner fields are write-only.\n',
)

export type Compliance = typeof ComplianceSchema.infer

export const CreateAccountRequestSchema = type({
  'owner?': OwnerSchema.describe(
    'The Owner of the Account to create.\n* If omitted, the account will be owned by the Entity making the request.\n* If the account is for a customer, the value will be a Customer ID,\n  e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`.\n\n* Further, the corresponding Customer must have all of the following capabilities enabled:\n  - `custodyCrypto`\n  - `custodyFiat`\n  - `custodyStablecoin`.',
  ),
  'name?': AccountNameSchema,
  'compliance?': ComplianceSchema.describe(
    'Required when `owner` is a Customer ID; omit for Entity-owned accounts.',
  ),
})

export type CreateAccountRequest = typeof CreateAccountRequestSchema.infer

export const AccountPolicyIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .describe('The ID of an account-scoped policy.')

export type AccountPolicyId = typeof AccountPolicyIdSchema.infer

export const AppliedAccountPolicySchema = type({
  accountId: AccountIdSchema,
  'accountPolicyId?': AccountPolicyIdSchema,
}).describe(
  'The policy applied to an account, if any. `accountPolicyId` is omitted when no policy is applied.',
)

export type AppliedAccountPolicy = typeof AppliedAccountPolicySchema.infer

export const UpdateAccountPolicyRequestSchema = type({
  accountPolicyId: AccountPolicyIdSchema,
}).describe('The request body to apply a policy to an account.')

export type UpdateAccountPolicyRequest = typeof UpdateAccountPolicyRequestSchema.infer

export const AccountPolicySchema = type({
  accountId: AccountIdSchema,
  accountPolicyId: AccountPolicyIdSchema,
}).describe('The policy applied to an account.')

export type AccountPolicy = typeof AccountPolicySchema.infer

export const AssetSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'))
  .describe('The symbol of the asset (e.g., eth, usd, usdc, usdt).')

export type Asset = typeof AssetSchema.infer

export const AssetTypeSchema = type("'fiat' | 'crypto'").describe('The type of the asset.')

export type AssetType = typeof AssetTypeSchema.infer

export const BalancesAssetSchema = type({
  symbol: AssetSchema,
  type: AssetTypeSchema,
  name: type('string').describe('The name of the asset.'),
  decimals: type('number.integer').describe(
    'The number of decimals (i.e. significant digits to the right of the decimal point) supported for the asset.',
  ),
}).describe('An asset, e.g. fiat or crypto.')

export type BalancesAsset = typeof BalancesAssetSchema.infer

export const AmountDetailSchema = type({
  available: type('string').describe('The amount that is currently available to be used.'),
  total: type('string').describe(
    'The total amount, including the amount that is currently on hold.',
  ),
}).describe('Available and total amounts for a specific currency.')

export type AmountDetail = typeof AmountDetailSchema.infer

export const BalanceSchema = type({
  asset: BalancesAssetSchema,
  amount: type({ '[string]': AmountDetailSchema }).describe(
    'Amount details denominated in different assets. \n- The keys represent the asset symbols (e.g., "btc", "usd"), - Each value contains available and total amounts. - There will always be an entry for the asset specified in the `asset` field.',
  ),
}).describe('A balance of an asset.')

export type Balance = typeof BalanceSchema.infer

export const BalancesSchema = type({
  balances: type(BalanceSchema).array().describe('The list of balances.'),
}).describe('A list of balances for an account.')

export type Balances = typeof BalancesSchema.infer

export const CustomerIdSchema = type('string')
  .and(/^customer_[a-f0-9\-]{36}$/)
  .describe('The ID of the Customer, which is a UUID prefixed by `customer_`.')

export type CustomerId = typeof CustomerIdSchema.infer

export const CustomerTypeSchema = type("'individual'").describe(
  'The type of the customer. Required on create; accepted but ignored on update.\n',
)

export type CustomerType = typeof CustomerTypeSchema.infer

export const CapabilityStatusSchema = type(
  "'unrequested' | 'pending' | 'active' | 'inactive'",
).describe(
  'The status of a capability. Based on recoverability:\n- `unrequested`: Capability has not been requested by the customer\n- `pending`: Customer can take action to resolve (requirements `due` or `rejected`)\n- `active`: Capability is enabled and can be used\n- `inactive`: Permanently blocked - no customer action possible\n',
)

export type CapabilityStatus = typeof CapabilityStatusSchema.infer

export const CapabilitySchema = type({
  requested: type('boolean').describe(
    'Whether the customer has explicitly requested this capability.',
  ),
  status: CapabilityStatusSchema.describe(
    'Current status of the capability. When `requested` is `false`, status is `unrequested`.\nWhen `requested` is `true`, status is one of `pending`, `active`, or `inactive`.\n',
  ),
}).describe(
  'The current state of a capability for a customer. The `status` field is always\npresent. When `requested` is `false`, the status will be `unrequested`.\n',
)

export type Capability = typeof CapabilitySchema.infer

export const CapabilitiesMapSchema = type({
  'custodyCrypto?': CapabilitySchema.describe(
    'Hold cryptocurrency in a Coinbase custodial account.',
  ),
  'custodyFiat?': CapabilitySchema.describe('Hold fiat currency in a Coinbase custodial account.'),
  'custodyStablecoin?': CapabilitySchema.describe(
    'Hold stablecoin in a Coinbase custodial account.',
  ),
  'tradeCrypto?': CapabilitySchema.describe('Trade cryptocurrency.'),
  'tradeStablecoin?': CapabilitySchema.describe('Trade stablecoin.'),
  'transferCrypto?': CapabilitySchema.describe('Transfer cryptocurrency to another party.'),
  'transferFiat?': CapabilitySchema.describe('Transfer fiat currency to another party.'),
  'transferStablecoin?': CapabilitySchema.describe('Transfer stablecoin to another party.'),
}).describe(
  'The current state of each capability for a Customer. Each capability shows\nwhether it has been requested and its current status.\n',
)

export type CapabilitiesMap = typeof CapabilitiesMapSchema.infer

export const RequirementStatusSchema = type("'due' | 'past_due' | 'pending' | 'rejected'").describe(
  'The current status of a requirement:\n- `due`: Must be submitted and no set deadline has passed\n- `past_due`: Must be submitted and a set deadline has passed\n- `pending`: Submitted, awaiting verification\n- `rejected`: Verification failed - customer must resubmit\n\nFor a Terms of Service requirement, `past_due` applies if any unaccepted\nversion has a deadline set in the past. Otherwise the status is `due`,\nincluding when a version has no deadline and requires immediate acceptance,\nor when every set deadline is in the future and acceptance is in grace.\n\nWhen verification passes, the requirement disappears from the response entirely.\n',
)

export type RequirementStatus = typeof RequirementStatusSchema.infer

export const TosVersionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'Stable, opaque identifier for a specific Terms of Service version\n(for example, `us_individual_2026-05-29`). The same identifier is\nsurfaced on `Customer.requirements.tos.tosVersions[].versionId` (the\nversions a Customer still needs to accept) and on\n`Customer.tosAcceptances[].versionId` (the versions the Customer has\naccepted). Treat the value as opaque and submit it verbatim; the\nidentifier format is stable across API versions, but the set of\nvalid values grows over time as new Terms of Service versions are\npublished.\n',
  )

export type TosVersionId = typeof TosVersionIdSchema.infer

export const TermsOfServiceSchema = type({
  versionId: TosVersionIdSchema.describe(
    'Stable identifier for this Terms of Service document. Submit this\nvalue as `versionId` on a `TosAcceptance` to record acceptance.\n',
  ),
  'deadline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Optional deadline by which the Customer must accept this Terms of\nService version, in ISO 8601 / RFC 3339 format. A future deadline is\nnon-blocking grace with requirement status `due`; an elapsed deadline\nproduces `past_due`. When omitted, acceptance is required immediately\nand the requirement status remains `due`.\n',
  ),
  languages: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'BCP 47 language tags this Terms of Service document can be viewed\nand accepted in. The list is non-empty (every published document\ncarries at least one language). Append the chosen tag to `url` as\n`?lang=<tag>` to fetch the localized document, and submit the same\ntag as `language` on the corresponding `TosAcceptance` to record\nwhich translation the Customer reviewed.\n',
    ),
  url: UrlSchema.describe(
    'Canonical, language-agnostic URL where the Terms of Service\ndocument is hosted (for example,\n`https://www.coinbase.com/legal/user-agreements-third-party-provider`).\nAppend `?lang=<tag>` (where `<tag>` is one of `languages`) to\nretrieve a specific translation; without the parameter, the\ndocumentation site renders a default translation.\n',
  ),
}).describe(
  'Metadata for one Terms of Service document a Customer may need to\naccept. Each entry represents one logical document (identified by\n`versionId`) that may be published in multiple languages —\n`languages` lists the BCP 47 language tags the document is available\nto view and accept in. An optional `deadline` records the end of a grace\nperiod: a future deadline is non-blocking `due`, an elapsed deadline is\n`past_due`, and no deadline means acceptance is required immediately with\nstatus `due`. `url` is the canonical, language-agnostic document URL;\npartners append `?lang=<tag>` (where `<tag>` is one of `languages`) to\nretrieve a specific translation, and omit the parameter to let the\ndocumentation site choose a default. This API does not serve Terms of\nService body content; this schema describes metadata only.\n',
)

export type TermsOfService = typeof TermsOfServiceSchema.infer

export const TaxFormSchema = type("'us_w9'").describe(
  'Identifier for a tax attestation form a Customer may need to\ncomplete. The same identifier is surfaced on\n`Customer.requirements.taxAttestation.taxForms[]` (the forms a\nCustomer still needs to attest to) and submitted back as `form` on\n`Customer.taxAttestations[]` to record the attestation.\n',
)

export type TaxForm = typeof TaxFormSchema.infer

export const RequirementSchema = type({
  status: RequirementStatusSchema,
  'deadline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Optional aggregate deadline by which this requirement must be satisfied.\n\nFor the `tos` requirement, this is the earliest set deadline among the\nunaccepted required Terms of Service versions listed in `tosVersions`.\nIt is omitted only when none of the unaccepted versions has a deadline.\nDo not infer `past_due` or whether the requirement blocks from this\naggregate field alone; inspect each version's deadline.\n",
  ),
  'impact?': type(CapabilityNameSchema)
    .array()
    .describe(
      'List of capabilities affected by this requirement, sorted alphabetically.\nOnly present for `due`, `past_due`, `pending`, or `rejected` statuses.\n',
    ),
  'tosVersions?': type(TermsOfServiceSchema)
    .array()
    .describe(
      'Required Terms of Service versions the Customer has not yet\naccepted, with the metadata needed to render an acceptance UI\n(each entry carries a stable `versionId`, the BCP 47\n`languages` the version is published in, an optional per-version\n`deadline`, and a language-agnostic `url`). A missing deadline means\nacceptance is required immediately while the requirement status remains\n`due`; only a set deadline in the past produces `past_due`. This field\nappears only under the requirement key `tos`; do not infer meaning from\n`tosVersions` on other requirement keys. Only populated for the `tos`\nrequirement; omitted on every other requirement key. Submit each\n`versionId` back via `tosAcceptances[].versionId` on `Update Customer`\n(or `Create Customer`) together with `language` and `acceptedAt` to\nclear the requirement.\n',
    ),
  'taxForms?': type(TaxFormSchema)
    .array()
    .describe(
      'Required tax attestation forms the Customer has not yet completed.\nThis field appears only under the requirement key `taxAttestation`.\nSubmit each `form` back via `taxAttestations[].form` on\n`Update Customer` (or `Create Customer`) together with the other\nfields required for that form to clear the requirement.\n\nA recorded form stays valid while the name and taxpayer identification\nnumber it certified stay the same. Changing `firstName`, `lastName`,\nor `fullSsn` afterwards voids it: this requirement returns as `due`\nwith the form listed again and the capabilities in `impact[]` move\nback to `pending` until a new attestation for that form is recorded.\nSending the new attestation in the same update as the change keeps\nthe capabilities active.\n',
    ),
}).describe(
  'A single requirement that a customer must submit to enable capabilities.\nRequirements are only shown for requested capabilities.\n',
)

export type Requirement = typeof RequirementSchema.infer

export const RequirementsMapSchema = type({ '[string]': RequirementSchema }).describe(
  'Map of requirements to be submitted. Each key is the field name\n(e.g., "ssnLast4"), with values to describe its state. Requirements\nare only shown for requested capabilities. When a requirement is\nverified, it disappears from this map.\n\nFor the `tos` key, each entry in `tosVersions[]` has its own optional\ndeadline. The requirement-level `deadline` is an aggregate of those rows:\nthe earliest set deadline among unaccepted versions, not a separate clock.\nA version with no deadline requires immediate acceptance but keeps the\naggregate status `due`. A future deadline is also `due` and represents\nnon-blocking grace. The aggregate status is `past_due` only when at least\none unaccepted version has a deadline set in the past. Do not infer status\nor blocking behavior from omission of the aggregate deadline.\n',
)

export type RequirementsMap = typeof RequirementsMapSchema.infer

export const EmailSchema = type('string.email')
  .and(/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}\/-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/)
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'An email address. Maximum length 254 characters per [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).',
  )

export type Email = typeof EmailSchema.infer

export const IndividualSchema = type({
  'firstName?': type('string').describe('First name (given name).'),
  'lastName?': type('string').describe('Last name (family name/surname).'),
  'email?': EmailSchema.describe('Email address for the customer.'),
}).describe(
  'Individual customer data returned on read — the `individual` object on\nGet / Create / Update Customer responses. Only contact-identity fields are\nechoed back; every other field accepted on the `IndividualInput` object\n(`address`, `ssnLast4`, `dateOfBirth`, `fullSsn`, `citizenship`,\n`phoneNumber`, and the CDD fields) is ingestion-only and never returned.\n',
)

export type Individual = typeof IndividualSchema.infer

export const ProjectIdSchema = type('string.uuid')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('The ID of the Project, a UUID v4.')

export type ProjectId = typeof ProjectIdSchema.infer

export const TosAcceptanceSchema = type({
  versionId: TosVersionIdSchema.describe(
    'The `versionId` of the Terms of Service document being accepted,\nas listed in `Customer.requirements.tos.tosVersions[]`.\n',
  ),
  language: type('string').describe(
    'BCP 47 language tag of the Terms of Service translation the\nCustomer reviewed. At write time the server rejects values that\nare not listed under `languages` on the matching required\ndocument for this Customer (same `versionId` as listed in\n`Customer.requirements.tos.tosVersions[]`).\n',
  ),
  acceptedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp at which the Customer accepted the Terms of Service,\nin ISO 8601 / RFC 3339 format. The server may validate or reject\nobviously non-credible timestamps; when enforcement tightens,\nthe authoritative acceptance time may be recorded server-side\ninstead of trusting client-supplied values alone.\n',
  ),
  '+': 'reject',
}).describe(
  'A single Terms of Service acceptance recorded for a Customer. Submit\none entry per required document listed in\n`Customer.requirements.tos.tosVersions[]` (returned on `Get Customer`,\n`Create Customer`, and `Update Customer`). `language` records the\nsingle translation the Customer actually reviewed.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `Customer.requirements.tos.tosVersions[]`;\nsubmit acceptances for only those new version(s).\n',
)

export type TosAcceptance = typeof TosAcceptanceSchema.infer

export const CustomerSchema = type({
  customerId: CustomerIdSchema,
  type: CustomerTypeSchema,
  capabilities: CapabilitiesMapSchema.describe(
    'Current state of each capability for this customer. Each capability\nshows whether it has been requested and its current status.\n',
  ),
  requirements: RequirementsMapSchema.describe(
    'Map of requirements to be submitted. Each key is the field name, with\nvalues to describe its state. Requirements are only shown for requested\ncapabilities. When a requirement is fulfilled, it disappears from this map.\n',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the customer was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the customer was last updated.'),
  'individual?': IndividualSchema,
  'projectIds?': type(ProjectIdSchema)
    .array()
    .describe('The project IDs that this customer is associated with.'),
  'tosAcceptances?': type(TosAcceptanceSchema)
    .array()
    .describe('Terms of Service acceptances recorded for the customer.\n'),
}).describe('A customer record returned on read (Get / Create / Update Customer).')

export type Customer = typeof CustomerSchema.infer

export const CapabilityInputSchema = type({
  requested: type('boolean').describe('Whether to request this capability.'),
  '+': 'reject',
}).describe('Request to enable or disable a capability.')

export type CapabilityInput = typeof CapabilityInputSchema.infer

export const CapabilitiesMapInputSchema = type({
  'custodyCrypto?': CapabilityInputSchema.describe(
    'Hold cryptocurrency in a Coinbase custodial account.',
  ),
  'custodyFiat?': CapabilityInputSchema.describe(
    'Hold fiat currency in a Coinbase custodial account.',
  ),
  'custodyStablecoin?': CapabilityInputSchema.describe(
    'Hold stablecoin in a Coinbase custodial account.',
  ),
  'tradeCrypto?': CapabilityInputSchema.describe('Trade cryptocurrency.'),
  'tradeStablecoin?': CapabilityInputSchema.describe('Trade stablecoin.'),
  'transferCrypto?': CapabilityInputSchema.describe('Transfer cryptocurrency to another party.'),
  'transferFiat?': CapabilityInputSchema.describe('Transfer fiat currency to another party.'),
  'transferStablecoin?': CapabilityInputSchema.describe('Transfer stablecoin to another party.'),
  '+': 'reject',
}).describe(
  'The capabilities to request for a Customer. Each capability can be\nindividually requested. The requirements to enable each capability\nwill be returned in the response.\n',
)

export type CapabilitiesMapInput = typeof CapabilitiesMapInputSchema.infer

export const PhysicalAddressSchema = type({
  'line1?': type('string').describe('Primary street address.'),
  'line2?': type('string').describe('Secondary address information.'),
  'city?': type('string').describe('City or locality.'),
  'state?': type('string').describe('State, province, or region.'),
  'postCode?': type('string').describe('Postal or ZIP code.'),
  'countryCode?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'ISO 3166-1 alpha-2 country code (2 characters). See https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes.',
    ),
}).describe(
  'A physical address with standard address components including street, city, state/province, postal code, and country.',
)

export type PhysicalAddress = typeof PhysicalAddressSchema.infer

export const CustomerAddressSchema = type(PhysicalAddressSchema)
  .and(
    type({
      'line1?': type('unknown').describe(
        'Number and street. At most 35 characters. Abbreviate a long\nstreet with a postal suffix (`St`, `Ave`, `Blvd`, `Rd`) and\ndrop periods so the unit number still fits.\n',
      ),
      'line2?': type('unknown').describe(
        'Apartment, suite, or other secondary line. At most 35\ncharacters. Abbreviate the same way as `line1`. Omit this\nfield when there is no second line.\n',
      ),
      'city?': type('unknown').describe('City or locality. At most 40 characters.\n'),
      'postCode?': type('unknown').describe('Postal or ZIP code. At most 16 characters.\n'),
      'countryCode?': type("'US'").describe(
        'ISO 3166-1 alpha-2 country code. Only US addresses\nare currently supported.\n',
      ),
      'state?': type('unknown').describe(
        'Two-letter US state or territory code (`CA`, `DC`, `PR`),\nwithout a country prefix.\n',
      ),
    }),
  )
  .describe(
    'A US customer address. `line1` and `line2` are each at most 35\ncharacters, `city` is at most 40 characters, and `postCode` is at\nmost 16 characters. `state` is a two-letter US state or territory\ncode. Non-US `countryCode` values are rejected with a 400. A value\nover the maximum is rejected, not truncated.\nShorten a long street the way IRS Publication 4164 shortens\nelectronic `AddressLine1Txt` (35 characters). Use a postal suffix\n(`Street` as `St`, `Avenue` as `Ave`, `Boulevard` as `Blvd`, `Road`\nas `Rd`), write a half as `1/2` with no spaces, replace each period\nwith a single space, and do not use two spaces in a row. Do not\nprefix a house, apartment, route, or PO Box number with `No.`,\n`Num`, `#`, or `Number` (`859 Adams Avenue No 7` fits as\n`859 Adams Ave 7`). Keep the apartment, suite, or box number, and\nput it on `line2` when it does not fit on `line1`.\n',
  )

export type CustomerAddress = typeof CustomerAddressSchema.infer

export const DateOfBirthLenientSchema = type({
  'day?': type('string')
    .and(/^(?:0?[1-9]|[12][0-9]|3[01])$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'Day of birth (1-31). Both single-digit ("7") and zero-padded ("07") formats are accepted.',
    ),
  'month?': type('string')
    .and(/^(?:0?[1-9]|1[0-2])$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'Month of birth (1-12). Both single-digit ("4") and zero-padded ("04") formats are accepted.',
    ),
  'year?': type('string')
    .and(/^[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('Year of birth (four digits).'),
  '+': 'reject',
}).describe(
  'Date of birth with lenient formatting. Accepts both zero-padded ("04", "07")\nand single-digit ("4", "7") values for day and month.\n',
)

export type DateOfBirthLenient = typeof DateOfBirthLenientSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe('An ISO 3166-1 alpha-2 country code.')

export type CountryCode = typeof CountryCodeSchema.infer

export const PhoneNumberSchema = type('string')
  .and(/^\+[1-9]\d{1,14}$/)
  .describe('A phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const IndividualInputSchema = type({
  'firstName?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('First name (given name). At most 60 characters.'),
  'lastName?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Last name (family name/surname). At most 60 characters.'),
  'address?': CustomerAddressSchema.describe(
    'Primary residential address. Only US addresses are currently\nsupported. Non-US `countryCode` values are rejected with a 400.\n`line1` and `line2` are each at most 35 characters, `city` at\nmost 40, and `postCode` at most 16. Abbreviate a long street\nas described on `CustomerAddress`.\n',
  ),
  'ssnLast4?': type('string')
    .and(/^[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe(
      'Last 4 digits of the Social Security Number (US only).\nUsed for identity verification.\n',
    ),
  'dateOfBirth?': DateOfBirthLenientSchema.describe('Date of birth.'),
  'fullSsn?': type('string')
    .and(/^([0-9]{3}-[0-9]{2}-[0-9]{4}|\*\*\*-\*\*-[0-9]{4})$/)
    .describe('Full Social Security Number (US only).\n'),
  'citizenship?': CountryCodeSchema.describe(
    "ISO 3166-1 alpha-2 country code representing the customer's citizenship.\n",
  ),
  'email?': EmailSchema.describe('Email address for the customer.'),
  'phoneNumber?': PhoneNumberSchema.describe(
    'Phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
  ),
  'purposeOfAccount?': type(
    "'investing' | 'long_term_investment' | 'short_term_investment' | 'trading' | 'trading_on_coinbase' | 'trading_on_other_exchanges' | 'day_trading' | 'arbitrage_trading' | 'online_purchases' | 'online_payments' | 'payments_or_gifts' | 'payments_to_friends' | 'transfer_crypto' | 'investing_on_other_exchanges' | 'business' | 'other'",
  ).describe('Primary purpose for using Coinbase services.\n'),
  'sourceOfFunds?': type
    .enumerated(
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
    )
    .describe('Primary source of funds for the account.\n'),
  'employmentStatus?': type(
    "'employed_fulltime' | 'employed_parttime' | 'self_employed' | 'employed_government_official' | 'employed_company_officer_or_board_member' | 'employed_crypto_related_business' | 'personal_trader_or_angel_investor' | 'crypto_miner' | 'student' | 'retired' | 'homemaker' | 'unemployed' | 'dependent'",
  ).describe('Current employment status.\n'),
  'occupation?': type
    .enumerated(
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
    )
    .describe('Industry or occupation.\n'),
  'expectedVolume?': type(
    "'under_1k' | '1k_to_10k' | '10k_to_100k' | '100k_to_250k' | '250k_to_750k' | '750k_to_1_5m' | '1_5m_plus'",
  ).describe(
    'Expected annual volume of activity on the account, expressed as a\ndollar range. Use the dollar-honest ids below:\n\n- `under_1k`: $0 – $1,000\n- `1k_to_10k`: $1,000 – $10,000\n- `10k_to_100k`: $10,000 – $100,000\n- `100k_to_250k`: $100,000 – $250,000\n- `250k_to_750k`: $250,000 – $750,000\n- `750k_to_1_5m`: $750,000 – $1.5M\n- `1_5m_plus`: $1.5M+\n',
  ),
  '+': 'reject',
}).describe(
  'Individual customer data submitted on create / update requests. Fields are\norganized by the capabilities they unlock; not all are required for all\ncustomers (the requirements depend on which capabilities are requested).\nRead responses return the narrower `Individual` object (only `firstName`,\n`lastName`, and `email`), not this full request shape.\n',
)

export type IndividualInput = typeof IndividualInputSchema.infer

export const UsW9AttestationSchema = type({
  form: type("'us_w9'").describe(
    'The tax form being attested to, as listed in\n`Customer.requirements.taxAttestation.taxForms[]`. Must be `us_w9`\nfor this variant.\n',
  ),
  edeliveryConsent: type('boolean').describe(
    'Whether the Customer consents to electronic delivery (e-delivery) of\ntax documents. Both `true` and `false` are recorded as submitted.\n',
  ),
  acceptedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp at which the Customer completed the tax attestation, in\nISO 8601 / RFC 3339 format. The server may reject obviously\nnon-credible timestamps.\n',
  ),
  isExemptBackupWithholding: type('boolean').describe(
    'Whether the Customer is exempt from backup withholding, as certified\non IRS Form W-9.\n',
  ),
  '+': 'reject',
}).describe(
  'Tax attestation for IRS Form W-9, used for US persons. Carries the\nW-9-specific backup withholding certification alongside the fields common\nto every form (`edeliveryConsent`, `acceptedAt`).\n',
)

export type UsW9Attestation = typeof UsW9AttestationSchema.infer

export const TaxAttestationSchema = type(UsW9AttestationSchema)
  .and({ form: "'us_w9'" })
  .describe(
    "A single tax attestation recorded for a Customer. Submit one entry per\nrequired form listed in `Customer.requirements.taxAttestation.taxForms[]`\n(returned on `Get Customer`, `Create Customer`, and `Update Customer`\nwhenever a `taxAttestation` requirement is unsatisfied). The `form` field\nselects the variant and determines which additional fields are required.\n\nAn attestation certifies the customer's name and taxpayer identification\nnumber as they are at submission. If `firstName`, `lastName`, or `fullSsn`\nchanges later, the attestation is voided and the `taxAttestation`\nrequirement returns until a new one for the same `form` is submitted;\ninclude it in the same update as the change to avoid an interruption.\n",
  )

export type TaxAttestation = typeof TaxAttestationSchema.infer

export const CustomerWriteBaseSchema = type({
  'type?': CustomerTypeSchema.describe(
    'The type of the customer. Required on create; accepted but ignored on\nupdate.\n',
  ),
  'capabilities?': CapabilitiesMapInputSchema.describe('Capabilities to request for the customer.'),
  'individual?': IndividualInputSchema.describe(
    'Information about an Individual customer. Not all fields are required\nfor all customers; the requirements depend on which capabilities are\nrequested. Submit only fields that are required by the capabilities\nthat have been requested.\n',
  ),
  'projectIds?': type(ProjectIdSchema)
    .array()
    .describe('The project IDs that this customer is associated with.'),
  'tosAcceptances?': type(TosAcceptanceSchema)
    .array()
    .describe(
      'Terms of Service acceptances to record on the customer. Submit one\nentry per required version surfaced inline on\n`requirements.tos.tosVersions[]` (returned by `Get Customer`,\n`Create Customer`, and `Update Customer` whenever a `tos` requirement\nis unsatisfied). The server rejects each acceptance whose `language`\nis not listed under `languages` on the matching required version with\n`errorType: "unsupported_tos_language"`.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `requirements.tos.tosVersions[]`; submit\nacceptances for only those new version(s).\n\nOmit `tosAcceptances` on a partial update to leave previously recorded\nacceptances unchanged. Sending `tosAcceptances: []` is invalid\n(`errorType: "invalid_request"`) because it would clear all acceptances\nwithout replacing them; omit the field entirely when you are not\nupdating Terms of Service acceptances.\n',
    ),
  'taxAttestations?': type(TaxAttestationSchema)
    .array()
    .describe(
      'Tax attestations to record on the customer. Submit one entry per\nrequired form surfaced inline on\n`requirements.taxAttestation.taxForms[]` (returned by `Get Customer`,\n`Create Customer`, and `Update Customer` whenever a `taxAttestation`\nrequirement is unsatisfied). The required fields per entry depend on\n`form`; see `TaxAttestation`. This field is ingestion-only and is\nnever returned on read.\n\nOmit `taxAttestations` on a partial update to leave previously\nrecorded attestations unchanged. Sending `taxAttestations: []` is\ninvalid (`errorType: "invalid_request"`) because it would clear all\nattestations without replacing them; omit the field entirely when you\nare not updating tax attestations.\n',
    ),
  'compliance?': ComplianceSchema,
  '+': 'reject',
}).describe(
  'Fields accepted on customer create and update requests. Shared by\n`CreateCustomerRequest` and `UpdateCustomerRequest`; excludes the\nserver-managed response-only fields that appear on `Customer`.\n',
)

export type CustomerWriteBase = typeof CustomerWriteBaseSchema.infer

export const CreateCustomerRequestSchema = type(CustomerWriteBaseSchema).and(
  type({ type: 'unknown' }),
)

export type CreateCustomerRequest = typeof CreateCustomerRequestSchema.infer

export const UpdateCustomerRequestSchema = CustomerWriteBaseSchema

export type UpdateCustomerRequest = typeof UpdateCustomerRequestSchema.infer

export const DepositDestinationTypeSchema = type("'crypto' | 'fiat'").describe(
  'The type of deposit destination.',
)

export type DepositDestinationType = typeof DepositDestinationTypeSchema.infer

export const DepositDestinationStatusSchema = type("'active' | 'inactive' | 'pending'").describe(
  'The status of the deposit destination.',
)

export type DepositDestinationStatus = typeof DepositDestinationStatusSchema.infer

export const DepositDestinationIdSchema = type('string')
  .and(/^depositDestination_[a-f0-9\-]{36}$/)
  .describe(
    'The ID of the Deposit Destination, which is a UUID prefixed by the string `depositDestination_`.',
  )

export type DepositDestinationId = typeof DepositDestinationIdSchema.infer

export const PaymentNetworkSchema = type(
  "'base' | 'ethereum' | 'solana' | 'arbitrum' | 'optimism' | 'polygon' | 'monad' | 'sui' | 'avacchain' | 'tempo'",
).describe('The blockchain network for crypto payments, transfers, and deposit destinations.')

export type PaymentNetwork = typeof PaymentNetworkSchema.infer

export const BlockchainAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
  )

export type BlockchainAddress = typeof BlockchainAddressSchema.infer

export const DepositDestinationCryptoSchema = type({
  network: PaymentNetworkSchema,
  address: BlockchainAddressSchema,
}).describe(
  'Crypto-specific deposit destination details. In responses, this object is always present. Contains the network and address for the deposit destination.',
)

export type DepositDestinationCrypto = typeof DepositDestinationCryptoSchema.infer

export const DepositDestinationTargetAccountSchema = type({
  'accountId?': AccountIdSchema.describe(
    'The ID of the CDP Account to which deposited funds should be transferred.',
  ),
  asset: AssetSchema.describe('The symbol of the asset that should land in the target account.'),
  '+': 'reject',
}).describe('The account and asset where incoming deposits should be credited.')

export type DepositDestinationTargetAccount = typeof DepositDestinationTargetAccountSchema.infer

export const DestinationTagSchema = type('string').describe(
  'The destination tag of the onchain address. Destination tags are used by certain networks\n(primarily XRP/Ripple) to identify specific recipients when multiple users share a single address.\nThe tag ensures funds are credited to the correct account within the shared address.\n\nExamples by network:\n- XRP/Ripple: Numeric values like "1234567890" or "123456"\n- Stellar (XLM): Memos which can be text, ID, or hash format\n\nNote: Most networks (Ethereum, Bitcoin, Solana) do not use destination tags.\n',
)

export type DestinationTag = typeof DestinationTagSchema.infer

export const OnchainAddressSchema = type({
  address: BlockchainAddressSchema.describe(
    'The onchain crypto address of the recipient.\n\nExamples:\n- EVM address: 0xabc1234567890abcdef1234567890abcdef123456\n- Solana address: HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT\n- XRP address: rhccc5p23aKiCGFcEqqnjEfLRZ6xEvfy3s\n',
  ),
  network: PaymentNetworkSchema,
  'destinationTag?': DestinationTagSchema,
  asset: AssetSchema.describe(
    'Asset symbol of the payment received by the recipient.\n\n- Supported: `usdc`, `eurc`, `ousd`, `pyusd`, `rlusd`.\n',
  ),
}).describe('The target of the payment is an onchain address.')

export type OnchainAddress = typeof OnchainAddressSchema.infer

export const DepositDestinationTargetOnchainAddressSchema = OnchainAddressSchema.describe(
  'Routes deposited funds to an external onchain address.',
)

export type DepositDestinationTargetOnchainAddress =
  typeof DepositDestinationTargetOnchainAddressSchema.infer

export const DepositDestinationTargetSchema = type(DepositDestinationTargetAccountSchema)
  .or(DepositDestinationTargetOnchainAddressSchema)
  .describe('The intended target for deposited funds.')

export type DepositDestinationTarget = typeof DepositDestinationTargetSchema.infer

export const MetadataSchema = type({
  '[string]': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
}).describe(
  'Optional metadata as key-value pairs. Use this to store additional structured information on a resource, such as customer IDs, order references, or any application-specific data. Up to 10 key/value pairs may be provided. Keys and values are both strings. Keys must be ≤ 40 characters; values must be ≤ 500 characters.',
)

export type Metadata = typeof MetadataSchema.infer

export const CryptoDepositDestinationSchema = type({
  depositDestinationId: DepositDestinationIdSchema,
  accountId: AccountIdSchema,
  type: type("'crypto'").describe('The type of deposit destination.'),
  crypto: DepositDestinationCryptoSchema.describe(
    'Crypto-specific details for this deposit destination. Always populated in responses. Contains the network and address.',
  ),
  'target?': DepositDestinationTargetSchema,
  status: DepositDestinationStatusSchema,
  'metadata?': MetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the deposit destination was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the deposit destination was last updated.'),
}).describe('A cryptocurrency deposit destination.')

export type CryptoDepositDestination = typeof CryptoDepositDestinationSchema.infer

export const FiatAccountNumberSchema = type('string')
  .and(/^[0-9]{4,17}$/)
  .describe('The bank account number.')

export type FiatAccountNumber = typeof FiatAccountNumberSchema.infer

export const DepositDestinationPaymentRailSchema = type("'ach' | 'fedwire'").describe(
  'A payment rail supported by a fiat deposit destination.',
)

export type DepositDestinationPaymentRail = typeof DepositDestinationPaymentRailSchema.infer

export const BankAccountUSSchema = type({
  accountType: type("'us_bank'").describe(
    'The type of bank account, based on the account identification scheme (e.g., `us_bank`).',
  ),
  currency: type("'usd'").describe('The fiat currency for the deposit destination.'),
  bankName: type('string').describe('The name of the bank holding the account.'),
  beneficiaryName: type('string').describe('The name of the account beneficiary.'),
  routingNumber: type('string')
    .and(/^[0-9]{9}$/)
    .describe('The ABA routing number of the bank.'),
  accountNumber: FiatAccountNumberSchema,
  'bankAddress?': type('string').describe(
    'The address of the bank. Present when required by the receiving institution.',
  ),
  'referenceCode?': type('string').describe(
    'A reference code that must be included in the payment memo or reference field so the receiving institution can route the deposit to the correct account. Only present when required by the receiving institution.',
  ),
  supportedRails: type(DepositDestinationPaymentRailSchema)
    .array()
    .describe('The payment rails this account can receive deposits on.'),
}).describe('A US bank account identified by ABA routing number and account number.')

export type BankAccountUS = typeof BankAccountUSSchema.infer

export const DepositDestinationFiatSchema = type(BankAccountUSSchema)
  .and({ accountType: "'us_bank'" })
  .describe(
    'Fiat bank account details for a deposit destination. The `accountType` field indicates the account identification scheme and determines which fields are present.',
  )

export type DepositDestinationFiat = typeof DepositDestinationFiatSchema.infer

export const FiatDepositDestinationSchema = type({
  depositDestinationId: DepositDestinationIdSchema,
  accountId: AccountIdSchema,
  type: type("'fiat'").describe('The type of deposit destination.'),
  fiat: DepositDestinationFiatSchema,
  'target?': DepositDestinationTargetSchema,
  status: DepositDestinationStatusSchema,
  'metadata?': MetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the deposit destination was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the deposit destination was last updated.'),
}).describe(
  'A fiat deposit destination. Represents a single bank account provisioned at a single banking partner. Each deposit destination has one status and one lifecycle. The `fiat` object contains the bank account details, keyed by account type.',
)

export type FiatDepositDestination = typeof FiatDepositDestinationSchema.infer

export const DepositDestinationSchema = type(
  type(CryptoDepositDestinationSchema).and({ type: "'crypto'" }),
)
  .or(type(FiatDepositDestinationSchema).and({ type: "'fiat'" }))
  .describe('A deposit destination for receiving funds to an account.')

export type DepositDestination = typeof DepositDestinationSchema.infer

export const CreateDepositDestinationRequestBaseSchema = type({
  accountId: AccountIdSchema.describe(
    'The ID of the Account, which is a UUID prefixed by the string `account_`, that owns the deposit destination.',
  ),
  type: DepositDestinationTypeSchema,
  'target?': DepositDestinationTargetSchema,
  'metadata?': MetadataSchema,
  'compliance?': ComplianceSchema,
}).describe('Common fields for creating a deposit destination.')

export type CreateDepositDestinationRequestBase =
  typeof CreateDepositDestinationRequestBaseSchema.infer

export const CreateDepositDestinationCryptoSchema = type({
  network: PaymentNetworkSchema,
}).describe('Crypto-specific details for creating a deposit destination.')

export type CreateDepositDestinationCrypto = typeof CreateDepositDestinationCryptoSchema.infer

export const CreateCryptoDepositDestinationRequestSchema = type(
  CreateDepositDestinationRequestBaseSchema,
)
  .and(
    type({
      'type?': "'crypto'",
      crypto: CreateDepositDestinationCryptoSchema.describe(
        'Crypto-specific details. Required when `type` is `crypto`.',
      ),
    }),
  )
  .describe(
    'Request to create a new crypto deposit destination. Provide the crypto-specific details.',
  )

export type CreateCryptoDepositDestinationRequest =
  typeof CreateCryptoDepositDestinationRequestSchema.infer

export const CreateDepositDestinationFiatSchema = type({
  currency: type("'usd'").describe('The fiat currency for the deposit destination.'),
  'paymentRail?': DepositDestinationPaymentRailSchema.describe(
    'Optional. The desired payment rail. When omitted, the server provisions the default banking partner and returns all rails the account supports. When specified, the server selects a banking partner that supports the requested rail.',
  ),
}).describe(
  "Fiat-specific request fields for creating a deposit destination. The server determines the account type and provisioning method based on the account's eligibility. Optionally specify a `paymentRail` to target a specific payment rail, which may influence banking partner selection.",
)

export type CreateDepositDestinationFiat = typeof CreateDepositDestinationFiatSchema.infer

export const CreateFiatDepositDestinationRequestSchema = type(
  CreateDepositDestinationRequestBaseSchema,
).and(
  type({
    'type?': "'fiat'",
    fiat: CreateDepositDestinationFiatSchema.describe(
      'Fiat-specific details. Required when `type` is `fiat`.',
    ),
  }),
)

export type CreateFiatDepositDestinationRequest =
  typeof CreateFiatDepositDestinationRequestSchema.infer

export const CreateDepositDestinationRequestSchema = type(
  type(CreateCryptoDepositDestinationRequestSchema).and({ type: "'crypto'" }),
)
  .or(type(CreateFiatDepositDestinationRequestSchema).and({ type: "'fiat'" }))
  .describe(
    'Request to create a new deposit destination. Provide the type-specific details matching the chosen `type`.',
  )

export type CreateDepositDestinationRequest = typeof CreateDepositDestinationRequestSchema.infer

export const TransferStatusSchema = type(
  "'quoted' | 'processing' | 'completed' | 'failed'",
).describe(
  'The current status of the transfer, indicating what action you need to take next. Required when validateOnly is false.',
)

export type TransferStatus = typeof TransferStatusSchema.infer

export const TransfersAccountSchema = type({
  accountId: AccountIdSchema.describe('The ID of the Account.'),
  asset: AssetSchema.describe(
    'The asset symbol. Supported values are `usdc`, `eurc`, `ousd`, `pyusd`, `rlusd`, `usd`, and `eur`.',
  ),
}).describe('The Account specific details for the transfer.')

export type TransfersAccount = typeof TransfersAccountSchema.infer

export const PaymentMethodIdSchema = type('string')
  .and(/^paymentMethod_[a-f0-9\-]{36}$/)
  .describe(
    'The ID of the Payment Method, which is a UUID prefixed by the string `paymentMethod_`.',
  )

export type PaymentMethodId = typeof PaymentMethodIdSchema.infer

export const PaymentMethodSchema = type({
  paymentMethodId: PaymentMethodIdSchema.describe('The ID of the Payment Method.'),
  asset: AssetSchema.describe('The asset symbol. Supported values are `usd` and `eur`.'),
}).describe('The Payment Method specific details for the transfer.')

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const AchDepositSourceSchema = type({
  currency: AssetSchema.describe('The fiat currency of the ACH deposit (e.g., `usd`).'),
  companyName: type('string')
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The company name from the ACH batch header record. Masked on webhook payloads.'),
  companyEntryDescription: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The company entry description from the ACH batch header record.'),
  'individualIdentificationNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe(
      'The individual identification number from the ACH entry detail record. For Person-to-Person WEB credit Entries, this field is required and contains the name of the consumer Originator. Masked on webhook payloads.',
    ),
}).describe(
  'The originating ACH deposit details for the transfer source. Present when funds were deposited via ACH into a deposit destination.',
)

export type AchDepositSource = typeof AchDepositSourceSchema.infer

export const FedwireDepositSourceSchema = type({
  currency: AssetSchema.describe('The fiat currency of the Fedwire deposit (e.g., `usd`).'),
  omad: type('string')
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      'The Output Message Accountability Data (OMAD), a unique identifier assigned by the Fedwire network to the wire transfer message. Returned empty for entity Fedwire deposits.',
    ),
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe(
      "The originator's bank account number. Masked on webhook payloads. Returned empty for entity Fedwire deposits.",
    ),
  originatorName: type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'The name of the originator. Masked on webhook payloads. Returned empty for entity Fedwire deposits.',
    ),
  'originatorToBeneficiary?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 4'))
    .describe(
      'The Originator to Beneficiary Information (OBI) lines from the Fedwire message. Up to 4 lines, each up to 35 characters. Free-form and may contain identifying information about the originator. Masked on webhook payloads. May be absent for entity Fedwire deposits.',
    ),
}).describe(
  'The originating Fedwire deposit details for the transfer source. Present when funds were deposited via Fedwire into a deposit destination. Sender details (`omad`, `accountNumber`, `originatorName`, and `originatorToBeneficiary`) are not captured for entity-owned Fedwire deposits: the first three are returned empty and `originatorToBeneficiary` may be absent. Match those deposits by deposit destination and reference code rather than by sender.',
)

export type FedwireDepositSource = typeof FedwireDepositSourceSchema.infer

export const TransferSourceSchema = type(
  type(type(type(TransfersAccountSchema).or(PaymentMethodSchema)).or(OnchainAddressSchema)).or(
    AchDepositSourceSchema,
  ),
)
  .or(FedwireDepositSourceSchema)
  .describe('The source of the transfer.')

export type TransferSource = typeof TransferSourceSchema.infer

export const EmailAddressSchema = type({
  email: EmailSchema.describe(
    'The email address of the recipient. The recipient will need to have an account with Coinbase or onboard to Coinbase to receive the payment.',
  ),
}).describe('The target of the payment is an email address.')

export type EmailAddress = typeof EmailAddressSchema.infer

export const EmailInstrumentSchema = type(EmailAddressSchema)
  .and(
    type({ asset: AssetSchema.describe('Asset symbol of the payment received by the recipient.') }),
  )
  .describe('The target of the payment is an email address.')

export type EmailInstrument = typeof EmailInstrumentSchema.infer

export const TransferTargetSchema = type(
  type(type(TransfersAccountSchema).or(PaymentMethodSchema)).or(OnchainAddressSchema),
)
  .or(EmailInstrumentSchema)
  .describe('The target of the transfer.')

export type TransferTarget = typeof TransferTargetSchema.infer

export const TransferExchangeRateSchema = type({
  sourceAsset: AssetSchema.describe('The asset being converted from.'),
  targetAsset: AssetSchema.describe('The asset being converted to.'),
  rate: type('string').describe(
    'The exchange rate value as a decimal string. Indicates how many units of the target asset equal one unit of the source asset.',
  ),
}).describe(
  'Exchange rate information for currency conversion. The rate indicates how much of the target asset is equivalent to one unit of the source asset.',
)

export type TransferExchangeRate = typeof TransferExchangeRateSchema.infer

export const TransferFeeSchema = type({
  type: type("'bank' | 'conversion' | 'network' | 'other'").describe(
    'The type of the fee, indicating its purpose.',
  ),
  amount: type('string').describe(
    'The amount of the fee in units of the asset specified by `asset`.',
  ),
  asset: AssetSchema.describe('The asset symbol.'),
}).describe('A single fee for a transfer.')

export type TransferFee = typeof TransferFeeSchema.infer

export const TransferFeesSchema = type(TransferFeeSchema)
  .array()
  .describe(
    'The fees associated with this transfer. Different transfer types have different fee structures.\n\n**NOTE:** These examples are not exhaustive.\n\nCommon examples:\n* **Crypto transfers**: Network fees (gas) paid in the native token\n* **Fiat conversions**: Processing fees + exchange fees in USD\n* **Wire transfers**: Wire fees ($15) + processing fees ($5) in USD\n* **Crypto conversions**: Spread fees paid in the source asset.',
  )

export type TransferFees = typeof TransferFeesSchema.infer

export const TransferEstimateSchema = type({
  'exchangeRate?': TransferExchangeRateSchema.describe(
    'The estimated exchange rate at the time this estimate was captured.',
  ),
  'targetAmount?': type('string').describe(
    'Estimated amount of the target asset that will be received, as a decimal string in standard unit denomination.',
  ),
  'targetAsset?': AssetSchema.describe('The asset symbol of the estimated target amount.'),
  'fees?': TransferFeesSchema.describe(
    'The estimated fees at the time this estimate was captured.',
  ),
  estimatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this estimate was captured.'),
}).describe(
  "Captures estimated values for transfers where amounts can't be guaranteed (e.g., USDC -> EURC).\n\nThe values in `estimate` are not modified after a transfer is executed. They are preserved as an immutable record of the original pre-execution snapshot.\n\nThe actual executed values are populated in the `transfer` resource post-execution.",
)

export type TransferEstimate = typeof TransferEstimateSchema.infer

export const TransferFailureCodeSchema = type(
  "'risk_review_rejected' | 'insufficient_balance' | 'quote_validation_failed' | 'validation_failed' | 'timeout' | 'reversed' | 'provider_error' | 'internal_error' | 'capability_rejected' | 'generic_failure'",
).describe(
  'A stable, machine-readable code indicating why the transfer reached the terminal `failed` state. New values may be added over time, so clients should tolerate an unrecognized value by falling back to `failureMessage`. See the [failures reference](https://docs.cdp.coinbase.com/api-reference/v2/failures#transfers) for per-code detail, including retry guidance.',
)

export type TransferFailureCode = typeof TransferFailureCodeSchema.infer

export const TransferFailureDetailsSchema = type({
  failureCode: TransferFailureCodeSchema,
  failureMessage: type('string').describe(
    'A human-readable description of why the transfer failed.',
  ),
  failureLink: UrlSchema.describe(
    'A link to documentation with detail on this `failureCode`, including cause, resolution steps, and retry guidance.',
  ),
}).describe(
  'Structured, machine-readable information about why a transfer failed. Always present when `status` is `failed` (a `generic_failure` code is used when no more specific code applies), and omitted otherwise.',
)

export type TransferFailureDetails = typeof TransferFailureDetailsSchema.infer

export const DepositDestinationReferenceSchema = type({ id: DepositDestinationIdSchema }).describe(
  'A reference to the deposit destination associated with the transfer.',
)

export type DepositDestinationReference = typeof DepositDestinationReferenceSchema.infer

export const TravelRuleStatusSchema = type("'incomplete' | 'completed'").describe(
  'The status of a travel rule submission.',
)

export type TravelRuleStatus = typeof TravelRuleStatusSchema.infer

export const TransferDetailsSchema = type({
  'depositDestination?': DepositDestinationReferenceSchema,
  'onchainTransactions?': type(
    type({
      transactionHash: type('string').describe('The transaction hash.'),
      network: PaymentNetworkSchema,
    }).describe('An onchain transaction associated with the transfer.'),
  )
    .array()
    .describe('The onchain transactions associated with the transfer.'),
  'travelRule?': type({
    'status?': TravelRuleStatusSchema,
    'statusMessage?': type('string').describe(
      'Additional details about the current travel rule status. For example, when status is `incomplete`, this may indicate the specific missing information required to proceed.',
    ),
  }).describe(
    'Travel rule compliance status for deposit transfers. Present when the transfer requires travel rule information.',
  ),
}).describe(
  'Additional details about the transfer. For example, if the transfer was sent to a deposit destination, the information about that destination will be included in this field.',
)

export type TransferDetails = typeof TransferDetailsSchema.infer

export const TransferSchema = type({
  'transferId?': type('string').describe(
    'The ID of the transfer. Required when validateOnly is false.',
  ),
  'status?': TransferStatusSchema,
  source: TransferSourceSchema,
  target: TransferTargetSchema,
  'sourceAmount?': type('string').describe(
    'The amount of the source asset that will be transferred out, as a decimal string in standard unit denomination.',
  ),
  'sourceAsset?': AssetSchema.describe('The asset symbol of the source amount.'),
  'targetAmount?': type('string').describe(
    'The amount of the target asset received, as a decimal string in standard unit denomination. May be omitted in the `quoted` state if the value cannot be guaranteed; see `estimate.targetAmount` for the expected value. Populated with the actual executed amount once the transfer completes.',
  ),
  'targetAsset?': AssetSchema.describe('The asset symbol of the target amount.'),
  'exchangeRate?': TransferExchangeRateSchema.describe(
    'Exchange rate information for currency conversion. The rate indicates how much of the target asset is equivalent to one unit of the source asset. May be omitted in the `quoted` state if the rate cannot be guaranteed; see `estimate.exchangeRate` for the expected rate. Populated with the actual executed rate once the transfer completes.',
  ),
  'fees?': TransferFeesSchema.describe(
    'The fees associated with this transfer. Different transfer types have different fee structures. May be omitted in the `quoted` state if the fees cannot be guaranteed; see `estimate.fees` for the expected fees. Populated with the actual fees once the transfer completes.',
  ),
  'estimate?': TransferEstimateSchema,
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the transfer was completed.'),
  'failureReason?': type('string').describe(
    'The reason for failure, if the transfer failed. Only present when status is `failed`.',
  ),
  'failureDetails?': TransferFailureDetailsSchema.describe(
    'Structured, machine-readable failure information. Always present when status is `failed` (a `generic_failure` code is used when no more specific code applies), and omitted otherwise. Prefer this over the free-text `failureReason` for programmatic error handling.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when this transfer will expire if not executed. Only present for `quoted` status. A new transfer must be created to obtain an updated quote after expiration. Required when validateOnly is false.',
  ),
  'executedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transfer was executed and moved to processing. Only present when status has progressed beyond `quoted`.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the transfer was created. Required when validateOnly is false.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transfer was last updated. Required when validateOnly is false.',
  ),
  'metadata?': MetadataSchema,
  'details?': TransferDetailsSchema,
}).describe(
  'A Transfer represents all the information needed to execute a transfer and tracks the lifecycle of a transfer from initiation through completion or failure.',
)

export type Transfer = typeof TransferSchema.infer

export const CreateTransferSourceSchema = TransfersAccountSchema.describe(
  'The source of the transfer.',
)

export type CreateTransferSource = typeof CreateTransferSourceSchema.infer

export const PositiveDecimalSchema = type('string')
  .and(/^\+?(?:(?:0*[1-9]\d*)(?:\.\d*)?|0*\.\d*[1-9]\d*)$/)
  .describe('A positive decimal string without scientific notation or whitespace.')

export type PositiveDecimal = typeof PositiveDecimalSchema.infer

export const IsIntermediarySchema = type('boolean').describe(
  "Indicates whether **Coinbase is acting as the intermediary Virtual Asset Service Provider (VASP)**, and your organization is acting as an originating VASP on behalf of your own end customer.\n\n**Background:**\n\nThe Travel Rule (FATF Recommendation 16) requires VASPs to collect and share certain information about virtual asset transfers. If your organization is a VASP, and you are acting on behalf of your end customer, you must provide additional Travel Rule data to satisfy compliance requirements.\n\n**Set to `true` when** your organization is itself a VASP acting on behalf of your own end customer (the true originator).\n\n**Set to `false` (or omit) when** your organization is not itself a VASP acting on behalf of an end customer — for example, if the virtual assets involved are your organization's own funds.\n\n**Impact on required fields:**\n\nWhen `isIntermediary` is `true`, you must provide the `originator` object with the following details:\n- The originator's (i.e. your end customer's) name\n- The originator's address\n- The originating institution (`financialServiceProvider` object with `name`, `address`, and `identifier`)\n- The originator's `accountNumber` at that institution when the originator is not directly custodied; omit otherwise\n\nIn certain jurisdictions, `personalId` and `dateOfBirth` must also reflect the **original sender's** identity — not your organization's. These fields will not be auto-populated from any internal KYC data when `isIntermediary` is `true`.\n",
)

export type IsIntermediary = typeof IsIntermediarySchema.infer

export const FinancialServiceProviderIdentifierSchema = type({
  type: type("'registry_id' | 'lei'").describe(
    'The identifier scheme used by `value`. Accepted schemes depend on the party; see the `financialServiceProvider` property on each party.',
  ),
  value: type('string').describe(
    'The identifier value, in the scheme declared by `type`: a UUID for `registry_id`, or a 20-character ISO 17442 LEI for `lei`.',
  ),
}).describe(
  'Identifier for a financial service provider. The scheme in `type` determines how `value` is interpreted and validated.',
)

export type FinancialServiceProviderIdentifier =
  typeof FinancialServiceProviderIdentifierSchema.infer

export const FinancialServiceProviderSchema = type({
  'name?': type('string').describe('Display name of the financial service provider.'),
  'identifier?': FinancialServiceProviderIdentifierSchema,
  'address?': PhysicalAddressSchema,
}).describe(
  "A financial service provider associated with a travel rule party: the institution that holds the party's account and moves funds on their behalf. Use this instead of the deprecated `financialInstitution` and `virtualAssetServiceProvider` inputs.",
)

export type FinancialServiceProvider = typeof FinancialServiceProviderSchema.infer

export const TravelRulePartySchema = type({
  'name?': type('string').describe('Full name of the party.'),
  'address?': PhysicalAddressSchema,
  'financialInstitution?': type('string').describe(
    'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with a typed `identifier` — `registry_id` on\n> the beneficiary, `registry_id` or `lei` on the intermediary send originator.\n> Do not send both fields for the same party.',
  ),
  'financialServiceProvider?': FinancialServiceProviderSchema.describe(
    'Structured financial service provider for this party. On the beneficiary, `identifier.type` must be `registry_id`. On the originator, either `registry_id` or `lei` is accepted, and only when `isIntermediary` is true.',
  ),
}).describe('Information about a party (originator or beneficiary) for travel rule compliance.')

export type TravelRuleParty = typeof TravelRulePartySchema.infer

export const DateOfBirthSchema = type({
  'day?': type('string')
    .and(/^[0-9]{2}$/)
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe('Day of birth (01-31).'),
  'month?': type('string')
    .and(/^[0-9]{2}$/)
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe('Month of birth (01-12).'),
  'year?': type('string')
    .and(/^[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('Year of birth (four digits).'),
}).describe('Date of birth.')

export type DateOfBirth = typeof DateOfBirthSchema.infer

export const TravelRuleOriginatorSchema = type(TravelRulePartySchema)
  .and(
    type({
      'accountNumber?': type('string').describe(
        "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
      ),
      'virtualAssetServiceProvider?': type({
        'identifier?': type('string').describe(
          'Identifier of the originating Virtual Asset Service Provider (VASP), passed through as provided.',
        ),
        'name?': type('string').describe(
          'The name of the originating Virtual Asset Service Provider (VASP).',
        ),
        'address?': PhysicalAddressSchema.describe(
          'The address of the originating Virtual Asset Service Provider (VASP).',
        ),
      }).describe(
        'Information about the originating Virtual Asset Service Provider (VASP) that\nhandles cryptocurrency or other virtual assets on behalf of customers.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider` with the same `name` and `address` and a typed\n> `identifier`. This party, the intermediary send originator, accepts\n> `identifier.type` of `registry_id` (a UUID) or `lei`. The legacy `identifier`\n> string is passed through unchanged and is not converted into a typed\n> identifier. Do not send this field and `financialServiceProvider` for the\n> same party.',
      ),
      'personalId?': type('string').describe(
        "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
      ),
      'dateOfBirth?': DateOfBirthSchema.describe(
        'Date of birth of the originator. Required by certain jurisdictions (such as Coinbase Luxembourg) to satisfy Travel Rule reporting obligations.',
      ),
    }),
  )
  .describe('Originator (sender) party.')

export type TravelRuleOriginator = typeof TravelRuleOriginatorSchema.infer

export const TravelRuleBeneficiarySchema = type(TravelRulePartySchema)
  .and(
    type({
      'walletType?': type("'custodial' | 'self_custody'").describe(
        "The type of the beneficiary's wallet.",
      ),
    }),
  )
  .describe('Beneficiary (receiver) party.')

export type TravelRuleBeneficiary = typeof TravelRuleBeneficiarySchema.infer

export const TravelRuleSchema = type({
  'isSelf?': type('boolean').describe(
    'Indicates whether the user attests that the receiving wallet belongs to them.',
  ),
  'isIntermediary?': IsIntermediarySchema,
  'attestVerifiedWalletOwnership?': type('boolean').describe(
    "When `true`, you attest that the beneficiary's wallet ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this transfer.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the beneficiary's wallet ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
  ),
  'originator?': TravelRuleOriginatorSchema,
  'beneficiary?': TravelRuleBeneficiarySchema,
}).describe(
  'Required Travel Rule fields differ by region. These requirements are determined based on which Coinbase entity the customer has signed the service agreement for.',
)

export type TravelRule = typeof TravelRuleSchema.infer

export const TransferRequestSchema = type({
  source: CreateTransferSourceSchema,
  target: TransferTargetSchema,
  amount: PositiveDecimalSchema.describe(
    'The amount of the transfer, as a decimal string in standard unit denomination of the asset specified by `asset` (e.g., "100.00" for 100 USD, "0.05" for 0.05 ETH).',
  ),
  asset: AssetSchema.describe(
    'The symbol of the asset for the amount. It must match the asset of the source when `amountType` is `source` (the default), or the asset of the target when `amountType` is `target`.',
  ),
  'amountType?': type("'target' | 'source'").describe(
    'Specifies whether the given amount is to be received by the target or taken from the source.\n\n- `target`: The transfer `target` receives the exact value specified in `amount`. Fees are added to the amount taken from the transfer `source`.\n- `source`: The transfer `target` receives the value specified in `amount`, minus any fees.\n',
  ),
  'validateOnly?': type('boolean').describe(
    'If true, validates the transfer without initiating it.  If the request is valid, a 2xx will be returned. If the request is invalid, a 4xx error will be returned. The response will include an errorType, for e.g. invalid_target if the specified target cannot receive funds.',
  ),
  execute: type('boolean').describe(
    'Whether to immediately execute the transfer. If false, the transfer will be created in quoted status and must be executed manually via the /execute endpoint.',
  ),
  'metadata?': MetadataSchema,
  'travelRule?': TravelRuleSchema.describe(
    'Travel Rule compliance information for this transfer. Required for transfers to external wallets above regulatory thresholds. Fields required differ by region and Coinbase contracting entity.',
  ),
}).describe('A request to create a transfer.')

export type TransferRequest = typeof TransferRequestSchema.infer

export const DepositTravelRuleVaspSchema = type({
  'identifier?': type('string').describe(
    'Identifier of the Virtual Asset Service Provider (VASP), passed through as provided.',
  ),
  'name?': type('string').describe('The name of the Virtual Asset Service Provider (VASP).'),
}).describe(
  'Information about the Virtual Asset Service Provider (VASP) for a deposit\ntravel rule submission.\n\n> **Deprecation Notice:** Superseded by\n> `DepositTravelRuleOriginator.financialServiceProvider`. Accepted for backward\n> compatibility; no removal date has been announced. The deposit originator\n> accepts `identifier.type: registry_id` only, as a UUID; `lei` is rejected. The\n> legacy `identifier` string is passed through unchanged and is not a substitute\n> for a registry ID. Do not send this field and `financialServiceProvider` for the\n> same party.',
)

export type DepositTravelRuleVasp = typeof DepositTravelRuleVaspSchema.infer

export const DepositTravelRuleOriginatorSchema = type({
  'accountNumber?': type('string').describe(
    "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
  ),
  'name?': type('string').describe('Full name of the originator.'),
  'address?': PhysicalAddressSchema,
  'financialInstitution?': type('string').describe(
    'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with `identifier.type: registry_id`. Do not\n> send both fields for the same party.',
  ),
  'virtualAssetServiceProvider?': DepositTravelRuleVaspSchema,
  'financialServiceProvider?': FinancialServiceProviderSchema.describe(
    'Structured financial service provider for the originator. `identifier.type` must be `registry_id`; `lei` is not accepted on deposit submissions.',
  ),
  'personalId?': type('string').describe(
    "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
  ),
  'dateOfBirth?': DateOfBirthSchema.describe('Date of birth of the originator.'),
  'walletType?': type("'custodial' | 'self_custody'").describe(
    "The type of the originator's wallet.",
  ),
}).describe('Originator information for a deposit travel rule submission.')

export type DepositTravelRuleOriginator = typeof DepositTravelRuleOriginatorSchema.infer

export const DepositTravelRuleBeneficiarySchema = type({
  'name?': type('string').describe('Full name of the beneficiary.'),
}).describe('Beneficiary information for a deposit travel rule submission.')

export type DepositTravelRuleBeneficiary = typeof DepositTravelRuleBeneficiarySchema.infer

export const DepositTravelRuleRequestSchema = type({
  'isSelf?': type('boolean').describe(
    'Indicates whether the user attests that the originating wallet belongs to them.',
  ),
  'isIntermediary?': IsIntermediarySchema,
  'attestVerifiedWalletOwnership?': type('boolean').describe(
    "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
  ),
  'originator?': DepositTravelRuleOriginatorSchema.describe(
    'Originator information for the travel rule submission.',
  ),
  'beneficiary?': DepositTravelRuleBeneficiarySchema.describe(
    'Beneficiary information for the travel rule submission.',
  ),
}).describe(
  'Request body for submitting travel rule information for a deposit transfer. Required fields vary by jurisdiction.',
)

export type DepositTravelRuleRequest = typeof DepositTravelRuleRequestSchema.infer

export const DepositTravelRuleResponseSchema = type({
  status: TravelRuleStatusSchema,
  'missingFields?': type('string[]').describe(
    'List of field paths that are still required to complete travel rule compliance. Each entry is a dot-separated path (e.g., "originator.name", "originator.address.countryCode"). Empty when status is "completed".',
  ),
  'reason?': type('string').describe(
    'Additional context about the current status. Present when status is `incomplete` to explain what needs to be fixed before the transfer can proceed.',
  ),
}).describe('Response from submitting travel rule information for a deposit transfer.')

export type DepositTravelRuleResponse = typeof DepositTravelRuleResponseSchema.infer

export const PaymentSessionIdSchema = type('string')
  .and(/^paymentSession_[a-f0-9\-]{36}$/)
  .describe('The ID of the payment session, a UUID prefixed by `paymentSession_`.')

export type PaymentSessionId = typeof PaymentSessionIdSchema.infer

export const PaymentTargetNetworkSchema = type("'base' | 'base-sepolia'").describe(
  'The blockchain network supported for payment session targets. Testnet networks are only available in sandbox environments.',
)

export type PaymentTargetNetwork = typeof PaymentTargetNetworkSchema.infer

export const PaymentTargetWalletSchema = type({
  address: BlockchainAddressSchema.describe('The blockchain address of the recipient.'),
  'network?': PaymentTargetNetworkSchema.describe('The blockchain network for the payment.'),
}).describe('A blockchain wallet address used as a payment target (merchant recipient).')

export type PaymentTargetWallet = typeof PaymentTargetWalletSchema.infer

export const PaymentSessionTargetSchema = type(PaymentTargetWalletSchema)
  .or(TransfersAccountSchema)
  .describe('The target of the payment.')

export type PaymentSessionTarget = typeof PaymentSessionTargetSchema.infer

export const PaymentExpiriesSchema = type({
  'authorizationExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp after which authorization attempts are rejected. Defaults to now + 1 day if omitted. The session remains in its current pre-authorization status; the merchant must explicitly cancel the session.',
  ),
  'captureExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp after which capture attempts are rejected. Defaults to now + 7 days if omitted. The session remains in its current status; the merchant must explicitly void to release uncaptured funds.',
  ),
  'refundExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp after which refund attempts are rejected. Defaults to now + 30 days if omitted. The session remains in its current status; the refund window is simply closed.',
  ),
}).describe(
  'Deadlines for each stage of the payment session lifecycle. All fields are optional; when omitted from a create request, the following defaults apply: `authorizationExpiresAt` = now + 1 day, `captureExpiresAt` = now + 7 days, `refundExpiresAt` = now + 30 days.\n\nExpiries must satisfy `authorizationExpiresAt` ≤ `captureExpiresAt` ≤ `refundExpiresAt`. The API returns a 400 error if this constraint is violated.\n\nEach deadline acts as a guard — after it passes, the corresponding action is rejected, but the session remains in its current status. No automatic state transitions occur; the merchant must take explicit action (e.g., cancel or void) to move the session to a terminal state.',
)

export type PaymentExpiries = typeof PaymentExpiriesSchema.infer

export const PaymentSourceNetworkSchema = type(
  "'arbitrum' | 'arbitrum-sepolia' | 'avalanche' | 'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'optimism' | 'optimism-sepolia' | 'polygon' | 'polygon-amoy' | 'solana' | 'solana-devnet'",
).describe(
  'The blockchain network supported for payment session sources. Testnet networks are only available in sandbox environments.',
)

export type PaymentSourceNetwork = typeof PaymentSourceNetworkSchema.infer

export const PaymentSourceWalletSchema = type({
  address: BlockchainAddressSchema.describe('The blockchain address of the payer.'),
  'network?': PaymentSourceNetworkSchema.describe('The blockchain network for the payment.'),
  'asset?': AssetSchema.describe('The asset used for the payment.'),
}).describe('A blockchain wallet address used as a payment source.')

export type PaymentSourceWallet = typeof PaymentSourceWalletSchema.infer

export const PaymentSourceCoinbaseSchema = type({
  coinbaseUserId: type('string').describe('The unique identifier of the payer within Coinbase.'),
}).describe('A Coinbase account authenticated via OAuth, used as a payment source.')

export type PaymentSourceCoinbase = typeof PaymentSourceCoinbaseSchema.infer

export const PaymentSessionSourceSchema = type(PaymentSourceWalletSchema)
  .or(PaymentSourceCoinbaseSchema)
  .describe(
    'The source of the payment. Can be either an onchain wallet address or a Coinbase account authenticated via OAuth.',
  )

export type PaymentSessionSource = typeof PaymentSessionSourceSchema.infer

export const PaymentSessionStatusSchema = type(
  "'created' | 'canceled' | 'authorization_pending' | 'authorization_succeeded' | 'authorization_failed' | 'capture_pending' | 'capture_succeeded' | 'capture_failed' | 'void_pending' | 'void_succeeded' | 'void_failed' | 'refund_pending' | 'refund_succeeded' | 'refund_failed'",
).describe(
  'The most recent meaningful event on the payment session.\nFor session-level milestones the value is one of `created` or `canceled`. For action outcomes the value follows the pattern `{action}_{result}` — e.g. `authorization_succeeded`, `capture_pending`, `refund_failed`.',
)

export type PaymentSessionStatus = typeof PaymentSessionStatusSchema.infer

export const PaymentSessionBalancesSchema = type({
  'capturable?': type('string').describe(
    'Authorized funds not yet captured or voided. Decreases with each capture or void.',
  ),
  'captured?': type('string').describe('Total funds captured across all captures.'),
  'refundable?': type('string').describe(
    'Captured funds not yet refunded. Equals `captured` minus `refunded`.',
  ),
  'refunded?': type('string').describe('Total funds refunded across all refunds.'),
}).describe(
  "Running totals tracking how funds move through the session. All amounts are decimal representations denominated in the session's `asset`.",
)

export type PaymentSessionBalances = typeof PaymentSessionBalancesSchema.infer

export const AuthorizationIdSchema = type('string')
  .and(/^authorization_[a-f0-9\-]{36}$/)
  .describe('The ID of the authorization, a UUID prefixed by `authorization_`.')

export type AuthorizationId = typeof AuthorizationIdSchema.infer

export const PaymentActionStatusSchema = type("'pending' | 'succeeded' | 'failed'").describe(
  'The current status of a payment action (authorization, capture, void, or refund).',
)

export type PaymentActionStatus = typeof PaymentActionStatusSchema.infer

export const PaymentErrorSchema = type({
  'code?': type('string').describe('A machine-readable error code.'),
  'message?': type('string').describe('A human-readable description of the error.'),
  'occurredAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the error occurred.'),
}).describe('An error that occurred during a payment operation.')

export type PaymentError = typeof PaymentErrorSchema.infer

export const ExternalReferenceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    "A merchant-provided internal identifier for a resource from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
  )

export type ExternalReferenceId = typeof ExternalReferenceIdSchema.infer

export const CustomerReferenceCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A short customer-facing reference for an operation. It must not contain personally identifiable information (PII) or payment credentials.',
  )

export type CustomerReferenceCode = typeof CustomerReferenceCodeSchema.infer

export const OperationCustomerDisplaySchema = type({
  'referenceCode?': CustomerReferenceCodeSchema.describe(
    'A short customer-facing reference code for this payment operation.',
  ),
}).describe('Customer-facing display information for a payment operation.')

export type OperationCustomerDisplay = typeof OperationCustomerDisplaySchema.infer

export const OnchainTransactionSchema = type({
  transactionHash: type('string').describe('The blockchain transaction hash.'),
  network: PaymentSourceNetworkSchema.describe(
    'The blockchain network the transaction occurred on.',
  ),
}).describe('An onchain transaction associated with a payment action.')

export type OnchainTransaction = typeof OnchainTransactionSchema.infer

export const AuthorizationSchema = type({
  'authorizationId?': AuthorizationIdSchema.describe('The unique identifier of the authorization.'),
  'paymentSessionId?': PaymentSessionIdSchema.describe(
    'The ID of the payment session this authorization belongs to.',
  ),
  'status?': PaymentActionStatusSchema.describe('The current status of the authorization.'),
  'amount?': type('string').describe(
    "A decimal representation of the authorized amount, denominated in the session's `asset`.",
  ),
  'error?': PaymentErrorSchema,
  'message?': type('string').describe(
    'A human-readable message describing the outcome or status for display. Returned for x402 authorizations; omitted for other authorization flows unless documented otherwise.',
  ),
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "A merchant-provided internal identifier for this authorization, from the merchant's own system—not visible to the payer. Present only when supplied on the authorization request.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Customer-facing display data for this authorization, shown to the payer. Present when supplied on the authorization request or when the session's `orderCode` fallback applies; otherwise omitted.",
  ),
  'source?': PaymentSessionSourceSchema.describe(
    "The payer for this authorization. For wallet authorizations, this is the blockchain address that signed the payloads. For Coinbase authorizations, this is the authenticated Coinbase account. This value is also reflected on the parent payment session's `source` field after a successful authorization.",
  ),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe('The onchain transactions associated with this authorization.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the authorization was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the authorization was last updated.'),
}).describe(
  "A hold placed on the payer's funds. Once authorized, the merchant can capture (collect) the funds. Only one authorization is allowed per session.",
)

export type Authorization = typeof AuthorizationSchema.infer

export const CaptureIdSchema = type('string')
  .and(/^capture_[a-f0-9\-]{36}$/)
  .describe('The ID of the capture, a UUID prefixed by `capture_`.')

export type CaptureId = typeof CaptureIdSchema.infer

export const CaptureSchema = type({
  'captureId?': CaptureIdSchema.describe('The unique identifier of the capture.'),
  'paymentSessionId?': PaymentSessionIdSchema.describe(
    'The ID of the payment session this capture belongs to.',
  ),
  'status?': PaymentActionStatusSchema.describe('The current status of the capture.'),
  'amount?': type('string').describe(
    "A decimal representation of the captured amount, denominated in the session's `asset`.",
  ),
  finalCapture: type('boolean').describe(
    'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
  ),
  'error?': PaymentErrorSchema,
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "A merchant-provided internal identifier for this capture, from the merchant's own system—not visible to the payer. A manual capture uses the caller-provided value; an auto-capture reuses the authorization's value and omits it when the authorization omitted it. It never falls back to `PaymentSession.externalReferenceId`.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Customer-facing display data for this capture, shown to the payer. A manual capture falls back to the session's `orderCode` when `referenceCode` is omitted; an auto-capture reuses the authorization's `referenceCode`.",
  ),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe('The onchain transactions associated with this capture.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the capture was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the capture was last updated.'),
}).describe(
  "A collection of authorized funds. Multiple partial captures are allowed up to the authorized amount. Each capture settles funds to the merchant's target.",
)

export type Capture = typeof CaptureSchema.infer

export const VoidIdSchema = type('string')
  .and(/^void_[a-f0-9\-]{36}$/)
  .describe('The ID of the void, a UUID prefixed by `void_`.')

export type VoidId = typeof VoidIdSchema.infer

export const VoidSchema = type({
  'voidId?': VoidIdSchema.describe('The unique identifier of the void.'),
  'paymentSessionId?': PaymentSessionIdSchema.describe(
    'The ID of the payment session this void belongs to.',
  ),
  'status?': PaymentActionStatusSchema.describe('The current status of the void.'),
  'amount?': type('string').describe(
    "A decimal representation of the voided amount, denominated in the session's `asset`.",
  ),
  'error?': PaymentErrorSchema,
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "A merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer. Present only when supplied on the create void request.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Customer-facing display data for this void, shown to the payer. Present when supplied on the create void request or when the session's `orderCode` fallback applies; otherwise omitted.",
  ),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe('The onchain transactions associated with this void.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the void was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the void was last updated.'),
}).describe(
  'A release of uncaptured authorized funds back to the payer. Voids release all remaining capturable funds in a single operation, including after partial refunds as long as a capturableAmount remains.',
)

export type Void = typeof VoidSchema.infer

export const RefundIdSchema = type('string')
  .and(/^refund_[a-f0-9\-]{36}$/)
  .describe('The ID of the refund, a UUID prefixed by `refund_`.')

export type RefundId = typeof RefundIdSchema.infer

export const RefundWalletSchema = type({
  address: BlockchainAddressSchema.describe(
    'The onchain crypto address from which to fund the refund.',
  ),
}).describe(
  'An onchain address from which funds are pulled to fund the refund. Network and asset are inferred from the payment session.',
)

export type RefundWallet = typeof RefundWalletSchema.infer

export const RefundCoinbaseSchema = type({
  coinbaseUserId: type('string').describe('The unique identifier of the Coinbase retail account.'),
  asset: AssetSchema.describe('The asset to refund. Currently only `usdc` is supported.'),
}).describe(
  "The merchant's Coinbase retail account the refund is paid from, identified by `coinbaseUserId`.",
)

export type RefundCoinbase = typeof RefundCoinbaseSchema.infer

export const RefundSourceSchema = type(type(TransfersAccountSchema).or(RefundWalletSchema))
  .or(RefundCoinbaseSchema)
  .describe(
    'The source from which a refund is funded: a CDP account (`accountId`), an onchain address (`address`), or a Coinbase retail account (`coinbaseUserId`).',
  )

export type RefundSource = typeof RefundSourceSchema.infer

export const RefundSchema = type({
  'refundId?': RefundIdSchema.describe('The unique identifier of the refund.'),
  'paymentSessionId?': PaymentSessionIdSchema.describe(
    'The ID of the payment session this refund belongs to.',
  ),
  'source?': RefundSourceSchema.describe(
    'The source from which the refund is funded. Can be a CDP account, an onchain address, or a Coinbase retail account.',
  ),
  'status?': PaymentActionStatusSchema.describe('The current status of the refund.'),
  'amount?': type('string').describe(
    "A decimal representation of the refunded amount, denominated in the session's `asset`.",
  ),
  'reason?': type('string').describe('The reason for the refund.'),
  'error?': PaymentErrorSchema,
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "A merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer. Present only when supplied on the create refund request.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Customer-facing display data for this refund, shown to the payer. Present when supplied on the create refund request or when the session's `orderCode` fallback applies; otherwise omitted.",
  ),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe('The onchain transactions associated with this refund.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the refund was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the refund was last updated.'),
}).describe(
  'A return of previously captured funds to the payer. Multiple partial refunds are allowed up to the total captured amount.',
)

export type Refund = typeof RefundSchema.infer

export const PaymentRedirectSchema = type({
  'failureUrl?': UrlSchema.describe('The URL to redirect the payer to on payment failure.'),
  'successUrl?': UrlSchema.describe('The URL to redirect the payer to on payment success.'),
}).describe(
  'Redirect URLs used to direct the payer after a web-based payment flow completes or fails.',
)

export type PaymentRedirect = typeof PaymentRedirectSchema.infer

export const CustomerDisplaySchema = type({
  'merchantName?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      "The merchant name to display on the payment UI. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
    ),
  'displayAmount?': type({
    amount: type('string').describe('The display amount as a decimal string (e.g., `"1.37"`).'),
    currency: type('string').describe(
      'An ISO 4217 currency code in lowercase for the display amount (e.g., `cad`, `usd`).',
    ),
  }).describe(
    "The amount to present to the payer, which may differ from the authoritative settlement amount and asset. Commonly used when the payer's local currency differs from the settlement currency (e.g., charging in USD but displaying the equivalent in CAD). Stored and returned as-is — no cross-validation is performed against the authoritative `amount` and `asset`. Both `amount` and `currency` must be provided together.",
  ),
  'orderCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'A customer-visible code for the overall order. When omitted, CDP generates one and returns it. It must not contain personally identifiable information (PII) or payment credentials.',
    ),
}).describe(
  'Merchant-provided display data shown to the payer during checkout. All fields are informational only — stored and returned as-is, with no effect on payment processing, settlement, or validation.',
)

export type CustomerDisplay = typeof CustomerDisplaySchema.infer

export const PaymentSessionSchema = type({
  'paymentSessionId?': PaymentSessionIdSchema.describe(
    'The unique identifier of the payment session.',
  ),
  'entityId?': type('string').describe('The ID of the entity that owns the payment session.'),
  'amount?': type('string').describe(
    'A decimal representation of the payment amount, denominated in `asset`.',
  ),
  'asset?': AssetSchema.describe('The symbol of the asset for the payment amount.'),
  'target?': PaymentSessionTargetSchema.describe('The target of the payment session.'),
  'autoCapture?': type('boolean').describe(
    'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
  ),
  'expiries?': PaymentExpiriesSchema,
  'source?': PaymentSessionSourceSchema.describe(
    'The source of the payment session. Set after a successful authorization. Not present before authorization.',
  ),
  'status?': PaymentSessionStatusSchema.describe(
    'The most recent meaningful event on the payment session.',
  ),
  'balances?': PaymentSessionBalancesSchema,
  'authorizations?': type(AuthorizationSchema)
    .array()
    .describe('The authorizations for this payment session.'),
  'captures?': type(CaptureSchema).array().describe('The captures for this payment session.'),
  'voids?': type(VoidSchema).array().describe('The voids for this payment session.'),
  'refunds?': type(RefundSchema).array().describe('The refunds for this payment session.'),
  'url?': UrlSchema.describe(
    'A URL to the hosted payment page where the payer can complete this payment session.',
  ),
  'x402Url?': UrlSchema.describe(
    'URL for the hosted x402 payment flow. This endpoint expects an HTTP **POST** request (for example, submitting the x402 payment via request headers); do not treat it as a page opened with GET alone. Only present when the payment target supports a wallet source.',
  ),
  'redirect?': PaymentRedirectSchema,
  'customerDisplay?': CustomerDisplaySchema,
  'metadata?': MetadataSchema,
  'externalReferenceId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
    ),
  'cancellationReason?': type('string').describe(
    'The reason the payment session was canceled. Only present when the session has been canceled.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the payment session was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the payment session was last updated.'),
}).describe(
  'Tracks the full lifecycle of a payment from creation through settlement. Typical flow: **Create** → **Authorize** (via payment method) → **Capture**. Optional: **Void** to release uncaptured funds, or **Refund** to return captured funds.',
)

export type PaymentSession = typeof PaymentSessionSchema.infer

export const PersonSchema = type({
  'name?': type('string').describe('Full legal name of the person.'),
  'address?': PhysicalAddressSchema.describe('Physical address of the person.'),
}).describe('A natural person, identified by name and physical address.')

export type Person = typeof PersonSchema.infer

export const PaymentSessionComplianceSchema = type(ComplianceSchema)
  .and(
    type({
      'buyer?': PersonSchema.describe(
        'Information about the person paying. Required by some entity configurations to meet regulatory requirements for fund transfers. When required, omitting this field or leaving required sub-fields empty returns a 400 listing the specific fields needed.',
      ),
    }),
  )
  .describe(
    'Compliance context for a payment session request. Extends the base Compliance schema with buyer information required for travel rule obligations.\nThis object is request-only — it is never echoed back in responses.',
  )

export type PaymentSessionCompliance = typeof PaymentSessionComplianceSchema.infer

export const CreatePaymentSessionRequestSchema = type({
  amount: type('string').describe(
    'A decimal representation of the payment amount, denominated in `asset`.',
  ),
  asset: AssetSchema.describe('The symbol of the asset for the payment amount.'),
  target: PaymentSessionTargetSchema.describe('The target of the payment session.'),
  'expiries?': PaymentExpiriesSchema,
  'redirect?': PaymentRedirectSchema,
  'autoCapture?': type('boolean').describe(
    'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
  ),
  'externalReferenceId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
    ),
  'customerDisplay?': CustomerDisplaySchema,
  'metadata?': MetadataSchema,
  'compliance?': PaymentSessionComplianceSchema.describe(
    'Compliance context for this payment session. Carries buyer information required by some entity configurations to meet regulatory requirements.',
  ),
}).describe('A request to create a new payment session.')

export type CreatePaymentSessionRequest = typeof CreatePaymentSessionRequestSchema.infer

export const CancelPaymentSessionRequestSchema = type({
  'cancellationReason?': type('string').describe('The reason for cancelling the payment session.'),
}).describe('A request to cancel a payment session.')

export type CancelPaymentSessionRequest = typeof CancelPaymentSessionRequestSchema.infer

export const EIP712DomainSchema = type({
  'name?': type('string').describe('The name of the DApp or protocol.'),
  'version?': type('string').describe('The version of the DApp or protocol.'),
  'chainId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The chain ID of the EVM network.'),
  'verifyingContract?': type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('The 0x-prefixed EVM address of the verifying smart contract.'),
  'salt?': type('string')
    .and(/^0x[a-fA-F0-9]{64}$/)
    .describe('The optional 32-byte 0x-prefixed hex salt for domain separation.'),
}).describe('The domain of the EIP-712 typed data.')

export type EIP712Domain = typeof EIP712DomainSchema.infer

export const EIP712TypesSchema = type({}).describe(
  'A mapping of struct names to an array of type objects (name + type).\nEach key corresponds to a type name (e.g., "`EIP712Domain`", "`PermitTransferFrom`").\n',
)

export type EIP712Types = typeof EIP712TypesSchema.infer

export const EIP712MessageSchema = type({
  domain: EIP712DomainSchema,
  types: EIP712TypesSchema,
  primaryType: type('string').describe(
    'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
  ),
  message: type({}).describe(
    'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
  ),
}).describe('The message to sign using EIP-712.')

export type EIP712Message = typeof EIP712MessageSchema.infer

export const EIP3009PayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'eip3009'").describe('The payload type.'),
  data: EIP712MessageSchema.describe(
    'EIP-712 typed data for a TransferWithAuthorization. Pass to `eth_signTypedData_v4`.',
  ),
}).describe(
  'An EIP-3009 TransferWithAuthorization typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature.',
)

export type EIP3009Payload = typeof EIP3009PayloadSchema.infer

export const Permit2PayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'permit2'").describe('The payload type.'),
  data: EIP712MessageSchema.describe(
    'EIP-712 typed data for a Permit2 PermitTransferFrom. Pass to `eth_signTypedData_v4`.',
  ),
}).describe(
  'A Permit2 PermitTransferFrom typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature.',
)

export type Permit2Payload = typeof Permit2PayloadSchema.infer

export const Erc20ApprovalPayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'erc20_approval'").describe('The payload type.'),
  data: type({
    chainId: type('number.integer').describe('The EVM chain ID for the transaction.'),
    to: type('string')
      .and(/^0x[a-fA-F0-9]{40}$/)
      .describe('The 0x-prefixed address of the ERC-20 token contract to approve.'),
    data: type('string').describe('The ABI-encoded `approve()` calldata.'),
    value: type('string').describe('The native token value to send (always `"0"` for approvals).'),
    'gas?': type('string').describe('The estimated gas limit for the transaction.'),
    'maxFeePerGas?': type('string').describe('The maximum fee per gas unit (EIP-1559).'),
    'maxPriorityFeePerGas?': type('string').describe(
      'The maximum priority fee per gas unit (EIP-1559).',
    ),
  }).describe('An EVM transaction object. Send via `eth_sendTransaction`.'),
}).describe(
  'An ERC-20 approval transaction payload. The payer must send `data` as an EVM transaction via `eth_sendTransaction` and return the resulting transaction hash.',
)

export type Erc20ApprovalPayload = typeof Erc20ApprovalPayloadSchema.infer

export const SpendPermissionPayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'spend_permission'").describe('The payload type.'),
  data: EIP712MessageSchema.describe(
    'EIP-712 typed data for a SpendPermission approval. Pass to `eth_signTypedData_v4`.',
  ),
}).describe(
  "A spend permission EIP-712 typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. This grants a spender the ability to transfer tokens from the payer's smart account under the specified constraints (allowance, period, expiry).",
)

export type SpendPermissionPayload = typeof SpendPermissionPayloadSchema.infer

export const OnchainSignaturePayloadSchema = type(
  type(type(EIP3009PayloadSchema).or(Permit2PayloadSchema)).or(Erc20ApprovalPayloadSchema),
)
  .or(SpendPermissionPayloadSchema)
  .describe(
    'A single onchain payload the payer must process to complete an onchain payment option. Inspect `type` to determine how to handle the `data` field:\n- `eip3009` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `permit2` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `erc20_approval` — send `data` via `eth_sendTransaction`, return the transaction hash.\n- `spend_permission` — pass `data` to `eth_signTypedData_v4`, return the signature.',
  )

export type OnchainSignaturePayload = typeof OnchainSignaturePayloadSchema.infer

export const WalletAuthorizationOptionSchema = type({
  optionId: type('string').describe('The unique identifier of the authorization option.'),
  source: PaymentSourceWalletSchema.describe(
    'The source address this authorization option applies to.',
  ),
  amount: type('string').describe(
    'A decimal representation of the amount the payer would pay if they choose this option, denominated in `asset`. May differ from the session amount when paying in a different asset.',
  ),
  asset: AssetSchema.describe('The symbol of the asset the payer would pay in for this option.'),
  network: PaymentSourceNetworkSchema.describe(
    'The blockchain network the transaction will occur on for this option.',
  ),
  payloads: type(OnchainSignaturePayloadSchema)
    .array()
    .describe(
      'The payloads the payer must sign or submit to authorize the payment via this option.',
    ),
}).describe(
  'An authorization option for completing payment via a wallet. Specifies the currency, amount, and network the payer would pay on, and the payloads the payer must sign or submit.',
)

export type WalletAuthorizationOption = typeof WalletAuthorizationOptionSchema.infer

export const WalletAuthorizationFundsRequirementSchema = type({
  asset: AssetSchema.describe('The symbol of the asset the payer would fund on this network.'),
  network: PaymentSourceNetworkSchema.describe(
    'The blockchain network this funding requirement applies to.',
  ),
  currentBalance: type('string').describe(
    "A decimal representation of the address's current balance of `asset` on this `network`.",
  ),
  requiredBalance: type('string').describe(
    'A decimal representation of the balance of `asset` the payer must hold on this `network` to become eligible to authorize the payment.',
  ),
}).describe(
  'Describes, for one enabled (network, asset) combination, what the payer would need to fund a source address with so that it becomes eligible to authorize the payment. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings, formatted the same way as `WalletAuthorizationOption.amount`.',
)

export type WalletAuthorizationFundsRequirement =
  typeof WalletAuthorizationFundsRequirementSchema.infer

export const IneligibleWalletAuthorizationAddressSchema = type({
  address: BlockchainAddressSchema.describe(
    'The requested payer wallet address that has no eligible authorization option.',
  ),
  code: type(
    "'insufficient_funds' | 'superseded_by_preferred_option' | 'option_unavailable'",
  ).describe(
    'A machine-readable code indicating why this address has no eligible authorization option. The enum is closed — any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
  ),
  message: type('string').describe(
    'A human-readable, English-language description of why this address has no eligible authorization option. Suitable for surfacing in product UIs — does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
  ),
  'fundsRequired?': type(WalletAuthorizationFundsRequirementSchema)
    .array()
    .describe(
      "The funding options for this address, one entry per (network, asset) combination the payer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array. Absent for every other `code`. For `option_unavailable` the address already holds enough funds. For `superseded_by_preferred_option` another option was preferred.",
    ),
}).describe(
  'A requested payer wallet address that has no eligible authorization option for this payment session, along with a machine- and human-readable reason.',
)

export type IneligibleWalletAuthorizationAddress =
  typeof IneligibleWalletAuthorizationAddressSchema.infer

export const WalletAuthorizationOptionsResponseSchema = type({
  options: type(WalletAuthorizationOptionSchema)
    .array()
    .describe('The available wallet authorization options.'),
  ineligibleAddresses: type(IneligibleWalletAuthorizationAddressSchema)
    .array()
    .describe(
      'Requested payer addresses that have no eligible authorization option, each with a `code` explaining why. Empty when every requested address can authorize the payment.',
    ),
}).describe(
  'The available wallet authorization options for a payment session. Each option describes one way the payer can authorize the payment from their wallet. Present the options to the payer and let them choose one. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why.',
)

export type WalletAuthorizationOptionsResponse =
  typeof WalletAuthorizationOptionsResponseSchema.infer

export const OnchainSignedPayloadSchema = type({
  'payloadId?': type('string').describe('The unique identifier of the signed payload.'),
  'signature?': type('string').describe(
    "The output from processing the payload. For `eip3009`, `permit2`, and `spend_permission` types, this is the cryptographic signature returned by `eth_signTypedData_v4`. For `erc20_approval` types, this is the transaction hash returned by `eth_sendTransaction`. For `solana_subscription`, this is the payer's 64-byte ed25519 signature extracted from the signed Solana transaction and base58-encoded, not the signed transaction bytes or `0x`-prefixed hex.",
  ),
}).describe(
  "A processed onchain payload containing the payload ID and the payer's signature or transaction hash. The `signature` value depends on the original payload `type`:\n- `eip3009` / `permit2` / `spend_permission` — a hex-encoded signature from `eth_signTypedData_v4`.\n- `erc20_approval` — a hex-encoded transaction hash from `eth_sendTransaction`.\n- `solana_subscription` — the 64-byte ed25519 signature for the payer that\n  signed, extracted from the signed Solana transaction and base58-encoded.\n  Not the signed transaction bytes, and not `0x`-prefixed hex.",
)

export type OnchainSignedPayload = typeof OnchainSignedPayloadSchema.infer

export const WalletAuthorizationRequestSchema = type({
  optionId: type('string').describe(
    'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
  ),
  signedPayloads: type(OnchainSignedPayloadSchema)
    .array()
    .describe(
      'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
    ),
  'metadata?': MetadataSchema,
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
  ),
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "An optional merchant-provided internal identifier for this wallet authorization, from the merchant's own system—not visible to the payer.",
  ),
}).describe(
  'A request to authorize a payment session using a wallet. The payer selects one of the options returned by the wallet authorization options endpoint and submits the signed payloads.',
)

export type WalletAuthorizationRequest = typeof WalletAuthorizationRequestSchema.infer

export const CoinbaseAuthorizationRequestSchema = type({
  'metadata?': MetadataSchema,
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
  ),
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
  ),
}).describe(
  "A request to authorize a payment session using the payer's Coinbase account authenticated via OAuth.",
)

export type CoinbaseAuthorizationRequest = typeof CoinbaseAuthorizationRequestSchema.infer

export const MandateIdSchema = type('string')
  .and(/^mandate_[a-f0-9\-]{36}$/)
  .describe('The ID of the mandate, a UUID prefixed by `mandate_`.')

export type MandateId = typeof MandateIdSchema.infer

export const MandateAuthorizationRequestSchema = type({
  mandateId: MandateIdSchema.describe(
    'The ID of the mandate to authorize against. Must be in `approval_succeeded` status.',
  ),
  'metadata?': MetadataSchema,
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
  ),
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "An optional merchant-provided internal identifier for this mandate authorization, from the merchant's own system—not visible to the payer.",
  ),
}).describe(
  "A request to authorize a payment session against a mandate in `approval_succeeded` status, using the mandate's existing approval. No fresh signature is required. The charge must fall within the mandate's `policy`.",
)

export type MandateAuthorizationRequest = typeof MandateAuthorizationRequestSchema.infer

export const CreateCaptureRequestSchema = type({
  'amount?': type('string').describe(
    "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
  ),
  finalCapture: type('boolean').describe(
    'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
  ),
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "An optional merchant-provided internal identifier for this manual capture, from the merchant's own system—not visible to the payer.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Optional customer-facing display data for this manual capture, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
  ),
}).describe('A request to create a capture for a payment session.')

export type CreateCaptureRequest = typeof CreateCaptureRequestSchema.infer

export const CreateVoidRequestSchema = type({
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
  ),
}).describe(
  'A request to create a void for a payment session. A void releases all remaining capturable funds back to the payer, including after partial refunds as long as a capturableAmount remains.',
)

export type CreateVoidRequest = typeof CreateVoidRequestSchema.infer

export const CreateRefundRequestSchema = type({
  source: RefundSourceSchema.describe(
    'The source from which to fund the refund. Can be a CDP account, an onchain address, or a Coinbase retail account.',
  ),
  'amount?': type('string').describe(
    "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
  ),
  'reason?': type('string').describe('The reason for the refund.'),
  'metadata?': MetadataSchema,
  'externalReferenceId?': ExternalReferenceIdSchema.describe(
    "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer.",
  ),
  'customerDisplay?': OperationCustomerDisplaySchema.describe(
    "Optional customer-facing display data for this refund, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
  ),
}).describe('A request to create a refund for a payment session.')

export type CreateRefundRequest = typeof CreateRefundRequestSchema.infer

export const MandateStatusSchema = type(
  "'created' | 'approval_pending' | 'approval_succeeded' | 'approval_failed' | 'revocation_pending' | 'revocation_succeeded' | 'revocation_failed' | 'canceled'",
).describe(
  'The most recent action on the mandate. `status` is an informational indicator of the latest transition; it is not the source of truth for what has durably happened. Read the timestamps for that: `approvedAt`, `canceledAt`, and `revokedAt` each record a durable milestone independently of `status`.\n\n- `created`: the mandate exists but no approval has been attempted. No\n  source attached. Not usable.\n\n\n- `approval_pending`: an approval is in flight. Not usable. Emits\n  `acceptance.mandate.approval_initiated`.\n\n\n- `approval_succeeded`: the mandate has a source and is usable.\n\n- `approval_failed`: the last approval attempt failed. Not usable. Submit\n  a new approval to retry.\n\n\n- `revocation_pending`: a wallet revocation is being confirmed on the\n  network. Emits `acceptance.mandate.revocation_initiated`. Resolves to\n  `revocation_succeeded` on success or `revocation_failed` on failure.\n\n\n- `revocation_succeeded`: a wallet revocation removed the spending allowance\n  on-chain (`revokedAt` is set). Terminal.\n\n\n- `revocation_failed`: the last wallet revocation attempt did not complete.\n  The spending allowance was not removed, so the mandate remains usable if it\n  was usable before. Submit a new revocation to retry.\n\n\n- `canceled`: the merchant ended the mandate off-chain (`canceledAt` is set).\n  The on-chain spending allowance may still be live; a later wallet\n  revocation can still move `status` through the `revocation_*` values and\n  set `revokedAt`.\n\n\n**Usable when** `approvedAt` is set, `canceledAt` is null, `revokedAt` is null, and `expiresAt` is null or in the future. Usability is derived from these timestamps, not from `status`: a failed revocation, for example, leaves `status` at `revocation_failed` but the mandate stays usable because the allowance was never removed. Authorization checks the durable conditions in order, and the first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`). Approve a mandate and get wallet approval options use that same order for the in-flight, revoked, canceled, and expired checks. Any other status except `created` or `approval_failed` returns `422` (`mandate_invalid_status`). Those rejections do not change the timestamps. Debit limits are enforced at authorization time.',
)

export type MandateStatus = typeof MandateStatusSchema.infer

export const MandateSourceWalletSchema = type(PaymentSourceWalletSchema)
  .and('unknown')
  .describe(
    'A blockchain wallet the mandate draws funds from. Extends the shared payment source wallet, requiring `network` and `asset` alongside `address` (the `asset` is what debits against the mandate are drawn in).',
  )

export type MandateSourceWallet = typeof MandateSourceWalletSchema.infer

export const MandateSourceSchema = MandateSourceWalletSchema.describe(
  'The funding source the mandate draws against. A wallet is the only supported source type today.',
)

export type MandateSource = typeof MandateSourceSchema.infer

export const MandatePolicyPeriodSchema = type("'day' | 'week' | 'month' | 'year'").describe(
  'The rolling window that `maxPerPeriod.amount` applies over. It is a fixed duration measured back from now, not a calendar window. For example, `month` means the trailing 30 days, not the current calendar month.',
)

export type MandatePolicyPeriod = typeof MandatePolicyPeriodSchema.infer

export const MandatePolicyPeriodCapSchema = type({
  amount: type('string').describe(
    'Max total authorizable in the rolling `period`. Capped at the Coinbase ceiling for `period`.',
  ),
  period: MandatePolicyPeriodSchema,
}).describe(
  'One rolling cap over `period` (a trailing window, not a calendar period). Send both `amount` and `period`, or omit the object. The stored amount is capped at the Coinbase ceiling for that period. Enforced atomically at authorization so concurrent charges cannot exceed the cap.',
)

export type MandatePolicyPeriodCap = typeof MandatePolicyPeriodCapSchema.infer

export const MandatePolicySchema = type({
  'maxPerAuthorization?': type('string').describe(
    'Max amount for one authorization. Omit to use the Coinbase default. Capped at the Coinbase ceiling.',
  ),
  'maxPerPeriod?': MandatePolicyPeriodCapSchema.describe(
    "One rolling cap. Omit to use a Coinbase-configured monthly max. If set, both `amount` and `period` are required. Amount is capped at that period's ceiling.",
  ),
  'minSetupBalance?': type('string').describe(
    "Optional minimum available balance the payer must have to set up the mandate, denominated in the mandate's `asset`. When set, the mandate can only be approved if the payer's available balance is at least this amount; an approval attempted while the balance is below it is rejected with a `422` (`mandate_policy_violation`). This does not dictate the amount debited: the payment session amount remains the source of truth for what is debited. Omit to use the Coinbase-configured default.",
  ),
}).describe(
  "Debit caps in the mandate's `asset`. Omit `policy` or send `{}` to default to a Coinbase-configured monthly max. Supplied amounts are capped at Coinbase ceilings. If you set `maxPerPeriod`, include both `amount` and `period`.",
)

export type MandatePolicy = typeof MandatePolicySchema.infer

export const MandateCustomerDisplaySchema = type({
  'merchantName?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      "The merchant name to display on the hosted mandate pages. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
    ),
}).describe(
  'Merchant-provided display data shown to the customer on the hosted mandate pages. All fields are informational only. They are stored and returned as-is and do not affect mandate approval, authorization, or policy enforcement.',
)

export type MandateCustomerDisplay = typeof MandateCustomerDisplaySchema.infer

export const MandateSchema = type({
  mandateId: MandateIdSchema.describe('The unique identifier of the mandate.'),
  asset: AssetSchema.describe(
    "The unit of account the mandate's `policy` caps are denominated in (e.g., `500` means 500 of this asset). Fixed at creation. This is only the denomination for the limits; the funding `source` may hold a different asset (for example, limits in `usdc` against a `usdt` source). Each authorization's amount is converted into this asset at authorization time to evaluate the caps, so the caps are always enforced in a single denomination.",
  ),
  'source?': MandateSourceSchema.describe(
    'The funding source the mandate draws against. Set when an approval succeeds. Not present before the mandate is `approval_succeeded`.',
  ),
  policy: MandatePolicySchema.describe(
    'Debit caps. Always present. If you omitted `policy` at create, this is a Coinbase-configured monthly max.',
  ),
  status: MandateStatusSchema.describe('The current status of the mandate.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp after which the mandate can no longer be authorized against. Authorization attempts after this time return `422`; `status` does not change. Omit for no expiry.',
  ),
  'url?': UrlSchema.describe(
    'Hosted page where the customer approves this mandate. Present only before the mandate reaches `approval_succeeded`; complemented by `revocationUrl` afterward.',
  ),
  'revocationUrl?': UrlSchema.describe(
    'Hosted page where the customer can remove their spending allowance for this mandate. Present once the mandate has a `source` (from `approval_succeeded` onward); absent before approval, when there is nothing to revoke.',
  ),
  'approvalRedirect?': PaymentRedirectSchema.describe(
    'Optional merchant URLs used by the hosted mandate approval flow. The approval page redirects to `successUrl` when approval succeeds, or `failureUrl` when it fails. When omitted, the approval page keeps the customer on the Coinbase-hosted experience.',
  ),
  'revocationRedirect?': PaymentRedirectSchema.describe(
    'Optional merchant URLs used by the hosted mandate revocation flow. The revocation page redirects to `successUrl` when revocation succeeds, or `failureUrl` when it fails. When omitted, the revocation page keeps the customer on the Coinbase-hosted experience.',
  ),
  'customerDisplay?': MandateCustomerDisplaySchema,
  'approvedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp at which an approval succeeded and the mandate became usable. Present only once the mandate has been approved; set once, on the successful approval, and unchanged by later transitions. Its presence is the durable signal that the mandate was approved, independent of `status`.',
  ),
  'canceledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp at which the merchant canceled the mandate off-chain. Present only once the mandate has been canceled. Canceling does not touch the on-chain spending allowance; check `revokedAt` for that.',
  ),
  'revokedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp at which the spending allowance was removed on-chain by a wallet revocation. Present only once that has happened. Its presence is the single signal that the allowance is gone, independent of `status` (for example, it can be set on a `canceled` mandate whose allowance was later cleaned up).',
  ),
  'metadata?': MetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the mandate was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the mandate was last updated.'),
}).describe(
  'A durable, revocable standing authorization to debit a funding `source` without the customer present each time, within its `policy` caps. Payment sessions draw against it by referencing its `mandateId`.\n\n`source` is set once an approval succeeds. `status` reflects the most recent action; the `approvedAt`, `canceledAt`, and `revokedAt` timestamps are the durable record of what has happened. Ending one mandate does not affect other mandates on the same `source`.',
)

export type Mandate = typeof MandateSchema.infer

export const CreateMandateRequestSchema = type({
  asset: AssetSchema.describe(
    "The unit of account the mandate's `policy` caps are denominated in (e.g., `500` means 500 of this asset). Fixed at creation. This is only the denomination for the limits; the funding `source` may hold a different asset (for example, limits in `usdc` against a `usdt` source). Each authorization's amount is converted into this asset at authorization time to evaluate the caps, so the caps are always enforced in a single denomination.",
  ),
  'policy?': MandatePolicySchema.describe(
    'Optional. Omit or send `{}` to default to a Coinbase-configured monthly max. If you set `maxPerPeriod`, include both `amount` and `period`.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp after which this mandate can no longer be authorized against. Omit for a mandate with no expiry.',
  ),
  'approvalRedirect?': PaymentRedirectSchema.describe(
    'Optional merchant URLs used by the hosted mandate approval flow. The approval page redirects to `successUrl` when approval succeeds, or `failureUrl` when it fails. Omit to keep the customer on the Coinbase-hosted experience.',
  ),
  'revocationRedirect?': PaymentRedirectSchema.describe(
    'Optional merchant URLs used by the hosted mandate revocation flow. The revocation page redirects to `successUrl` when revocation succeeds, or `failureUrl` when it fails. Omit to keep the customer on the Coinbase-hosted experience.',
  ),
  'customerDisplay?': MandateCustomerDisplaySchema,
  'metadata?': MetadataSchema,
}).describe(
  'A request to create a new mandate. The merchant is inferred from the API key. The mandate is returned in `created` status with no source. Attach a source next by approving the mandate, using **Get wallet approval options** then **Approve a mandate with a wallet**, which returns a `pending` approval; the mandate becomes `approval_succeeded` once that approval succeeds. The mandate is denominated in `asset`, fixed at creation. `policy` is optional. Omit it or send `{}` to default to a Coinbase-configured monthly max. The response includes the resolved `policy`. If you set `maxPerPeriod`, include both `amount` and `period`.',
)

export type CreateMandateRequest = typeof CreateMandateRequestSchema.infer

export const CancelMandateRequestSchema = type({
  'reason?': type('string').describe(
    'An optional human-readable reason for canceling the mandate.',
  ),
}).describe('A request to cancel a mandate. The merchant is inferred from the API key.')

export type CancelMandateRequest = typeof CancelMandateRequestSchema.infer

export const RevocationIdSchema = type('string')
  .and(/^revocation_[a-f0-9\-]{36}$/)
  .describe('The ID of a revocation, a UUID prefixed by `revocation_`.')

export type RevocationId = typeof RevocationIdSchema.infer

export const RevocationStatusSchema = type("'pending' | 'succeeded' | 'failed'").describe(
  'The status of a wallet revocation attempt:\n\n- `pending`: awaiting network confirmation.\n\n- `succeeded`: the spending allowance has been removed on-chain.\n\n- `failed`: the revocation did not complete (see `error`).',
)

export type RevocationStatus = typeof RevocationStatusSchema.infer

export const RevocationSchema = type({
  revocationId: RevocationIdSchema.describe('The unique identifier of the revocation.'),
  mandateId: MandateIdSchema.describe(
    'The unique identifier of the mandate this revocation applies to.',
  ),
  status: RevocationStatusSchema.describe('The current status of the revocation attempt.'),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe(
      'Network transactions that remove the spending allowance on-chain. Empty until the revocation has been submitted to the network.',
    ),
  'error?': PaymentErrorSchema.describe(
    'Details of why the revocation failed. Only present when `status` is `failed`.',
  ),
  'metadata?': MetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the revocation was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the revocation was last updated.'),
}).describe(
  "A record of a wallet revocation: the customer removing the mandate's spending allowance on-chain (see `onchainTransactions`). While it is confirming, the mandate's `status` is `revocation_pending`; on success it becomes `revocation_succeeded` and the mandate's `revokedAt` is set, and on failure it becomes `revocation_failed`. This applies regardless of whether the mandate was previously canceled: a revocation on an already-canceled mandate still moves `status` through the `revocation_*` values and sets `revokedAt`.\n\nTo check whether the spending allowance is still active, read the mandate: `revokedAt` is set once the allowance has been removed.",
)

export type Revocation = typeof RevocationSchema.infer

export const WalletRevocationRequestSchema = type({
  optionId: type('string').describe(
    'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
  ),
  signedPayloads: type(OnchainSignedPayloadSchema)
    .array()
    .describe(
      'The processed payloads from the customer, corresponding to the payloads in the selected option.',
    ),
  'reason?': type('string').describe(
    'An optional human-readable reason for revoking the spending allowance.',
  ),
  'metadata?': MetadataSchema,
}).describe(
  "A request to remove a mandate's spending allowance on-chain. Submit the `optionId` the customer chose from **Get wallet revocation options** along with their signed payloads. Returns a `pending` revocation that resolves once the network transaction confirms.",
)

export type WalletRevocationRequest = typeof WalletRevocationRequestSchema.infer

export const EIP2612PayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'eip2612'").describe('The payload type.'),
  data: EIP712MessageSchema.describe(
    'EIP-712 typed data for an EIP-2612 Permit. Pass to `eth_signTypedData_v4`.',
  ),
}).describe(
  "An EIP-2612 Permit typed-data payload. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. Used to set up a mandate's reusable credential; the permit stands in for a live per-authorization signature on later authorizations.",
)

export type EIP2612Payload = typeof EIP2612PayloadSchema.infer

export const Permit2AllowancePayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'permit2'").describe('The payload type.'),
  data: EIP712MessageSchema.describe(
    'EIP-712 typed data for a Permit2 `PermitSingle`. Pass to `eth_signTypedData_v4`.',
  ),
}).describe(
  'A Permit2 `PermitSingle` (AllowanceTransfer) typed-data payload. It grants the spender a reusable allowance through the canonical Permit2 contract, so it can back repeated charges rather than a single transfer. The payer must pass `data` to `eth_signTypedData_v4` and return the resulting signature. A one-time ERC-20 approval of the Permit2 contract (an `erc20_approval` payload) is required first if the wallet has not yet approved Permit2 for this asset.',
)

export type Permit2AllowancePayload = typeof Permit2AllowancePayloadSchema.infer

export const SolanaSubscriptionPayloadDataSchema = type({
  transaction: type('string').describe(
    'The unsigned Solana transaction, serialized to bytes and encoded as base64. Pass the decoded bytes to the Solana Wallet Standard `signTransaction` method. Do not POST this field (or the signed transaction bytes) as `OnchainSignedPayload.signature`.',
  ),
}).describe(
  'The unsigned Solana transaction the payer signs to approve or revoke a mandate on a Solana wallet source. Decode `transaction` and pass it to the Solana Wallet Standard `signTransaction` method. Submit only the extracted per-signer signature, not the signed transaction.',
)

export type SolanaSubscriptionPayloadData = typeof SolanaSubscriptionPayloadDataSchema.infer

export const SolanaSubscriptionPayloadSchema = type({
  payloadId: type('string').describe('The unique identifier of the payload.'),
  type: type("'solana_subscription'").describe('The payload type.'),
  data: SolanaSubscriptionPayloadDataSchema,
}).describe(
  'An unsigned Solana transaction the payer must sign to approve or revoke a mandate on a Solana wallet source. Decode `data.transaction` from base64 and pass the bytes to the Solana Wallet Standard `signTransaction` method (never `signAndSendTransaction`). Do not submit the signed transaction bytes. From the signed transaction, take the 64-byte ed25519 signature for the payer that signed, base58-encode those 64 bytes, and return that string as `OnchainSignedPayload.signature`.',
)

export type SolanaSubscriptionPayload = typeof SolanaSubscriptionPayloadSchema.infer

export const RevocationPayloadSchema = type(
  type(
    type(type(EIP2612PayloadSchema).and({ type: "'eip2612'" })).or(
      type(Permit2AllowancePayloadSchema).and({ type: "'permit2'" }),
    ),
  ).or(type(Erc20ApprovalPayloadSchema).and({ type: "'erc20_approval'" })),
)
  .or(type(SolanaSubscriptionPayloadSchema).and({ type: "'solana_subscription'" }))
  .describe(
    "A single payload the customer signs to remove the mandate's spending allowance on-chain. Each payload sets the allowance to zero using the same credential type that granted it. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: an EIP-2612 `Permit` with `value` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `permit2`: a Permit2 `PermitSingle` with `amount` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `erc20_approval`: an ERC-20 `approve` of `0`; send `data` via\n  `eth_sendTransaction`, return the transaction hash.\n\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). The transaction is `revokeDelegation`.\n  From the signed transaction, extract the 64-byte ed25519 signature for\n  the payer that signed, base58-encode it, and return that string as\n  `OnchainSignedPayload.signature`.",
  )

export type RevocationPayload = typeof RevocationPayloadSchema.infer

export const WalletMandateRevocationOptionSchema = type({
  optionId: type('string').describe(
    'The unique identifier of the wallet mandate revocation option.',
  ),
  source: MandateSourceWalletSchema.describe(
    'The funding source whose spending allowance this option removes.',
  ),
  payloads: type(RevocationPayloadSchema)
    .array()
    .describe('The payloads the customer must sign to remove the spending allowance.'),
}).describe(
  "One way the customer can remove the mandate's spending allowance on-chain: a source and the payloads to sign for it.",
)

export type WalletMandateRevocationOption = typeof WalletMandateRevocationOptionSchema.infer

export const WalletMandateRevocationOptionsResponseSchema = type({
  options: type(WalletMandateRevocationOptionSchema)
    .array()
    .describe(
      'The available revocation options. At least one is present; when there is no active spending allowance to remove, the request fails with a `422` instead.',
    ),
}).describe("The ways the customer can remove this mandate's spending allowance on-chain.")

export type WalletMandateRevocationOptionsResponse =
  typeof WalletMandateRevocationOptionsResponseSchema.infer

export const ApprovalIdSchema = type('string')
  .and(/^approval_[a-f0-9\-]{36}$/)
  .describe('The ID of an approval, a UUID prefixed by `approval_`.')

export type ApprovalId = typeof ApprovalIdSchema.infer

export const ApprovalStatusSchema = type("'pending' | 'succeeded' | 'failed'").describe(
  "The status of an approval attempt:\n\n- `pending`: the submitted source is being bound and verified.\n\n- `succeeded`: the mandate's `source` is attached and its status becomes\n  `approval_succeeded`.\n\n\n- `failed`: the attempt could not be completed (see `error`). The mandate's\n  status becomes `approval_failed`; submit a new approval to retry (which\n  moves it back to `approval_pending`).",
)

export type ApprovalStatus = typeof ApprovalStatusSchema.infer

export const ApprovalSchema = type({
  approvalId: ApprovalIdSchema.describe('The unique identifier of the approval.'),
  status: ApprovalStatusSchema.describe('The current status of the approval attempt.'),
  'source?': MandateSourceSchema.describe(
    "The funding source this approval binds to the mandate. Present once the source has been determined from the customer's submission.",
  ),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe(
      'Network transactions that grant the spending allowance on-chain. Empty until the approval has been submitted to the network.',
    ),
  'error?': PaymentErrorSchema.describe(
    'Details of why the approval failed. Only present when `status` is `failed`.',
  ),
  'metadata?': MetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the approval was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the approval was last updated.'),
}).describe(
  "An attempt to attach a funding source to a mandate and make it usable. A successful approval sets the mandate's `source` and moves the mandate to `approval_succeeded`; a failed one moves the mandate to `approval_failed` and can be retried by submitting a new approval. A mandate holds at most one active source, so at most one approval ever succeeds. The network transactions that grant the spending allowance are on `onchainTransactions`.",
)

export type Approval = typeof ApprovalSchema.infer

export const WalletApprovalRequestSchema = type({
  optionId: type('string').describe(
    'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
  ),
  signedPayloads: type(OnchainSignedPayloadSchema)
    .array()
    .describe(
      'The processed payloads from the customer, corresponding to the payloads in the selected option.',
    ),
  'metadata?': MetadataSchema,
}).describe(
  'A request to approve a mandate on a wallet source. Submit the `optionId` the customer chose from **Get wallet approval options** along with the signed payloads. This creates a `pending` approval; the mandate becomes `approval_succeeded` once the approval succeeds.',
)

export type WalletApprovalRequest = typeof WalletApprovalRequestSchema.infer

export const ApprovalPayloadSchema = type(
  type(
    type(type(EIP2612PayloadSchema).and({ type: "'eip2612'" })).or(
      type(Permit2AllowancePayloadSchema).and({ type: "'permit2'" }),
    ),
  ).or(type(Erc20ApprovalPayloadSchema).and({ type: "'erc20_approval'" })),
)
  .or(type(SolanaSubscriptionPayloadSchema).and({ type: "'solana_subscription'" }))
  .describe(
    'A single payload the customer signs to approve a mandate on a wallet source. Mandates support allowance-style credentials only, since a mandate must be reusable for later debits when the customer is not present. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: pass `data` to `eth_signTypedData_v4`, return the signature.\n\n- `permit2`: a Permit2 `PermitSingle` (AllowanceTransfer) granting a\n  reusable allowance; pass `data` to `eth_signTypedData_v4`, return the\n  signature. Preceded by a one-time `erc20_approval` of the Permit2 contract\n  when the wallet has not yet approved Permit2 for this asset.\n\n\n- `erc20_approval`: send `data` via `eth_sendTransaction`, return the transaction hash.\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). From the signed transaction, extract the\n  64-byte ed25519 signature for the payer that signed, base58-encode it,\n  and return that string as `OnchainSignedPayload.signature`. Do not\n  submit the signed transaction bytes.',
  )

export type ApprovalPayload = typeof ApprovalPayloadSchema.infer

export const WalletMandateApprovalOptionSchema = type({
  optionId: type('string').describe('The unique identifier of the wallet mandate approval option.'),
  source: MandateSourceWalletSchema.describe('The source this option would attach to the mandate.'),
  payloads: type(ApprovalPayloadSchema)
    .array()
    .describe('The payloads the customer must sign to approve this source.'),
}).describe(
  'An option for approving a mandate on a wallet source. Specifies the source (address, network, asset) and the payloads the customer must sign to approve the mandate on that source.',
)

export type WalletMandateApprovalOption = typeof WalletMandateApprovalOptionSchema.infer

export const WalletMandateApprovalFundsRequirementSchema = type({
  asset: AssetSchema.describe('The symbol of the asset the customer would fund on this network.'),
  network: PaymentSourceNetworkSchema.describe(
    'The blockchain network this funding requirement applies to.',
  ),
  currentBalance: type('string').describe(
    "A decimal representation of the address's current balance of `asset` on this `network`.",
  ),
  requiredBalance: type('string').describe(
    'A decimal representation of the balance of `asset` the customer must hold on this `network` to become eligible to approve the mandate.',
  ),
}).describe(
  'Describes, for one enabled (network, asset) combination, what the customer would need to fund a source address with so that it becomes eligible to approve the mandate. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings.',
)

export type WalletMandateApprovalFundsRequirement =
  typeof WalletMandateApprovalFundsRequirementSchema.infer

export const IneligibleWalletMandateApprovalAddressesSchema = type({
  address: BlockchainAddressSchema.describe(
    'The requested customer wallet address that has no eligible mandate approval option.',
  ),
  code: type("'insufficient_funds' | 'superseded_by_preferred_option'").describe(
    'A machine-readable code indicating why this address has no eligible mandate approval option. The enum is closed; any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
  ),
  message: type('string').describe(
    'A human-readable, English-language description of why this address has no eligible mandate approval option. Suitable for surfacing in product UIs; does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
  ),
  'fundsRequired?': type(WalletMandateApprovalFundsRequirementSchema)
    .array()
    .describe(
      "The funding options for this address, one entry per (network, asset) combination the customer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array.",
    ),
}).describe(
  'A requested customer wallet address that has no eligible mandate approval option, along with a machine- and human-readable reason.',
)

export type IneligibleWalletMandateApprovalAddresses =
  typeof IneligibleWalletMandateApprovalAddressesSchema.infer

export const WalletMandateApprovalOptionsResponseSchema = type({
  options: type(WalletMandateApprovalOptionSchema)
    .array()
    .describe('The available wallet mandate approval options.'),
  ineligibleAddresses: type(IneligibleWalletMandateApprovalAddressesSchema)
    .array()
    .describe(
      'Requested customer addresses that have no eligible mandate approval option, each with a `code` explaining why. Empty when every requested address can approve the mandate.',
    ),
}).describe(
  "The available options for approving this mandate on a wallet source, one per eligible asset the address can back. Present them to the customer, have them sign the chosen option's payloads, then call **Approve a mandate with a wallet**. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why. This is a stateless read operation and does not modify the mandate.",
)

export type WalletMandateApprovalOptionsResponse =
  typeof WalletMandateApprovalOptionsResponseSchema.infer

export const TopUpLinkAmountSchema = type(PositiveDecimalSchema)
  .and(type('string').and(/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/))
  .describe(
    'A positive, nonzero decimal string with at most two fractional digits. The integer part must be `0` or start with a nonzero digit, and a decimal point must be followed by one or two digits. Leading plus signs, redundant leading zeros, scientific notation, whitespace, zero, and negative values are rejected.',
  )

export type TopUpLinkAmount = typeof TopUpLinkAmountSchema.infer

export const TopUpLinkAssetSchema = type(AssetSchema)
  .and("'usdc'")
  .describe(
    'The asset credited by the Top-Up Link. Narrows the shared `Asset` type to the single currently supported value. Currently, only `usdc` is supported.',
  )

export type TopUpLinkAsset = typeof TopUpLinkAssetSchema.infer

export const HttpsUrlSchema = type('string.url')
  .and(/^https:\/\/.*$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('A valid HTTPS URL.')

export type HttpsUrl = typeof HttpsUrlSchema.infer

export const TopUpCustomerDisplayInputSchema = type({
  'merchantName?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      "The merchant name to display on the hosted Top-Up page. The limit counts Unicode code points in the supplied value, including surrounding whitespace. Surrounding whitespace is removed before storage. When omitted or empty after trimming, the entity's profile name is used.",
    ),
}).describe(
  'Display details supplied for the hosted Top-Up page. Only the merchant name is supported. Unrecognized fields are allowed and ignored.',
)

export type TopUpCustomerDisplayInput = typeof TopUpCustomerDisplayInputSchema.infer

export const CreateTopUpLinkRequestSchema = type({
  topUpAmount: TopUpLinkAmountSchema.describe(
    "The merchant-provided initial suggested net amount to add, denominated in `asset`. The suggestion remains fixed on the created link and is not recomputed from `orderTotalAmount` or the payer's current available balance. The payer can adjust the amount they add in the hosted flow. Fiat fees are outside this value. Positive and nonzero, with at most two fractional digits.",
  ),
  'orderTotalAmount?': TopUpLinkAmountSchema.describe(
    "The total balance, denominated in `asset`, that the merchant expects the payer to need to complete the order. When supplied, the hosted Top-Up page shows the order total and the payer's current available balance, and computes the remaining shortfall from those values. This live shortfall is presentation context: it is separate from `topUpAmount` and does not replace, change, or limit that fixed suggestion.",
  ),
  asset: TopUpLinkAssetSchema.describe(
    'The asset credited by the Top-Up Link. Currently, only `usdc` is supported.',
  ),
  'redirectUrl?': HttpsUrlSchema.describe(
    "Optional absolute HTTPS URL to which the payer is redirected after the top-up completes. The URL's origin must exactly match one of the entity's configured allowed origins: the HTTPS scheme, hostname (case-insensitive), and effective port (with the default HTTPS port normalized to `443`) are compared, while the path, query, and fragment are ignored. Wildcard or suffix/subdomain matching is not supported. Existing query parameters and the fragment are preserved. The URL must not contain a percent-decoded query key exactly equal to `toppedUpAmount`; every occurrence is rejected, including duplicates, while other casing is allowed. This value can contain sensitive merchant parameters; treat it as secret and do not log it.",
  ),
  'customerDisplay?': TopUpCustomerDisplayInputSchema,
}).describe(
  'A request to create a Top-Up Link. The entity is inferred from the API key. `topUpAmount` and `asset` are required; `orderTotalAmount`, `redirectUrl`, and `customerDisplay` are optional. Unrecognized top-level fields are allowed and ignored.',
)

export type CreateTopUpLinkRequest = typeof CreateTopUpLinkRequestSchema.infer

export const TopUpLinkIdSchema = type('string')
  .and(/^topUpLink_[a-f0-9\-]{36}$/)
  .describe('The ID of the Top-Up Link, a UUID prefixed by `topUpLink_`.')

export type TopUpLinkId = typeof TopUpLinkIdSchema.infer

export const TopUpCustomerDisplaySchema = type({
  merchantName: type('string').describe(
    "The stored merchant name displayed on the hosted Top-Up page. This is the supplied name with surrounding whitespace removed, or the entity's profile name when no nonempty override was supplied. The stored name does not change when the entity's profile changes. The supplied-name length limit does not constrain the profile-name fallback.",
  ),
}).describe(
  'Display details resolved at creation and stored on the immutable Top-Up Link. These details are returned in the create response and creation webhook.',
)

export type TopUpCustomerDisplay = typeof TopUpCustomerDisplaySchema.infer

export const TopUpLinkSchema = type({
  topUpLinkId: TopUpLinkIdSchema,
  topUpAmount: TopUpLinkAmountSchema.describe(
    "The merchant-provided initial suggested net amount to add for the link's single purchase, denominated in `asset`. The suggestion remains fixed on the link and is not recomputed from `orderTotalAmount` or the payer's current available balance. The payer can adjust the amount they add in the hosted flow. Fiat fees are outside this value.",
  ),
  asset: TopUpLinkAssetSchema.describe(
    'The asset credited by the Top-Up Link. Currently, only `usdc` is supported.',
  ),
  'orderTotalAmount?': TopUpLinkAmountSchema.describe(
    "The total balance, denominated in `asset`, that the merchant expects the payer to need to complete the order, as supplied at creation. When present, the hosted Top-Up page shows the order total and the payer's current available balance, and computes the remaining shortfall from those values. This live shortfall is separate from `topUpAmount` and does not replace or change that fixed suggestion. It does not limit the amount the payer can add. Omitted when not supplied at creation.",
  ),
  'redirectUrl?': HttpsUrlSchema.describe(
    'The absolute HTTPS URL to which the payer is redirected after the top-up completes, as supplied at creation. Omitted when not supplied at creation. This value can contain sensitive merchant parameters; treat it as secret and do not log it.',
  ),
  customerDisplay: TopUpCustomerDisplaySchema,
  topUpUrl: HttpsUrlSchema.describe(
    'The hosted Top-Up page URL. Share this URL only with the intended payer. The URL identifies the Top-Up Link but does not authorize a purchase; the payer must authenticate and approve the purchase.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp after which the link can no longer be used, 24 hours after creation. A link that has already funded a purchase is spent before this time.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the Top-Up Link was created.'),
}).describe(
  "A shareable link that lets a payer add funds to their balance through a hosted Top-Up flow. The resource is immutable once created. The link expires 24 hours after creation and funds a single purchase: once a purchase succeeds, the link is spent and cannot be used again. A purchase that fails does not consume the link, so the payer can retry until it expires. A link is not bound to a specific payer. `orderTotalAmount` and `redirectUrl` are omitted from the response when they were not supplied at creation; they are never returned as null. `customerDisplay` contains the resolved merchant name stored at creation, including the entity's profile name when no nonempty override was supplied. The response and creation webhook always include `customerDisplay` and its `merchantName`.",
)

export type TopUpLink = typeof TopUpLinkSchema.infer

export const DisbursementIdSchema = type('string')
  .and(/^disbursement_[a-f0-9\-]{36}$/)
  .describe('The ID of the disbursement, a UUID prefixed by `disbursement_`.')

export type DisbursementId = typeof DisbursementIdSchema.infer

export const DisbursementSourceSchema = TransfersAccountSchema.describe(
  'The CDP account used to fund the disbursement. The account must be owned by your entity.',
)

export type DisbursementSource = typeof DisbursementSourceSchema.infer

export const DisbursementCoinbaseTargetSchema = type({
  coinbaseUserId: type('string').describe(
    'The unique identifier of the recipient within Coinbase.',
  ),
}).describe('A Coinbase user account that receives the disbursement.')

export type DisbursementCoinbaseTarget = typeof DisbursementCoinbaseTargetSchema.infer

export const NetworkSchema = type(
  "'base' | 'ethereum' | 'solana' | 'aptos' | 'arbitrum' | 'arbitrum-sepolia' | 'optimism' | 'polygon' | 'world' | 'world-sepolia'",
).describe('The blockchain network for the payment. Supported networks depend on the account type.')

export type Network = typeof NetworkSchema.infer

export const DisbursementWalletTargetSchema = type({
  address: BlockchainAddressSchema.describe('The onchain crypto address of the recipient.'),
  network: NetworkSchema.describe('The blockchain network on which the target receives funds.'),
}).describe('An onchain address that receives the disbursement.')

export type DisbursementWalletTarget = typeof DisbursementWalletTargetSchema.infer

export const DisbursementTargetSchema = type(DisbursementCoinbaseTargetSchema)
  .or(DisbursementWalletTargetSchema)
  .describe('The recipient of the disbursement: a Coinbase user account or an onchain address.')

export type DisbursementTarget = typeof DisbursementTargetSchema.infer

export const DisbursementSchema = type({
  disbursementId: DisbursementIdSchema.describe('The unique identifier of the disbursement.'),
  source: DisbursementSourceSchema.describe('The source from which the disbursement is funded.'),
  target: DisbursementTargetSchema.describe('The target receiving the disbursement.'),
  amount: type('string').describe(
    'A decimal representation of the disbursed amount, denominated in `asset`.',
  ),
  asset: AssetSchema.describe('The symbol of the asset for the disbursement amount.'),
  status: PaymentActionStatusSchema.describe('The current status of the disbursement.'),
  'reason?': type('string').describe('Human-readable reason for the disbursement.'),
  'externalReferenceId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
    ),
  'customerDisplay?': type(OperationCustomerDisplaySchema)
    .and(
      type({
        'merchantName?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The merchant name displayed to the recipient. Reflects the supplied `merchantName` or the default merchant name configured for your entity.',
          ),
      }),
    )
    .describe(
      'Display information shown to the recipient for this disbursement. If `referenceCode` was omitted when creating the disbursement, a generated code is returned.',
    ),
  'metadata?': MetadataSchema,
  'error?': PaymentErrorSchema.describe(
    'Error details, present only when the disbursement failed.',
  ),
  'onchainTransactions?': type(OnchainTransactionSchema)
    .array()
    .describe('The onchain transactions associated with this disbursement.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the disbursement was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the disbursement was last updated.'),
}).describe(
  'A payment from a CDP account you own to a Coinbase user account or an onchain address, independent of a payment session.',
)

export type Disbursement = typeof DisbursementSchema.infer

export const DisbursementComplianceSchema = type(ComplianceSchema)
  .and(
    type({
      'recipient?': PersonSchema.describe(
        'Information about the person receiving this disbursement. Required by some entity configurations to meet regulatory requirements for fund transfers. When required, omitting this field or leaving required sub-fields empty returns a 400 listing the specific fields needed.',
      ),
    }),
  )
  .describe(
    'Compliance context for a disbursement request. Extends the base Compliance schema with recipient information required for travel rule obligations.\nThis object is request-only — it is never echoed back in responses.',
  )

export type DisbursementCompliance = typeof DisbursementComplianceSchema.infer

export const CreateDisbursementRequestSchema = type({
  source: DisbursementSourceSchema.describe('The source from which to fund the disbursement.'),
  target: DisbursementTargetSchema.describe('The target receiving the disbursement.'),
  amount: type('string').describe(
    'A decimal representation of the amount to disburse, denominated in `asset`.',
  ),
  asset: AssetSchema.describe('The symbol of the asset for the disbursement amount.'),
  'reason?': type('string').describe('Human-readable reason for the disbursement.'),
  'externalReferenceId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
    ),
  'customerDisplay?': type(OperationCustomerDisplaySchema)
    .and(
      type({
        'merchantName?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The merchant name to display to the recipient. When provided, this overrides the default merchant name configured for your entity. If omitted or empty, the default name is used. Useful when a merchant operates multiple storefronts or brands under a single entity.',
          ),
      }),
    )
    .describe(
      'Display information shown to the recipient for this disbursement. If `referenceCode` is omitted, one is generated.',
    ),
  'metadata?': MetadataSchema,
  'compliance?': DisbursementComplianceSchema.describe(
    'Compliance context for this disbursement. Carries recipient information required by some entity configurations to meet regulatory requirements.',
  ),
}).describe('A request to create a disbursement.')

export type CreateDisbursementRequest = typeof CreateDisbursementRequestSchema.infer

export const EmailAuthenticationSchema = type({
  type: type("'email'").describe('The type of authentication information.'),
  email: EmailSchema.describe('The email address of the end user.'),
}).describe(
  'Information about an end user who authenticates using a one-time password sent to their email address.',
)

export type EmailAuthentication = typeof EmailAuthenticationSchema.infer

export const SmsAuthenticationSchema = type({
  type: type("'sms'").describe('The type of authentication information.'),
  phoneNumber: PhoneNumberSchema.describe(
    'Phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
  ),
}).describe(
  'Information about an end user who authenticates using a one-time password sent to their phone number via SMS.',
)

export type SmsAuthentication = typeof SmsAuthenticationSchema.infer

export const DeveloperJWTAuthenticationSchema = type({
  type: type("'jwt'").describe('The type of authentication information.'),
  kid: type('string').describe('The key ID of the JWK used to sign the JWT.'),
  sub: type('string').describe(
    'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
  ),
}).describe('Information about an end user who authenticates using a JWT issued by the developer.')

export type DeveloperJWTAuthentication = typeof DeveloperJWTAuthenticationSchema.infer

export const OAuth2ProviderTypeSchema = type(
  "'google' | 'apple' | 'x' | 'telegram' | 'github'",
).describe('The type of OAuth2 provider.')

export type OAuth2ProviderType = typeof OAuth2ProviderTypeSchema.infer

export const OAuth2AuthenticationSchema = type({
  type: OAuth2ProviderTypeSchema,
  sub: type('string').describe(
    'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
  ),
  'email?': type('string').describe(
    "The email address of the end user contained within the user's ID token, if available from third-party OAuth2 provider's token exchange.",
  ),
  'name?': type('string').describe(
    "The full name of the end user if available from third-party OAuth2 provider's token exchange.",
  ),
  'username?': type('string').describe(
    "The username of the end user if available from third-party OAuth2 provider's token exchange.",
  ),
}).describe('Information about an end user who authenticates using a third-party provider.')

export type OAuth2Authentication = typeof OAuth2AuthenticationSchema.infer

export const TelegramAuthenticationSchema = type({
  type: OAuth2ProviderTypeSchema,
  id: type('number.integer').describe('The Telegram ID for the end user.'),
  'firstName?': type('string').describe("The Telegram user's first name."),
  'lastName?': type('string').describe("The Telegram user's last name."),
  'photoUrl?': type('string').describe("The Telegram user's profile picture."),
  authDate: type('number.integer').describe("The Telegram user's last login as a Unix timestamp."),
  'username?': type('string').describe("The Telegram user's username."),
}).describe('Information about an end user who authenticates using Telegram.')

export type TelegramAuthentication = typeof TelegramAuthenticationSchema.infer

export const SiweAuthenticationSchema = type({
  type: type("'siwe'").describe('The type of authentication information.'),
  address: BlockchainAddressSchema.describe(
    'The ERC-55 checksummed Ethereum address of the end user.',
  ),
}).describe(
  'Information about an end user who authenticates using Sign In With Ethereum (EIP-4361).',
)

export type SiweAuthentication = typeof SiweAuthenticationSchema.infer

export const AuthenticationMethodSchema = type(
  type(
    type(
      type(type(EmailAuthenticationSchema).or(SmsAuthenticationSchema)).or(
        DeveloperJWTAuthenticationSchema,
      ),
    ).or(OAuth2AuthenticationSchema),
  ).or(TelegramAuthenticationSchema),
)
  .or(SiweAuthenticationSchema)
  .describe('Information about how the end user is authenticated.')

export type AuthenticationMethod = typeof AuthenticationMethodSchema.infer

export const AuthenticationMethodsSchema = type(AuthenticationMethodSchema)
  .array()
  .describe('The list of valid authentication methods linked to the end user.')

export type AuthenticationMethods = typeof AuthenticationMethodsSchema.infer

export const MFAMethodsSchema = type({
  'enrollmentPromptedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the end user was prompted for MFA enrollment, in ISO 8601 format. If the this field exists, and the user has no other enrolled MFA methods, then the user skipped MFA enrollment.',
  ),
  'totp?': type({
    enrolledAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the method was enrolled, in ISO 8601 format.'),
  }).describe("An object containing information about the end user's TOTP enrollment."),
  'sms?': type({
    enrolledAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the method was enrolled, in ISO 8601 format.'),
  }).describe("An object containing information about the end user's SMS MFA enrollment."),
}).describe("Information about the end user's MFA enrollments.\n")

export type MFAMethods = typeof MFAMethodsSchema.infer

export const EndUserEvmAccountSchema = type({
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The address of the EVM account.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the account was created, in ISO 8601 format.'),
  'exportedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
    ),
  'ejectedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
    ),
}).describe('Information about an EVM account associated with an end user.')

export type EndUserEvmAccount = typeof EndUserEvmAccountSchema.infer

export const EndUserEvmSmartAccountSchema = type({
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The address of the EVM smart account.'),
  ownerAddresses: type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The address of an EVM EOA account that owns this smart account.'),
  )
    .array()
    .describe(
      'The addresses of the EVM EOA accounts that own this smart account. Smart accounts can have multiple owners, such as when spend permissions are enabled.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the account was created, in ISO 8601 format.'),
}).describe('Information about an EVM smart account associated with an end user.')

export type EndUserEvmSmartAccount = typeof EndUserEvmSmartAccountSchema.infer

export const EndUserSolanaAccountSchema = type({
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded address of the Solana account.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the account was created, in ISO 8601 format.'),
  'exportedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
    ),
  'ejectedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
    ),
}).describe('Information about a Solana account associated with an end user.')

export type EndUserSolanaAccount = typeof EndUserSolanaAccountSchema.infer

export const EndUserSchema = type({
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
    ),
  authenticationMethods: AuthenticationMethodsSchema,
  'mfaMethods?': MFAMethodsSchema,
  evmAccounts: type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The address of the EVM account associated with the end user.'),
  )
    .array()
    .describe(
      '**DEPRECATED**: Use `evmAccountObjects` instead for richer account information. The list of EVM account addresses associated with the end user. End users can have up to 10 EVM accounts.',
    ),
  evmAccountObjects: type(EndUserEvmAccountSchema)
    .array()
    .describe(
      'The list of EVM accounts associated with the end user. End users can have up to 10 EVM accounts.',
    ),
  evmSmartAccounts: type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The address of the EVM smart account associated with the end user.'),
  )
    .array()
    .describe(
      '**DEPRECATED**: Use `evmSmartAccountObjects` instead for richer account information including owner relationships. The list of EVM smart account addresses associated with the end user. Each EVM EOA can own one smart account.',
    ),
  evmSmartAccountObjects: type(EndUserEvmSmartAccountSchema)
    .array()
    .describe(
      'The list of EVM smart accounts associated with the end user. Each EVM EOA can own one smart account.',
    ),
  solanaAccounts: type(
    type('string')
      .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .describe('The base58 encoded address of the Solana account associated with the end user.'),
  )
    .array()
    .describe(
      '**DEPRECATED**: Use `solanaAccountObjects` instead for richer account information. The list of Solana account addresses associated with the end user. End users can have up to 10 Solana accounts.',
    ),
  solanaAccountObjects: type(EndUserSolanaAccountSchema)
    .array()
    .describe(
      'The list of Solana accounts associated with the end user. End users can have up to 10 Solana accounts.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the end user was created, in ISO 8601 format.'),
}).describe('Information about the end user.')

export type EndUser = typeof EndUserSchema.infer

export const BorrowProductNetworkSchema = type("'base'").describe(
  'The name of the EVM network that a borrow product is deployed on.',
)

export type BorrowProductNetwork = typeof BorrowProductNetworkSchema.infer

export const BorrowProductProtocolSchema = type("'morpho_blue'").describe(
  'The lending protocol that operates the borrow product.',
)

export type BorrowProductProtocol = typeof BorrowProductProtocolSchema.infer

export const BorrowProductIdSchema = type('string')
  .and(/^bp_[a-f0-9-]{36}$/)
  .describe(
    'The globally unique ID of the borrow product, which is a UUID prefixed with the string `bp_`.',
  )

export type BorrowProductId = typeof BorrowProductIdSchema.infer

export const BorrowProductVenueSchema = type({
  venueId: type('string')
    .and(/^bp_venue_[a-f0-9-]{36}$/)
    .describe(
      'A stable identifier for the venue, which is a UUID prefixed with the string `bp_venue_`.',
    ),
  entrypointAddress: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe("The contract address of the venue's entrypoint."),
  name: type('string').describe('A human-readable name for the venue.'),
}).describe(
  'The onchain venue that hosts a borrow product. The venue comprises the protocol and  network the product is deployed on. An example of a venue would be Morpho Blue on  Base Mainnet.',
)

export type BorrowProductVenue = typeof BorrowProductVenueSchema.infer

export const BorrowProductTokenSchema = type({
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The contract address of the token.'),
  symbol: type('string').describe('The symbol of the token (e.g. USDC, WETH).'),
  decimals: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of decimal places used by the token.'),
}).describe('A token on an EVM borrow product network.')

export type BorrowProductToken = typeof BorrowProductTokenSchema.infer

export const BorrowProductAssetCapabilitySchema = type({
  type: type("'collateral' | 'debt'").describe(
    'The role the asset plays within the product. `collateral` indicates the asset can be posted as collateral, and `debt` indicates the asset can be borrowed.',
  ),
  enabled: type('boolean').describe(
    "Whether this capability is currently active. For example, an asset with a `collateral` capability and `enabled: false` cannot currently be borrowed against.\nSome venues may temporarily disable an asset's capability, which will be  reflected in the `enabled` field. This would not affect any user's existing  borrow positions.",
  ),
}).describe(
  'A capability an asset provides within a borrow product, describing the role the asset plays, either as collateral or debt, and whether that capability is currently active.',
)

export type BorrowProductAssetCapability = typeof BorrowProductAssetCapabilitySchema.infer

export const BorrowProductAssetSchema = type({
  assetId: type('string')
    .and(/^bp_asset_[a-f0-9-]{36}$/)
    .describe(
      'A stable identifier for the asset within the product, which is a UUID prefixed with the string `bp_asset_`.',
    ),
  token: BorrowProductTokenSchema.describe(
    'The onchain token that can be used as collateral or debt.',
  ),
  capabilities: type(type(BorrowProductAssetCapabilitySchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The capabilities this asset provides within the borrow product. An asset may be used as collateral and/or debt.',
    ),
}).describe(
  'The assets available to be borrowed or borrowed against in this market, together with the capabilities (collateral and/or debt) they provide.',
)

export type BorrowProductAsset = typeof BorrowProductAssetSchema.infer

export const BorrowProductSnapshotSchema = type({
  blockNumber: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The block number at which the state was observed.'),
  blockHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe('The hash of the block at which the state was observed.'),
  blockTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The onchain block timestamp at which the state was observed in Unix seconds.'),
  observedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp at which the state was observed.'),
}).describe(
  'The point-in-time at which onchain state, such as a borrow product or borrow position, was captured. This is when the data was last read from the chain.',
)

export type BorrowProductSnapshot = typeof BorrowProductSnapshotSchema.infer

export const MorphoBlueMarketParamsSchema = type({
  onchainMarketId: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe(
      'The Morpho Blue native bytes32 market ID that uniquely identifies  the underlying market onchain.',
    ),
  loanToken: BorrowProductTokenSchema.describe('The token that is borrowed in the product.'),
  collateralToken: BorrowProductTokenSchema.describe(
    'The token posted as collateral in the product.',
  ),
  oracleAddress: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The contract address of the oracle used to price the collateral token against the loan token.',
    ),
  interestRateModelAddress: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      "The contract address of the interest rate model that governs the product's borrow rate.",
    ),
  lltvBps: type('number.integer >= 0 & number.integer <= 10000').describe(
    'The liquidation loan-to-value of the product, expressed in basis points. For example, `9150` represents an LLTV of 91.5%.',
  ),
}).describe(
  "Morpho Blue's immutable onchain market parameters that uniquely define a borrow product.",
)

export type MorphoBlueMarketParams = typeof MorphoBlueMarketParamsSchema.infer

export const MorphoBlueProtocolDetailsSchema = type({
  type: type("'morpho_blue'").describe(
    'The protocol type, used to discriminate the protocol details schema.',
  ),
  marketParams: MorphoBlueMarketParamsSchema.describe(
    'The Morpho Blue market parameters that uniquely define the product onchain.',
  ),
}).describe(
  'Morpho Blue-specific immutable onchain protocol details that uniquely define a borrow product.',
)

export type MorphoBlueProtocolDetails = typeof MorphoBlueProtocolDetailsSchema.infer

export const BorrowProductProtocolDetailsSchema = type(MorphoBlueProtocolDetailsSchema)
  .and({ type: "'morpho_blue'" })
  .describe(
    "Protocol-specific immutable onchain details that uniquely define a borrow product. The `type` field indicates which protocol-specific schema describes the product's details.",
  )

export type BorrowProductProtocolDetails = typeof BorrowProductProtocolDetailsSchema.infer

export const BorrowProductSchema = type({
  borrowProductId: BorrowProductIdSchema,
  network: BorrowProductNetworkSchema,
  name: type('string').describe(
    'A human-readable name for the product, typically derived from its loan and collateral tokens.',
  ),
  venue: BorrowProductVenueSchema,
  assets: type(BorrowProductAssetSchema)
    .array()
    .describe('The assets available to be borrowed or borrowed against in this market.'),
  snapshot: BorrowProductSnapshotSchema,
  protocolDetails: BorrowProductProtocolDetailsSchema,
}).describe(
  'A borrow product on an EVM network, operated by a lending protocol such as Morpho Blue. \nA borrow product is a protocol-native representation of a borrowable market,  describing the venue that hosts it, the assets that are borrowed or borrowed against  in it, a point-in-time snapshot of its onchain state, and the protocol-specific  immutable parameters that uniquely define it.',
)

export type BorrowProduct = typeof BorrowProductSchema.infer

export const PaymasterContextSchema = type('unknown').describe(
  'The ERC-7677 `context` object forwarded to the paymaster service as part of the `paymasterService` capability. The fields in this object are defined by the paymaster service provider; CDP forwards them to the paymaster unchanged. This field is only valid when a paymaster is configured for the request. Providing `paymasterContext` without a paymaster configured results in an `invalid_request` error.',
)

export type PaymasterContext = typeof PaymasterContextSchema.infer

export const VaultIdSchema = type('string')
  .and(/^vault_[a-f0-9-]{36}$/)
  .describe(
    'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
  )

export type VaultId = typeof VaultIdSchema.infer

export const LendNetworkSchema = type("'base'").describe(
  'The network on which the lend resource (catalog vault or vault) is deployed.',
)

export type LendNetwork = typeof LendNetworkSchema.infer

export const NonNegativeDecimalSchema = type('string')
  .and(/^(0|[1-9][0-9]*)([.][0-9]+)?$/)
  .describe(
    'A non-negative decimal string without scientific notation, whitespace, leading zeros, or a trailing dot. Zero is allowed.',
  )

export type NonNegativeDecimal = typeof NonNegativeDecimalSchema.infer

export const LendPositionSchema = type({
  vaultId: VaultIdSchema,
  network: LendNetworkSchema,
  underlyingAsset: AssetSchema.describe("The symbol of the vault's underlying asset."),
  vaultShares: NonNegativeDecimalSchema.describe(
    "The account's vault share balance in standard units of the share token.",
  ),
  assetBalance: NonNegativeDecimalSchema.describe(
    'The current underlying asset value of the shares, in standard units of underlyingAsset.',
  ),
}).describe("An account's current share balance and underlying asset value in a lend vault.")

export type LendPosition = typeof LendPositionSchema.infer

export const VaultDepositAmountSchema = PositiveDecimalSchema.describe(
  'The amount of the vault\'s underlying asset to deposit, as a decimal string in standard unit denomination of the asset (i.e. "25.50" for 25.50 USDC).',
)

export type VaultDepositAmount = typeof VaultDepositAmountSchema.infer

export const VaultDepositReceiverSchema = BlockchainAddressSchema.describe(
  'The 0x-prefixed address that receives the minted vault shares. Defaults to the depositing account given in the path.',
)

export type VaultDepositReceiver = typeof VaultDepositReceiverSchema.infer

export const VaultDepositRequestSchema = type({
  'vaultId?': VaultIdSchema,
  'amount?': VaultDepositAmountSchema,
  'receiver?': VaultDepositReceiverSchema,
  'walletSecretId?': type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
    ),
}).describe(
  'Fields shared by vault deposit requests. Composed into `EoaVaultDepositRequest` and `SmartAccountVaultDepositRequest`,  which add their account-specific fields on top.',
)

export type VaultDepositRequest = typeof VaultDepositRequestSchema.infer

export const VaultDepositMaxSlippageBpsSchema = type(
  'number.integer >= 0 & number.integer <= 9999',
).describe(
  "The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. The deposit reverts if the vault's share price moves beyond this bound. A guard of 100 bps (i.e. 1%) is applied when omitted.",
)

export type VaultDepositMaxSlippageBps = typeof VaultDepositMaxSlippageBpsSchema.infer

export const EoaVaultDepositRequestSchema = type(VaultDepositRequestSchema).and(
  type({ 'maxSlippageBps?': VaultDepositMaxSlippageBpsSchema }).describe(
    "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM account (EOA). The end user signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
  ),
)

export type EoaVaultDepositRequest = typeof EoaVaultDepositRequestSchema.infer

export const EoaVaultDepositResponseSchema = type({
  transactionHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe('The hash of the broadcast deposit transaction, as a 0x-prefixed hex string.'),
}).describe('The result of a vault deposit from an EOA after broadcast.')

export type EoaVaultDepositResponse = typeof EoaVaultDepositResponseSchema.infer

export const VaultWithdrawAmountSchema = PositiveDecimalSchema.describe(
  'The amount of the vault\'s underlying asset to withdraw, as a decimal string in standard unit denomination of the asset (i.e. "25.50" for 25.50 USDC). Cannot be used when `withdrawAll` is `true`.',
)

export type VaultWithdrawAmount = typeof VaultWithdrawAmountSchema.infer

export const VaultWithdrawAllSchema = type('boolean').describe(
  "Whether to withdraw the account's entire position in the vault. When true, every vault share held by the account is redeemed for the underlying asset (e.g. USDC). Cannot be `true` when `amount` is set.",
)

export type VaultWithdrawAll = typeof VaultWithdrawAllSchema.infer

export const VaultWithdrawReceiverSchema = BlockchainAddressSchema.describe(
  'The 0x-prefixed address that receives the withdrawn underlying asset. Defaults to the withdrawing account given in the path.',
)

export type VaultWithdrawReceiver = typeof VaultWithdrawReceiverSchema.infer

export const VaultWithdrawMaxSlippageBpsSchema = type(
  'number.integer >= 0 & number.integer <= 9999',
).describe(
  'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
)

export type VaultWithdrawMaxSlippageBps = typeof VaultWithdrawMaxSlippageBpsSchema.infer

export const VaultWithdrawRequestSchema = type({
  vaultId: VaultIdSchema,
  'amount?': VaultWithdrawAmountSchema,
  'withdrawAll?': VaultWithdrawAllSchema,
  'receiver?': VaultWithdrawReceiverSchema,
  'maxSlippageBps?': VaultWithdrawMaxSlippageBpsSchema,
  'walletSecretId?': type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
    ),
}).describe(
  'Fields shared by vault withdrawal requests. Composed into `EoaVaultWithdrawRequest` and `SmartAccountVaultWithdrawRequest`, which add their account-specific fields on top.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
)

export type VaultWithdrawRequest = typeof VaultWithdrawRequestSchema.infer

export const EoaVaultWithdrawRequestSchema = type(VaultWithdrawRequestSchema).and(
  type('unknown').describe(
    "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an end user's EVM account. The end user signs an EIP-2612 permit over their vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.",
  ),
)

export type EoaVaultWithdrawRequest = typeof EoaVaultWithdrawRequestSchema.infer

export const EoaVaultWithdrawResponseSchema = type({
  transactionHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe('The hash of the broadcast withdrawal transaction, as a 0x-prefixed hex string.'),
}).describe('The result of a vault withdrawal from an EOA after broadcast.')

export type EoaVaultWithdrawResponse = typeof EoaVaultWithdrawResponseSchema.infer

export const RevokeDelegationRequestSchema = type({
  'walletSecretId?': type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
    ),
}).describe('The request body for revoking a user-scoped or account-scoped delegation.')

export type RevokeDelegationRequest = typeof RevokeDelegationRequestSchema.infer

export const EvmEip7702DelegationNetworkSchema = type(
  "'base-sepolia' | 'base' | 'arbitrum' | 'optimism' | 'polygon' | 'ethereum' | 'ethereum-sepolia'",
).describe('The network for the EIP-7702 delegation.')

export type EvmEip7702DelegationNetwork = typeof EvmEip7702DelegationNetworkSchema.infer

export const EvmUserOperationNetworkSchema = type(
  "'base-sepolia' | 'base' | 'arbitrum' | 'optimism' | 'zora' | 'polygon' | 'bnb' | 'avalanche' | 'ethereum' | 'ethereum-sepolia'",
).describe('The network the user operation is for.')

export type EvmUserOperationNetwork = typeof EvmUserOperationNetworkSchema.infer

export const EvmCallSchema = type({
  to: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The address the call is directed to.'),
  value: type('string').describe('The amount of ETH to send with the call, in wei.'),
  data: type('string')
    .and(/^0x[0-9a-fA-F]*$/)
    .describe(
      'The call data to send. This is the hex-encoded data of the function call consisting of the method selector and the function arguments.',
    ),
  'overrideGasLimit?': type('string').describe(
    "The override gas limit to use for the call instead of the bundler's estimated gas limit.",
  ),
})

export type EvmCall = typeof EvmCallSchema.infer

export const UserOperationReceiptRevertSchema = type({
  data: type('string')
    .and(/^0x[0-9a-fA-F]*$/)
    .describe('The 0x-prefixed raw hex string.'),
  message: type('string').describe('Human-readable revert reason if able to decode.'),
}).describe('The revert data if the user operation has reverted.')

export type UserOperationReceiptRevert = typeof UserOperationReceiptRevertSchema.infer

export const UserOperationReceiptSchema = type({
  'revert?': UserOperationReceiptRevertSchema,
  'transactionHash?': type('string')
    .and(/^0x[a-fA-F0-9]{64}$/)
    .describe('The hash of this transaction as 0x-prefixed string.'),
  'blockHash?': type('string')
    .and(/^0x[0-9a-fA-F]{64}$|^$/)
    .describe('The block hash of the block including the transaction as 0x-prefixed string.'),
  'blockNumber?': type('number.integer').describe(
    'The block height (number) of the block including the transaction.',
  ),
  'gasUsed?': type('string').describe('The gas used for landing this user operation.'),
}).describe('The receipt that contains information about the execution of user operation.')

export type UserOperationReceipt = typeof UserOperationReceiptSchema.infer

export const EvmUserOperationSchema = type({
  network: EvmUserOperationNetworkSchema,
  userOpHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe(
      'The hash of the user operation. This is not the transaction hash, as a transaction consists of multiple user operations. The user operation hash is the hash of this particular user operation which gets signed by the owner of the Smart Account.',
    ),
  calls: type(EvmCallSchema).array().describe('The list of calls in the user operation.'),
  status: type("'pending' | 'signed' | 'broadcast' | 'complete' | 'dropped' | 'failed'").describe(
    'The status of the user operation.',
  ),
  'transactionHash?': type('string')
    .and(/^0x[0-9a-fA-F]{64}$|^$/)
    .describe(
      'The hash of the transaction that included this particular user operation. This gets set after the user operation is broadcasted and the transaction is included in a block.',
    ),
  'receipts?': type(UserOperationReceiptSchema)
    .array()
    .describe('The list of receipts associated with the user operation.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp at which the prepared user operation expires.'),
}).describe('A smart account operation response.')

export type EvmUserOperation = typeof EvmUserOperationSchema.infer

export const BorrowPositionAssetAmountSchema = type({
  assetId: type('string')
    .and(/^bp_asset_[a-f0-9-]{36}$/)
    .describe(
      'The stable identifier for the asset within the borrow product, which is a UUID prefixed with the string `bp_asset_`. This matches the `assetId` of the corresponding asset on the borrow product.',
    ),
  token: BorrowProductTokenSchema.describe('The onchain token this balance is denominated in.'),
  amount: PositiveDecimalSchema.describe(
    'The token balance as a decimal string in the token\'s standard unit denomination (i.e. "5000" for 5000 mGLO).',
  ),
}).describe(
  "The balance of either the collateral or debt token for a borrow position, as a decimal string in the token's standard unit denomination.",
)

export type BorrowPositionAssetAmount = typeof BorrowPositionAssetAmountSchema.infer

export const BorrowPositionDebtSchema = type(BorrowPositionAssetAmountSchema)
  .and(
    type({
      'borrowApyBps?': type('number.integer >= 0').describe(
        'The current annualized borrow rate for the debt, expressed in basis points. For example, `525` represents a borrow APY of 5.25%. Omitted when the rate is unavailable.',
      ),
    }),
  )
  .describe(
    'The debt balance for a borrow position, including accrued interest, plus its current borrow rate.',
  )

export type BorrowPositionDebt = typeof BorrowPositionDebtSchema.infer

export const BorrowPositionHealthStatusSchema = type(
  "'no_debt' | 'healthy' | 'undercollateralized'",
).describe(
  'The aggregate health of a borrow position.\n\n- `no_debt`: the position has no outstanding debt.\n- `healthy`: the position has debt and is above its liquidation threshold.\n- `undercollateralized`: the position is at or below its liquidation threshold and may be eligible for liquidation.',
)

export type BorrowPositionHealthStatus = typeof BorrowPositionHealthStatusSchema.infer

export const MorphoBlueOnchainStateSchema = type({
  type: BorrowProductProtocolSchema.describe(
    'The protocol type, used to discriminate the onchain state schema.',
  ),
  collateral: type(BorrowPositionAssetAmountSchema)
    .array()
    .describe('The non-zero collateral balances securing the position.'),
  debt: type(BorrowPositionDebtSchema)
    .array()
    .describe('The non-zero debt balances owed by the position.'),
  'healthFactor?': type('string').describe(
    "The position's liquidation headroom as a decimal string, where `1.0` is the liquidation boundary and higher is safer. For example, `1.79` means the position's weighted collateral is 1.79x its debt. Omitted when the position has no debt.",
  ),
  'currentLtvBps?': type('number.integer >= 0').describe(
    "The position's current loan-to-value, expressed in basis points. For example, `5000` represents a current LTV of 50%. Omitted when the position has no debt.",
  ),
  'liquidationThresholdBps?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'The loan-to-value at which the position becomes eligible for liquidation, expressed in basis points. For example, `8250` represents 82.5%. Omitted when the position has no debt.',
  ),
  healthStatus: BorrowPositionHealthStatusSchema,
}).describe(
  "The live onchain state of a Morpho Blue borrow position, read at the block described by the position's snapshot.",
)

export type MorphoBlueOnchainState = typeof MorphoBlueOnchainStateSchema.infer

export const BorrowPositionOnchainStateSchema = type(MorphoBlueOnchainStateSchema)
  .and({ type: "'morpho_blue'" })
  .describe(
    'The live onchain state of a borrow position. The `type` field indicates which protocol-specific schema describes the state.',
  )

export type BorrowPositionOnchainState = typeof BorrowPositionOnchainStateSchema.infer

export const BorrowPositionSchema = type({
  borrowProductId: BorrowProductIdSchema,
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The smart account address that owns the borrow position.'),
  network: BorrowProductNetworkSchema,
  snapshot: BorrowProductSnapshotSchema,
  onchainState: BorrowPositionOnchainStateSchema,
}).describe(
  'A borrow position held by a smart account in a borrow product, together with its live onchain state read at a point-in-time snapshot.',
)

export type BorrowPosition = typeof BorrowPositionSchema.infer

export const CreateBorrowPositionRequestSchema = type({
  borrowProductId: BorrowProductIdSchema,
  collateralAmount: PositiveDecimalSchema.describe(
    'The amount of collateral to post, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).',
  ),
  loanAmount: PositiveDecimalSchema.describe(
    'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).',
  ),
  walletSecretId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
    ),
  useCdpPaymaster: type('boolean').describe(
    'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
  ),
  'paymasterUrl?': UrlSchema.describe(
    'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
  ),
  'paymasterContext?': PaymasterContextSchema.describe(
    'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
  ),
}).describe(
  "A request to create a borrow position for an end user's smart account for the specified borrow product. \nThe smart account posts collateral and borrows against it, broadcasting a user operation  to open the position onchain.",
)

export type CreateBorrowPositionRequest = typeof CreateBorrowPositionRequestSchema.infer

export const AdjustBorrowPositionRequestSchema = type({
  borrowProductId: BorrowProductIdSchema,
  'addCollateralAmount?': PositiveDecimalSchema.describe(
    'The amount of collateral to add to the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC). Must not be combined with `removeCollateralAmount` or `repayLoanAmount`.',
  ),
  'removeCollateralAmount?': PositiveDecimalSchema.describe(
    'The amount of collateral to withdraw from the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).  Must not be combined with `addCollateralAmount` or `borrowLoanAmount`.',
  ),
  'repayLoanAmount?': PositiveDecimalSchema.describe(
    'The amount of the loan token to repay, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `borrowLoanAmount` or `addCollateralAmount`.',
  ),
  'borrowLoanAmount?': PositiveDecimalSchema.describe(
    'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `repayLoanAmount` or `removeCollateralAmount`.',
  ),
  walletSecretId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
    ),
  useCdpPaymaster: type('boolean').describe(
    'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
  ),
  'paymasterUrl?': UrlSchema.describe(
    'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
  ),
  'paymasterContext?': PaymasterContextSchema.describe(
    'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
  ),
}).describe(
  "A request to adjust an existing borrow position for an end user's smart account on the specified borrow product.\nThe request can supply collateral, withdraw collateral, repay debt, and/or borrow more of the loan asset, broadcasting a user operation to apply the changes onchain.\nA single request must not combine `addCollateralAmount` with `removeCollateralAmount` or `repayLoanAmount`, and must not combine `borrowLoanAmount` with `repayLoanAmount` or `removeCollateralAmount`. Otherwise any subset of the four amount fields may be supplied; at least one is required.",
)

export type AdjustBorrowPositionRequest = typeof AdjustBorrowPositionRequestSchema.infer

export const CloseBorrowPositionRequestSchema = type({
  borrowProductId: BorrowProductIdSchema,
  walletSecretId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe(
      'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
    ),
  useCdpPaymaster: type('boolean').describe(
    'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
  ),
  'paymasterUrl?': UrlSchema.describe(
    'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
  ),
  'paymasterContext?': PaymasterContextSchema.describe(
    'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
  ),
}).describe(
  "A request to close an end user smart account's borrow position for the specified borrow product.\nClosing fully repays the position's outstanding loan and withdraws all remaining collateral back to the smart account, broadcasting a single user operation to settle the position onchain. There is no partial close; use `adjustBorrowPositionWithEndUserAccount` to adjust a position without closing it.",
)

export type CloseBorrowPositionRequest = typeof CloseBorrowPositionRequestSchema.infer

export const VaultDepositUseCdpPaymasterSchema = type('boolean').describe(
  'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to deposit without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
)

export type VaultDepositUseCdpPaymaster = typeof VaultDepositUseCdpPaymasterSchema.infer

export const VaultDepositPaymasterUrlSchema = UrlSchema.describe(
  "Optional custom Paymaster URL to use for gas sponsorship. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
)

export type VaultDepositPaymasterUrl = typeof VaultDepositPaymasterUrlSchema.infer

export const SmartAccountVaultDepositRequestSchema = type(VaultDepositRequestSchema).and(
  type({
    'useCdpPaymaster?': VaultDepositUseCdpPaymasterSchema,
    'paymasterUrl?': VaultDepositPaymasterUrlSchema,
    'paymasterContext?': PaymasterContextSchema,
  }).describe(
    "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM Smart Account. The token approval and deposit are batched into a single user operation.",
  ),
)

export type SmartAccountVaultDepositRequest = typeof SmartAccountVaultDepositRequestSchema.infer

export const SmartAccountVaultDepositResponseSchema = type({
  userOpHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe('The hash of the user operation executing the deposit, as a 0x-prefixed hex string.'),
}).describe('The result of a vault deposit from an EVM Smart Account after broadcast.')

export type SmartAccountVaultDepositResponse = typeof SmartAccountVaultDepositResponseSchema.infer

export const VaultWithdrawUseCdpPaymasterSchema = type('boolean').describe(
  'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to withdraw without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
)

export type VaultWithdrawUseCdpPaymaster = typeof VaultWithdrawUseCdpPaymasterSchema.infer

export const VaultWithdrawPaymasterUrlSchema = UrlSchema.describe(
  "Optional custom Paymaster URL to use for gas sponsorship. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
)

export type VaultWithdrawPaymasterUrl = typeof VaultWithdrawPaymasterUrlSchema.infer

export const SmartAccountVaultWithdrawRequestSchema = type(VaultWithdrawRequestSchema).and(
  type({
    'useCdpPaymaster?': VaultWithdrawUseCdpPaymasterSchema,
    'paymasterUrl?': VaultWithdrawPaymasterUrlSchema,
    'paymasterContext?': PaymasterContextSchema,
  }).describe(
    "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an end user's EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
  ),
)

export type SmartAccountVaultWithdrawRequest = typeof SmartAccountVaultWithdrawRequestSchema.infer

export const SmartAccountVaultWithdrawResponseSchema = type({
  userOpHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe(
      'The hash of the user operation executing the withdrawal, as a 0x-prefixed hex string.',
    ),
}).describe('The result of a vault withdrawal from an EVM Smart Account after broadcast.')

export type SmartAccountVaultWithdrawResponse = typeof SmartAccountVaultWithdrawResponseSchema.infer

export const X402VersionSchema = type('1 | 2').describe('The version of the x402 protocol.')

export type X402Version = typeof X402VersionSchema.infer

export const X402V2NetworkSchema = type(
  "'eip155:8453' | 'eip155:84532' | 'eip155:137' | 'eip155:42161' | 'eip155:143' | 'eip155:480' | 'eip155:4801' | 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp' | 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'",
).describe(
  'The x402 v2 network identifier in CAIP-2 format. x402 v2 identifies networks by their CAIP-2 chain ID (e.g. `eip155:<chainId>` for EVM networks, `solana:<genesisHash>` for Solana). Supported networks: Base, Polygon, Arbitrum One, World Chain (EVM), Monad (EVM), and Solana.',
)

export type X402V2Network = typeof X402V2NetworkSchema.infer

export const X402V2PaymentRequirementsSchema = type({
  scheme: type("'exact' | 'upto' | 'batch-settlement'").describe(
    'The scheme of the payment protocol to use.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
  ),
  network: X402V2NetworkSchema.describe(
    'The network of the blockchain to send payment on in CAIP-2 format.',
  ),
  asset: BlockchainAddressSchema.describe(
    'The asset to pay with.\n\nFor EVM networks, the asset will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the asset will be a base58-encoded Solana address.',
  ),
  amount: type('string').describe(
    'The amount to pay for the resource in atomic units of the payment asset.',
  ),
  payTo: BlockchainAddressSchema.describe(
    'The destination to pay value to.\n\nFor EVM networks, payTo will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, payTo will be a base58-encoded Solana address.',
  ),
  maxTimeoutSeconds: type('number.integer').describe(
    'The maximum time in seconds for the resource server to respond.',
  ),
  'extra?': type('unknown').describe('The optional additional scheme-specific payment info.'),
}).describe(
  'The x402 v2 payment requirements. Uses CAIP-2 network identifiers and supports `exact`, `upto`, and `batch-settlement` schemes. Carries only the payment fields (no resource metadata — that is in the enclosing `x402V2PaymentPayload.resource`).',
)

export type X402V2PaymentRequirements = typeof X402V2PaymentRequirementsSchema.infer

export const X402V1NetworkSchema = type(
  "'base' | 'base-sepolia' | 'solana' | 'solana-devnet'",
).describe(
  'The x402 v1 network identifier. x402 v1 uses human-readable network names. Supported networks: Base mainnet and testnet, Solana mainnet and devnet.',
)

export type X402V1Network = typeof X402V1NetworkSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('A human-readable description.')

export type Description = typeof DescriptionSchema.infer

export const X402V1PaymentRequirementsSchema = type({
  scheme: type("'exact'").describe(
    'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
  ),
  network: X402V1NetworkSchema.describe('The network of the blockchain to send payment on.'),
  maxAmountRequired: type('string').describe(
    'The maximum amount required to pay for the resource in atomic units of the payment asset.',
  ),
  resource: type('string').describe('The URL of the resource to pay for.'),
  description: DescriptionSchema.describe('A human-readable description of the resource.'),
  mimeType: type('string').describe('The MIME type of the resource response.'),
  'outputSchema?': type('unknown').describe(
    'The optional JSON schema describing the resource output.',
  ),
  payTo: BlockchainAddressSchema.describe(
    'The destination to pay value to.\n\nFor EVM networks, payTo will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, payTo will be a base58-encoded Solana address.',
  ),
  maxTimeoutSeconds: type('number.integer').describe(
    'The maximum time in seconds for the resource server to respond.',
  ),
  asset: BlockchainAddressSchema.describe(
    'The asset to pay with.\n\nFor EVM networks, the asset will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the asset will be a base58-encoded Solana address.',
  ),
  'extra?': type('unknown').describe('The optional additional scheme-specific payment info.'),
}).describe(
  'The x402 v1 payment requirements. Uses human-readable network names, and carries resource metadata (`resource`, `description`, `mimeType`) alongside the payment fields. The only supported scheme is `exact`.',
)

export type X402V1PaymentRequirements = typeof X402V1PaymentRequirementsSchema.infer

export const X402PaymentRequirementsSchema = type(X402V2PaymentRequirementsSchema)
  .or(X402V1PaymentRequirementsSchema)
  .describe(
    "The x402 protocol payment requirements that the resource server expects the client's payment payload to meet.",
  )

export type X402PaymentRequirements = typeof X402PaymentRequirementsSchema.infer

export const X402ResourceInfoSchema = type({
  'url?': type('string').describe('The URL of the resource.'),
  'description?': DescriptionSchema.describe('A human-readable description of the resource.'),
  'mimeType?': type('string').describe('The MIME type of the resource response.'),
}).describe('Describes the resource being accessed in x402 protocol.')

export type X402ResourceInfo = typeof X402ResourceInfoSchema.infer

export const X402PaymentRequiredSchema = type({
  x402Version: X402VersionSchema.describe('The x402 protocol version.'),
  accepts: type(type(X402PaymentRequirementsSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe(
      'The list of payment options the resource server accepts. At least one option must be present.',
    ),
  'resource?': X402ResourceInfoSchema.describe(
    'Optional metadata about the resource being paid for.',
  ),
  'error?': type('string').describe(
    'An optional error message from the resource server describing why payment is required.',
  ),
  'extensions?': type('unknown').describe(
    'Optional protocol extensions. Unknown keys are forwarded as-is into the signed payment payload.',
  ),
}).describe(
  'The x402 protocol payment required response body, returned by a resource server when a request lacks valid payment. Contains the accepted payment options, optional resource metadata, and an optional error message from the resource server.',
)

export type X402PaymentRequired = typeof X402PaymentRequiredSchema.infer

export const X402ExactEvmPayloadSchema = type({
  signature: type('string')
    .and(/^0x[0-9a-fA-F]{130,}$/)
    .describe(
      'The EIP-712 hex-encoded signature of the ERC-3009 authorization message. Smart account signatures may be longer than 65 bytes.',
    ),
  authorization: type({
    from: type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The 0x-prefixed, checksum EVM address of the sender of the payment.'),
    to: type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The 0x-prefixed, checksum EVM address of the recipient of the payment.'),
    value: type('string').describe(
      'The value of the payment, in atomic units of the payment asset.',
    ),
    validAfter: type('string').describe('The unix timestamp after which the payment is valid.'),
    validBefore: type('string').describe('The unix timestamp before which the payment is valid.'),
    nonce: type('string')
      .and(/^0x[0-9a-fA-F]{64}$/)
      .describe('The hex-encoded nonce of the payment (bytes32).'),
  }).describe('The authorization data for the ERC-3009 authorization message.'),
}).describe(
  'The x402 protocol exact scheme payload for EVM networks. The scheme is implemented using ERC-3009. For more details, please see [EVM Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_evm.md).',
)

export type X402ExactEvmPayload = typeof X402ExactEvmPayloadSchema.infer

export const X402ExactEvmPermit2PayloadSchema = type({
  signature: type('string')
    .and(/^0x[0-9a-fA-F]{130,}$/)
    .describe(
      'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
    ),
  permit2Authorization: type({
    from: type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The 0x-prefixed, checksum EVM address of the sender of the payment.'),
    permitted: type({
      token: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed, checksum EVM address of the token to transfer.'),
      amount: type('string').describe('The amount to transfer in atomic units.'),
    }).describe('The token permissions for the transfer.'),
    spender: type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe(
        'The 0x-prefixed, checksum EVM address of the spender (x402 Permit2 proxy contract).',
      ),
    nonce: type('string')
      .and(/^[0-9]+$/)
      .describe('The Permit2 nonce as a decimal string (uint256).'),
    deadline: type('string').describe('The unix timestamp before which the permit is valid.'),
    witness: type({
      to: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed, checksum EVM address of the recipient.'),
      validAfter: type('string').describe('The unix timestamp after which the payment is valid.'),
      'extra?': type('string')
        .and(/^0x[0-9a-fA-F]*$/)
        .describe('Optional hex-encoded extra data.'),
      '+': 'reject',
    }).describe('The witness data containing payment details.'),
  }).describe('The authorization data for the Permit2 PermitWitnessTransferFrom message.'),
}).describe(
  'The x402 protocol exact scheme payload for EVM networks using Permit2. Permit2 is a universal token approval mechanism that works with any ERC-20 token, unlike ERC-3009 which requires token-level support.',
)

export type X402ExactEvmPermit2Payload = typeof X402ExactEvmPermit2PayloadSchema.infer

export const X402ExactSolanaPayloadSchema = type({
  transaction: type('string').describe('The base64-encoded Solana transaction.'),
}).describe(
  'The x402 protocol exact scheme payload for Solana networks. For more details, please see [Solana Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_svm.md).',
)

export type X402ExactSolanaPayload = typeof X402ExactSolanaPayloadSchema.infer

export const X402UptoEvmPermit2PayloadSchema = type({
  signature: type('string')
    .and(/^0x[0-9a-fA-F]{130,}$/)
    .describe(
      'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
    ),
  permit2Authorization: type({
    from: type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('The 0x-prefixed, checksum EVM address of the sender of the payment.'),
    permitted: type({
      token: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed, checksum EVM address of the token to transfer.'),
      amount: type('string').describe(
        'The maximum amount the client authorizes to transfer in atomic units.',
      ),
    }).describe('The token permissions for the transfer.'),
    spender: type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe(
        'The 0x-prefixed, checksum EVM address of the spender (the x402 Upto Permit2 proxy contract).',
      ),
    nonce: type('string')
      .and(/^[0-9]+$/)
      .describe('The Permit2 nonce as a decimal string (uint256).'),
    deadline: type('string').describe('The unix timestamp before which the permit is valid.'),
    witness: type({
      to: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed, checksum EVM address of the recipient.'),
      facilitator: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe(
          'The 0x-prefixed, checksum EVM address of the facilitator authorized to settle this payment. MUST match the `facilitatorAddress` advertised in the payment requirements `extra` field.',
        ),
      validAfter: type('string').describe('The unix timestamp after which the payment is valid.'),
    }).describe(
      'The witness data containing payment details. Includes a `facilitator` field to bind the authorization to a specific facilitator address.',
    ),
  }).describe(
    'The authorization data for the Permit2 PermitWitnessTransferFrom message. The `permitted.amount` is the maximum the client authorizes; the actual settled amount is decided by the resource server at settle time and MUST be less than or equal to it.',
  ),
}).describe(
  'The x402 protocol upto scheme payload for EVM networks using Permit2. The `upto` scheme authorizes a maximum amount and lets the facilitator settle for the actual amount used. Structurally identical to `x402ExactEvmPermit2Payload` except `permit2Authorization.witness` carries an additional `facilitator` address that binds the authorization to a specific facilitator (the one announced via `extra.facilitatorAddress` in the payment requirements). For more details, see [EVM Upto Scheme Details](https://github.com/x402-foundation/x402/blob/main/specs/schemes/upto/scheme_upto_evm.md).',
)

export type X402UptoEvmPermit2Payload = typeof X402UptoEvmPermit2PayloadSchema.infer

export const X402BatchSettlementChannelConfigSchema = type({
  payer: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed, checksum EVM address of the payer (channel funder).'),
  payerAuthorizer: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The 0x-prefixed, checksum EVM address authorized to sign vouchers on behalf of the payer.',
    ),
  receiver: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The 0x-prefixed, checksum EVM address of the receiver (resource server / merchant).',
    ),
  receiverAuthorizer: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The 0x-prefixed, checksum EVM address authorized to sign claim batches on behalf of the receiver (typically the facilitator).',
    ),
  token: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed, checksum EVM address of the ERC-20 payment token.'),
  withdrawDelay: type('number.integer >= 900 & number.integer <= 2592000').describe(
    'The non-cooperative withdraw delay in seconds. Must be between 900 (15 minutes) and 2,592,000 (30 days).',
  ),
  salt: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe(
      'A 32-byte salt used to differentiate channels between the same payer/receiver pair.',
    ),
}).describe(
  'Immutable configuration for an x402 batch-settlement payment channel. The EIP-712 hash of this struct produces the `channelId` used by all batch-settlement payloads.',
)

export type X402BatchSettlementChannelConfig = typeof X402BatchSettlementChannelConfigSchema.infer

export const X402BatchSettlementVoucherSchema = type({
  channelId: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe("The 32-byte EIP-712 hash of the `channelConfig` for this voucher's channel."),
  maxClaimableAmount: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'The cumulative maximum amount (uint128 as decimal string) the receiver is authorized to claim from this channel as of this voucher.',
    ),
  signature: type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe('The EIP-712 hex-encoded signature of the voucher by `payerAuthorizer`.'),
}).describe(
  'A signed cumulative-ceiling voucher for an x402 batch-settlement channel. `maxClaimableAmount` is monotonically increasing across requests in the same channel; the receiver may claim any amount up to this ceiling.',
)

export type X402BatchSettlementVoucher = typeof X402BatchSettlementVoucherSchema.infer

export const X402BatchSettlementDepositPayloadSchema = type({
  type: type("'deposit'").describe(
    'The payload-type discriminator. Must be `"deposit"` for a channel-funding deposit payload.',
  ),
  channelConfig: X402BatchSettlementChannelConfigSchema,
  voucher: X402BatchSettlementVoucherSchema,
  deposit: type({
    amount: type('string')
      .and(/^[0-9]+$/)
      .describe('The deposit amount in atomic units of `channelConfig.token`.'),
    authorization: type({
      'erc3009Authorization?': type({
        validAfter: type('string').describe(
          'The unix timestamp after which the authorization is valid.',
        ),
        validBefore: type('string').describe(
          'The unix timestamp before which the authorization is valid.',
        ),
        salt: type('string')
          .and(/^0x[0-9a-fA-F]{64}$/)
          .describe('The 32-byte ERC-3009 nonce/salt for replay protection.'),
        signature: type('string')
          .and(/^0x[0-9a-fA-F]+$/)
          .describe('The EIP-712 hex-encoded signature of the ERC-3009 authorization.'),
      }).describe(
        'An ERC-3009 receiveWithAuthorization message authorizing the channel-funding transfer.',
      ),
    }).describe(
      'The asset-transfer authorization for the deposit. Currently only ERC-3009 is supported.',
    ),
  }).describe('The deposit amount and asset-transfer authorization that funds the channel.'),
}).describe(
  'Sent on the first request to fund a channel via an ERC-3009 receiveWithAuthorization deposit.',
)

export type X402BatchSettlementDepositPayload = typeof X402BatchSettlementDepositPayloadSchema.infer

export const X402BatchSettlementVoucherPayloadSchema = type({
  type: type("'voucher'").describe(
    'The payload-type discriminator. Must be `"voucher"` for a voucher-only payment against an already-funded channel.',
  ),
  channelConfig: X402BatchSettlementChannelConfigSchema,
  voucher: X402BatchSettlementVoucherSchema,
}).describe(
  'Sent on subsequent requests against an already-funded channel; carries only the latest cumulative voucher.',
)

export type X402BatchSettlementVoucherPayload = typeof X402BatchSettlementVoucherPayloadSchema.infer

export const X402BatchSettlementClaimSchema = type({
  voucher: type({
    channel: X402BatchSettlementChannelConfigSchema,
    maxClaimableAmount: type('string')
      .and(/^[0-9]+$/)
      .describe(
        'The cumulative maximum claimable amount (uint128 as decimal string) signed by the payer authorizer.',
      ),
  }).describe(
    'The voucher to claim, identified by the channel config it was signed against and its cumulative ceiling. Field shape mirrors the on-chain claim struct.',
  ),
  signature: type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe('The voucher signature from `payerAuthorizer`.'),
  totalClaimed: type('string')
    .and(/^[0-9]+$/)
    .describe('The cumulative amount already claimed from this channel as of this claim.'),
}).describe(
  'A single voucher claim within a batched on-chain claim transaction. Used by `x402BatchSettlementClaimPayload.claims` and by the server-enriched shape of `x402BatchSettlementRefundPayload.claims`.\nNOTE: the nested `voucher` here has a **different shape** from the top-level `x402BatchSettlementVoucher` schema. The top-level voucher is the signed cumulative-ceiling message sent by a client (`{channelId, maxClaimableAmount, signature}`). This nested `voucher` mirrors the on-chain claim struct (`{channel: ChannelConfig, maxClaimableAmount}`) that participates in the EIP-712 hash, with `signature` and `totalClaimed` as siblings rather than nested fields. The field names match the upstream x402 protocol and the on-chain Solidity struct; they cannot be renamed without breaking wire and EIP-712 compatibility.',
)

export type X402BatchSettlementClaim = typeof X402BatchSettlementClaimSchema.infer

export const X402BatchSettlementRefundPayloadSchema = type({
  type: type("'refund'").describe(
    'The payload-type discriminator. Must be `"refund"` for both the client-emitted and server-enriched shape.',
  ),
  channelConfig: X402BatchSettlementChannelConfigSchema,
  voucher: X402BatchSettlementVoucherSchema,
  'amount?': type('string')
    .and(/^[0-9]+$/)
    .describe(
      'The refund amount in atomic units of `channelConfig.token`. Optional in the client-emitted shape (defaults to the full remaining channel balance). Required when the payload is enriched by a mediating server.',
    ),
  'refundNonce?': type('string')
    .and(/^[0-9]+$/)
    .describe(
      'The on-chain refund nonce for replay protection (uint256 as decimal string). Only present on the server-enriched shape.',
    ),
  'claims?': type(X402BatchSettlementClaimSchema)
    .array()
    .describe(
      'Voucher claims to include atomically with the refund. Only present on the server-enriched shape.',
    ),
  'refundAuthorizerSignature?': type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe(
      'Optional EIP-712 signature from the receiver authorizer over the refund. When omitted, the facilitator auto-signs.',
    ),
  'claimAuthorizerSignature?': type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe(
      'Optional EIP-712 signature from the receiver authorizer over the included claims. When omitted, the facilitator auto-signs.',
    ),
}).describe(
  'A cooperative refund request. The client emits the minimal shape (just `channelConfig` and `voucher`, with an optional `amount`). A mediating server enriches the payload with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent. Field presence determines which shape was sent; the facilitator dispatches accordingly.',
)

export type X402BatchSettlementRefundPayload = typeof X402BatchSettlementRefundPayloadSchema.infer

export const X402BatchSettlementClaimPayloadSchema = type({
  type: type("'claim'").describe(
    'The payload-type discriminator. Must be `"claim"` for a server-to-facilitator on-chain claim batch request.',
  ),
  claims: type(X402BatchSettlementClaimSchema)
    .array()
    .describe('The list of voucher claims to batch in a single on-chain `claim` call.'),
  'claimAuthorizerSignature?': type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe(
      'Optional EIP-712 signature from the receiver authorizer over the claim batch. When omitted, the facilitator auto-signs.',
    ),
}).describe(
  'Server-to-facilitator request to batch on-chain claims of accumulated vouchers. `claimAuthorizerSignature` is optional; when absent the facilitator auto-signs with its receiver-authorizer key.',
)

export type X402BatchSettlementClaimPayload = typeof X402BatchSettlementClaimPayloadSchema.infer

export const X402BatchSettlementSettlePayloadSchema = type({
  type: type("'settle'").describe(
    'The payload-type discriminator. Must be `"settle"` for a server-to-facilitator request to move claimed funds to the receiver.',
  ),
  receiver: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed, checksum EVM address of the receiver to settle to.'),
  token: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed, checksum EVM address of the token to settle.'),
}).describe(
  'Server-to-facilitator request to transfer claimed funds for a `(receiver, token)` pair to the receiver wallet.',
)

export type X402BatchSettlementSettlePayload = typeof X402BatchSettlementSettlePayloadSchema.infer

export const X402BatchSettlementEvmPayloadSchema = type(
  type(
    type(
      type(type(X402BatchSettlementDepositPayloadSchema).and({ type: "'deposit'" })).or(
        type(X402BatchSettlementVoucherPayloadSchema).and({ type: "'voucher'" }),
      ),
    ).or(type(X402BatchSettlementRefundPayloadSchema).and({ type: "'refund'" })),
  ).or(type(X402BatchSettlementClaimPayloadSchema).and({ type: "'claim'" })),
)
  .or(type(X402BatchSettlementSettlePayloadSchema).and({ type: "'settle'" }))
  .describe(
    'The x402 protocol batch-settlement scheme payload for EVM networks. The `batch-settlement` scheme uses pre-funded payment channels with off-chain cumulative-ceiling vouchers, allowing servers to batch-claim accumulated value in a single on-chain transaction. The payload is a discriminated union on the `type` field with five variants:\n\n  - `deposit`: client-initiated channel funding via ERC-3009.\n  - `voucher`: client-side cumulative voucher against an already-funded channel.\n  - `refund`: cooperative refund request. The client emits a minimal shape (just channelConfig + voucher, with an optional `amount`); a mediating server enriches it with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent.\n  - `claim`: server-to-facilitator request to batch on-chain voucher claims.\n  - `settle`: server-to-facilitator request to transfer claimed funds to the receiver.\n\nFor more details, see [batch-settlement specs](https://github.com/x402-foundation/x402/tree/main/specs/schemes/batch-settlement).',
  )

export type X402BatchSettlementEvmPayload = typeof X402BatchSettlementEvmPayloadSchema.infer

export const X402V2PaymentPayloadSchema = type({
  x402Version: X402VersionSchema.describe(
    'The x402 protocol version. Must be `2` for this payload shape.',
  ),
  payload: type(
    type(
      type(type(X402ExactEvmPayloadSchema).or(X402ExactEvmPermit2PayloadSchema)).or(
        X402ExactSolanaPayloadSchema,
      ),
    ).or(X402UptoEvmPermit2PayloadSchema),
  )
    .or(X402BatchSettlementEvmPayloadSchema)
    .describe(
      'The payload of the payment depending on the x402Version, scheme, and network. Discriminated by scheme-specific fields: exact-EVM/upto-EVM payloads carry a `signature`; exact-Solana carries a `transaction`; batch-settlement carries a `type` discriminator. See `x402BatchSettlementEvmPayload` for the documented batch-settlement variants.',
    ),
  accepted: X402V2PaymentRequirementsSchema,
  'resource?': X402ResourceInfoSchema,
  'extensions?': type('unknown').describe('Optional protocol extensions.'),
}).describe(
  'The x402 v2 protocol payment payload. Uses CAIP-2 network identifiers. The `accepted` field carries the full payment requirements; `scheme` and `network` are not top-level fields (they are on the nested `accepted` object).',
)

export type X402V2PaymentPayload = typeof X402V2PaymentPayloadSchema.infer

export const X402V1PaymentPayloadSchema = type({
  x402Version: X402VersionSchema.describe(
    'The x402 protocol version. Must be `1` for this payload shape.',
  ),
  scheme: type("'exact'").describe(
    'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
  ),
  network: X402V1NetworkSchema.describe('The network of the blockchain to send payment on.'),
  payload: type(type(X402ExactEvmPayloadSchema).or(X402ExactEvmPermit2PayloadSchema))
    .or(X402ExactSolanaPayloadSchema)
    .describe('The payload of the payment depending on the x402Version, scheme, and network.'),
}).describe(
  'The x402 v1 protocol payment payload. Uses human-readable network names and requires `scheme` and `network` alongside the inner `payload` object.',
)

export type X402V1PaymentPayload = typeof X402V1PaymentPayloadSchema.infer

export const X402PaymentPayloadSchema = type(X402V2PaymentPayloadSchema)
  .or(X402V1PaymentPayloadSchema)
  .describe(
    'The x402 protocol payment payload that the client attaches to x402-paid API requests to the resource server in the PAYMENT-SIGNATURE header.\nFor EVM networks, smart account signatures can be longer than 65 bytes.',
  )

export type X402PaymentPayload = typeof X402PaymentPayloadSchema.infer

export const EvmAccountSchema = type({
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed, checksum EVM address.'),
  'name?': type('string')
    .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
    .describe(
      "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all EVM accounts in the developer's CDP Project.",
    ),
  'policies?': type(
    type('string').and(
      /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
    ),
  )
    .array()
    .describe(
      'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
    ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the account was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the account was last updated.'),
})

export type EvmAccount = typeof EvmAccountSchema.infer

export const EvmEip7702DelegationOperationSchema = type({
  delegationOperationId: type('string.uuid').describe(
    'The unique identifier for the delegation operation.',
  ),
  status: type("'UNSPECIFIED' | 'PENDING' | 'SUBMITTED' | 'COMPLETED' | 'FAILED'").describe(
    'The current status of the delegation operation.\nUNSPECIFIED means the status has not been set. PENDING means the operation has been created but not yet submitted. SUBMITTED means the operation has been submitted to the network. COMPLETED means the operation has completed successfully. FAILED means the operation has failed.',
  ),
  'transactionHash?': type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe(
      'The hash of the delegation transaction, if available. Present once the transaction has been submitted to the network.',
    ),
  network: EvmEip7702DelegationNetworkSchema,
  'delegateAddress?': type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The address the account has delegated to, if any. Only present when the account has an active delegation.',
    ),
}).describe('The status of an EIP-7702 delegation operation.')

export type EvmEip7702DelegationOperation = typeof EvmEip7702DelegationOperationSchema.infer

export const EvmSmartAccountSchema = type({
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed, checksum address of the Smart Account.'),
  owners: type(type('string').and(/^0x[0-9a-fA-F]{40}$/))
    .array()
    .describe(
      'Today, only a single owner can be set for a Smart Account, but this is an array to allow having multiple owners in the future. The address is a 0x-prefixed, checksum address.',
    ),
  'name?': type('string')
    .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
    .describe(
      "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Smart Accounts in the developer's CDP Project.",
    ),
  'policies?': type(
    type('string').and(
      /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
    ),
  )
    .array()
    .describe(
      'The list of policy IDs that apply to the smart account. This will include both the project-level policy and the account-level policy, if one exists.',
    ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the account was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the account was last updated.'),
})

export type EvmSmartAccount = typeof EvmSmartAccountSchema.infer

export const SpendPermissionNetworkSchema = type(
  "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'optimism' | 'arbitrum' | 'avalanche' | 'polygon'",
).describe('The network the spend permission is on.')

export type SpendPermissionNetwork = typeof SpendPermissionNetworkSchema.infer

export const CreateSpendPermissionRequestSchema = type({
  network: SpendPermissionNetworkSchema,
  spender: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe("Entity that can spend account's tokens. Can be either a Smart Account or an EOA."),
  token: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe(
      'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
    ),
  allowance: type('string').describe(
    'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
  ),
  period: type('string').describe(
    'Time duration for resetting used allowance on a recurring basis (seconds).',
  ),
  start: type('string').describe('The start time for this spend permission, in Unix seconds.'),
  end: type('string').describe('The expiration time for this spend permission, in Unix seconds.'),
  'salt?': type('string').describe(
    'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
  ),
  'extraData?': type('string').describe('Arbitrary data to include in the permission.'),
  'paymasterUrl?': UrlSchema.describe('The paymaster URL of the spend permission.'),
}).describe('Request parameters for creating a Spend Permission.')

export type CreateSpendPermissionRequest = typeof CreateSpendPermissionRequestSchema.infer

export const SpendPermissionSchema = type({
  account: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('Smart account this spend permission is valid for.'),
  spender: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe("Entity that can spend account's tokens."),
  token: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('Token address (ERC-7528 native token address or ERC-20 contract).'),
  allowance: type('string').describe(
    'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
  ),
  period: type('string').describe(
    'Time duration for resetting used allowance on a recurring basis (seconds).',
  ),
  start: type('string').describe('The start time for this spend permission, in Unix seconds.'),
  end: type('string').describe('The expiration time for this spend permission, in Unix seconds.'),
  salt: type('string').describe(
    'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
  ),
  extraData: type('string').describe('Arbitrary data to include in the permission.'),
}).describe('The core spend permission.')

export type SpendPermission = typeof SpendPermissionSchema.infer

export const SpendPermissionResponseObjectSchema = type({
  permission: SpendPermissionSchema,
  permissionHash: type('string').describe('Unique hash identifier for this permission.'),
  revoked: type('boolean').describe('Whether this permission has been revoked.'),
  'revokedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp when the permission was revoked (if applicable).'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp when the permission was created.'),
  network: SpendPermissionNetworkSchema,
})

export type SpendPermissionResponseObject = typeof SpendPermissionResponseObjectSchema.infer

export const RevokeSpendPermissionRequestSchema = type({
  network: SpendPermissionNetworkSchema,
  permissionHash: type('string').describe('The hash of the spend permission to revoke.'),
  'paymasterUrl?': UrlSchema.describe('The paymaster URL of the spend permission.'),
}).describe('Request parameters for revoking a Spend Permission.')

export type RevokeSpendPermissionRequest = typeof RevokeSpendPermissionRequestSchema.infer

export const CatalogVaultIdSchema = type('string')
  .and(/^cv_[a-f0-9-]{36}$/)
  .describe(
    'The globally unique ID of the catalog vault, which is a UUID prefixed with the string `cv_`.',
  )

export type CatalogVaultId = typeof CatalogVaultIdSchema.infer

export const VaultStatusSchema = type("'pending' | 'active' | 'failed'").describe(
  'The lifecycle status of the vault. A vault is `pending` from creation until its deployment user operation succeeds onchain, then `active`. If the deployment user operation fails onchain, then the status is `failed`.',
)

export type VaultStatus = typeof VaultStatusSchema.infer

export const ApyMetricsSchema = type({
  'apyBps?': type('number.integer').describe(
    'The trailing 30-day net APY, in basis points, after fees. It includes incentive rewards as well as base yield. For example, `590` equates to 5.9%. Only present once sufficient history has been observed.',
  ),
  'apyUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the APY metrics were last updated, in RFC 3339 format. Only present when `apyBps` is present.',
  ),
}).describe(
  'The trailing 30-day net APY of a lend resource, along with the timestamp of observation.',
)

export type ApyMetrics = typeof ApyMetricsSchema.infer

export const VaultMetricsSchema = type(ApyMetricsSchema)
  .and(
    type({
      'tvl?': NonNegativeDecimalSchema.describe(
        'The total value locked in the vault, equivalent to the amount of funds deposited. It is expressed as a decimal string in standard unit denomination of the underlying asset. For example, `1000` equates to 1000 USDC. Only present once a TVL snapshot has been observed for the vault.',
      ),
      'tvlUpdatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time the TVL metrics were last updated, in RFC 3339 format. Only present when `tvl` is present.',
      ),
    }),
  )
  .describe('The current performance metrics of a vault.')

export type VaultMetrics = typeof VaultMetricsSchema.infer

export const VaultSchema = type({
  vaultId: VaultIdSchema,
  address: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe(
      'The 0x-prefixed onchain address of the vault. The address is deterministic and known at creation; the vault deploys at this address once the deployment user operation is included onchain.',
    ),
  catalogVaultId: CatalogVaultIdSchema,
  performanceFeeBps: type('number.integer >= 0 & number.integer <= 5000').describe(
    'Your performance fee, in basis points. CDP charges an additional fee equal to currently 10% (1000 bps) of your fee. The fee applies to base yield only and does not apply to incentive rewards. `metrics.apyBps` includes those rewards.',
  ),
  feeRecipientAddress: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe("The 0x-prefixed address that receives the vault's performance fees."),
  network: LendNetworkSchema,
  status: VaultStatusSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the vault was created, in RFC 3339 format.'),
  underlyingAsset: AssetSchema.describe("The symbol of the vault's underlying asset."),
  'metrics?': VaultMetricsSchema.describe(
    "The vault's current metrics. Only present once at least one metrics snapshot has been observed for the vault.",
  ),
}).describe('A vault created on top of a catalog vault.')

export type Vault = typeof VaultSchema.infer

export const VaultRedeemFeesRequestSchema = type({
  vaultId: VaultIdSchema,
  'maxSlippageBps?': type('number.integer >= 0 & number.integer <= 9999').describe(
    'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
  ),
}).describe(
  'Fields shared by vault fee redemption requests. Composed into `EoaVaultRedeemFeesRequest` and `SmartAccountVaultRedeemFeesRequest`, which add their account-specific fields on top.',
)

export type VaultRedeemFeesRequest = typeof VaultRedeemFeesRequestSchema.infer

export const EoaVaultRedeemFeesRequestSchema = type(VaultRedeemFeesRequestSchema).and(
  type({}).describe(
    "A request to redeem the fee shares held by the vault's fee recipient EVM account for the vault's underlying asset (e.g. USDC). The account signs an EIP-2612 permit over its vault shares, and the share approval and redemption are executed in a single transaction.",
  ),
)

export type EoaVaultRedeemFeesRequest = typeof EoaVaultRedeemFeesRequestSchema.infer

export const EoaVaultRedeemFeesResponseSchema = type({
  transactionHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe('The hash of the broadcast fee redemption transaction, as a 0x-prefixed hex string.'),
}).describe('The result of a vault fee redemption from an EVM account after broadcast.')

export type EoaVaultRedeemFeesResponse = typeof EoaVaultRedeemFeesResponseSchema.infer

export const SmartAccountVaultRedeemFeesRequestSchema = type(VaultRedeemFeesRequestSchema).and(
  type({
    'useCdpPaymaster?': type('boolean').describe(
      'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to redeem fees without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
    ),
    'paymasterUrl?': UrlSchema.describe(
      "Optional custom Paymaster URL to use for gas sponsorship. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
    ),
    'paymasterContext?': PaymasterContextSchema,
  }).describe(
    "A request to redeem the fee shares held by the vault's fee recipient EVM Smart Account for the vault's underlying asset (e.g. USDC). The share approval and redemption are batched into a single user operation.",
  ),
)

export type SmartAccountVaultRedeemFeesRequest =
  typeof SmartAccountVaultRedeemFeesRequestSchema.infer

export const SmartAccountVaultRedeemFeesResponseSchema = type({
  userOpHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe(
      "The hash of the user operation executing the fee redemption, as a 0x-prefixed hex string. Poll `getUserOperation` for the operation's status.",
    ),
}).describe('The result of a vault fee redemption from an EVM Smart Account after broadcast.')

export type SmartAccountVaultRedeemFeesResponse =
  typeof SmartAccountVaultRedeemFeesResponseSchema.infer

export const DepositToVaultBaseRequestSchema = type({
  'vaultId?': VaultIdSchema,
  'amount?': VaultDepositAmountSchema,
  'receiver?': VaultDepositReceiverSchema,
}).describe(
  'Fields shared by the API-key requests that deposit into a vault from an EVM account or an EVM Smart Account. Composed into `DepositToVaultWithEvmAccountRequest` and `DepositToVaultWithEvmSmartAccountRequest`.',
)

export type DepositToVaultBaseRequest = typeof DepositToVaultBaseRequestSchema.infer

export const DepositToVaultWithEvmAccountRequestSchema = type(DepositToVaultBaseRequestSchema).and(
  type({ 'maxSlippageBps?': VaultDepositMaxSlippageBpsSchema }).describe(
    "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM account. The account signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
  ),
)

export type DepositToVaultWithEvmAccountRequest =
  typeof DepositToVaultWithEvmAccountRequestSchema.infer

export const DepositToVaultWithEvmSmartAccountRequestSchema = type(
  DepositToVaultBaseRequestSchema,
).and(
  type({
    'useCdpPaymaster?': VaultDepositUseCdpPaymasterSchema,
    'paymasterUrl?': VaultDepositPaymasterUrlSchema,
    'paymasterContext?': PaymasterContextSchema,
  }).describe(
    "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM Smart Account. The token approval and deposit are batched into a single user operation.",
  ),
)

export type DepositToVaultWithEvmSmartAccountRequest =
  typeof DepositToVaultWithEvmSmartAccountRequestSchema.infer

export const WithdrawFromVaultBaseRequestSchema = type({
  vaultId: VaultIdSchema,
  'amount?': VaultWithdrawAmountSchema,
  'withdrawAll?': VaultWithdrawAllSchema,
  'receiver?': VaultWithdrawReceiverSchema,
  'maxSlippageBps?': VaultWithdrawMaxSlippageBpsSchema,
}).describe(
  'Fields shared by the API-key requests that withdraw from a vault with an EVM account or an EVM Smart Account. Composed into `WithdrawFromVaultWithEvmAccountRequest` and `WithdrawFromVaultWithEvmSmartAccountRequest`.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
)

export type WithdrawFromVaultBaseRequest = typeof WithdrawFromVaultBaseRequestSchema.infer

export const WithdrawFromVaultWithEvmAccountRequestSchema = type(
  WithdrawFromVaultBaseRequestSchema,
).and(
  type({}).describe(
    "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM account. The account signs an EIP-2612 permit over its vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.",
  ),
)

export type WithdrawFromVaultWithEvmAccountRequest =
  typeof WithdrawFromVaultWithEvmAccountRequestSchema.infer

export const WithdrawFromVaultWithEvmSmartAccountRequestSchema = type(
  WithdrawFromVaultBaseRequestSchema,
).and(
  type({
    'useCdpPaymaster?': VaultWithdrawUseCdpPaymasterSchema,
    'paymasterUrl?': VaultWithdrawPaymasterUrlSchema,
    'paymasterContext?': PaymasterContextSchema,
  }).describe(
    "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
  ),
)

export type WithdrawFromVaultWithEvmSmartAccountRequest =
  typeof WithdrawFromVaultWithEvmSmartAccountRequestSchema.infer

export const EvmSwapsNetworkSchema = type(
  "'base' | 'ethereum' | 'arbitrum' | 'optimism' | 'polygon'",
).describe('The network on which to perform the swap.')

export type EvmSwapsNetwork = typeof EvmSwapsNetworkSchema.infer

export const ToTokenSchema = type('string')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe('The 0x-prefixed contract address of the token to receive.')

export type ToToken = typeof ToTokenSchema.infer

export const FromTokenSchema = type('string')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe('The 0x-prefixed contract address of the token to send.')

export type FromToken = typeof FromTokenSchema.infer

export const FromAmountSchema = type('string')
  .and(/^\d+$/)
  .describe(
    'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
  )

export type FromAmount = typeof FromAmountSchema.infer

export const TakerSchema = type('string')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe(
    'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
  )

export type Taker = typeof TakerSchema.infer

export const SignerAddressSchema = type('string')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe(
    'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
  )

export type SignerAddress = typeof SignerAddressSchema.infer

export const GasPriceSchema = type('string')
  .and(/^\d+$/)
  .describe(
    'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
  )

export type GasPrice = typeof GasPriceSchema.infer

export const SlippageBpsSchema = type('number.integer >= 0 & number.integer <= 10000').describe(
  'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
)

export type SlippageBps = typeof SlippageBpsSchema.infer

export const TokenFeeSchema = type({
  amount: type('string')
    .and(/^\d+$/)
    .describe(
      'The estimated amount of the fee in atomic units of the `token`. For example, `1000000000000000` if the fee is in ETH equates to 0.001 ETH, `10000` if the fee is in USDC equates to 0.01 USDC, etc.',
    ),
  token: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe(
      'The contract address of the token that the fee is paid in. The address `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` is used for the native token of the network (e.g. ETH).',
    ),
})

export type TokenFee = typeof TokenFeeSchema.infer

export const CommonSwapResponseIssuesAllowanceSchema = type({
  currentAllowance: type('string')
    .and(/^\d+$/)
    .describe('The current allowance of the `fromToken` by the `taker`.'),
  spender: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('The 0x-prefixed address of to set the allowance on.'),
})

export type CommonSwapResponseIssuesAllowance = typeof CommonSwapResponseIssuesAllowanceSchema.infer

export const CommonSwapResponseIssuesBalanceSchema = type({
  token: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('The 0x-prefixed contract address of the token.'),
  currentBalance: type('string')
    .and(/^\d+$/)
    .describe('The current balance of the `fromToken` by the `taker`.'),
  requiredBalance: type('string')
    .and(/^\d+$/)
    .describe('The amount of the token that the `taker` must hold.'),
})

export type CommonSwapResponseIssuesBalance = typeof CommonSwapResponseIssuesBalanceSchema.infer

export const CommonSwapResponseSchema = type({
  blockNumber: type('string')
    .and(/^[1-9]\d*$/)
    .describe('The block number at which the liquidity conditions were examined.'),
  toAmount: type('string')
    .and(/^(0|[1-9]\d*)$/)
    .describe(
      'The amount of the `toToken` that will be received in atomic units of the `toToken`. For example, `1000000000000000000` when receiving ETH equates to 1 ETH, `1000000` when receiving USDC equates to 1 USDC, etc.',
    ),
  toToken: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('The 0x-prefixed contract address of the token that will be received.'),
  fees: type({
    gasFee: type(TokenFeeSchema).or('null').describe('The estimated gas fee for the swap.'),
    protocolFee: type(TokenFeeSchema)
      .or('null')
      .describe('The estimated protocol fee for the swap.'),
  }).describe('The estimated fees for the swap.'),
  issues: type({
    allowance: type(CommonSwapResponseIssuesAllowanceSchema)
      .or('null')
      .describe(
        'Details of the allowances that the taker must set in order to execute the swap successfully. Null if no allowance is required.',
      ),
    balance: type(CommonSwapResponseIssuesBalanceSchema)
      .or('null')
      .describe(
        'Details of the balance of the `fromToken` that the `taker` must hold. Null if the `taker` has a sufficient balance.',
      ),
    simulationIncomplete: type('boolean').describe(
      'This is set to true when the transaction cannot be validated. This can happen when the taker has an insufficient balance of the `fromToken`. Note that this does not necessarily mean that the trade will revert.',
    ),
  }).describe(
    'An object containing potential issues discovered during validation that could prevent the swap from being executed successfully.',
  ),
  liquidityAvailable: type('boolean').describe(
    'Whether sufficient liquidity is available to settle the swap. All other fields in the response will be empty if this is false.',
  ),
  minToAmount: type('string')
    .and(/^(0|[1-9]\d*)$/)
    .describe(
      'The minimum amount of the `toToken` that must be received for the swap to succeed, in atomic units of the `toToken`.  For example, `1000000000000000000` when receiving ETH equates to 1 ETH, `1000000` when receiving USDC equates to 1 USDC, etc. This value is influenced by the `slippageBps` parameter.',
    ),
  fromAmount: type('string')
    .and(/^(0|[1-9]\d*)$/)
    .describe(
      'The amount of the `fromToken` that will be sent in this swap, in atomic units of the `fromToken`. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
    ),
  fromToken: type('string')
    .and(/^0x[a-fA-F0-9]{40}$/)
    .describe('The 0x-prefixed contract address of the token that will be sent.'),
})

export type CommonSwapResponse = typeof CommonSwapResponseSchema.infer

export const GetSwapPriceResponseSchema = type(CommonSwapResponseSchema).and(
  type({
    gas: type(type('string').and(/^\d+$/))
      .or('null')
      .describe(
        'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
      ),
    gasPrice: type('string')
      .and(/^\d+$/)
      .describe(
        'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
      ),
  }),
)

export type GetSwapPriceResponse = typeof GetSwapPriceResponseSchema.infer

export const SwapUnavailableResponseSchema = type({
  liquidityAvailable: type('boolean').describe(
    'Whether sufficient liquidity is available to settle the swap. All other fields in the response will be empty if this is false.',
  ),
  '+': 'reject',
})

export type SwapUnavailableResponse = typeof SwapUnavailableResponseSchema.infer

export const GetSwapPriceResponseWrapperSchema = type(GetSwapPriceResponseSchema)
  .or(SwapUnavailableResponseSchema)
  .describe('A wrapper for the response of a swap price operation.')

export type GetSwapPriceResponseWrapper = typeof GetSwapPriceResponseWrapperSchema.infer

export const SwapPermit2ApprovalSchema = type({
  hash: type('string')
    .and(/^0x[a-fA-F0-9]{64}$/)
    .describe(
      'The hash for the approval according to [EIP-712](https://eips.ethereum.org/EIPS/eip-712). Computing the hash of the `eip712` field should match the value of this field.',
    ),
  eip712: EIP712MessageSchema,
})

export type SwapPermit2Approval = typeof SwapPermit2ApprovalSchema.infer

export const CreateSwapQuoteResponseSchema = type(
  type({
    permit2: type(SwapPermit2ApprovalSchema)
      .or('null')
      .describe(
        'The approval object which contains the necessary fields to submit an approval for this transaction. Null if the `fromToken` is the native token or the transaction is a native token wrap / unwrap.',
      ),
    transaction: type({
      to: type('string')
        .and(/^0x[a-fA-F0-9]{40}$/)
        .describe('The 0x-prefixed address of the contract to call.'),
      data: type('string').describe('The hex-encoded call data to send to the contract.'),
      gas: type('string')
        .and(/^\d+$/)
        .describe(
          'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
        ),
      gasPrice: type('string')
        .and(/^\d+$/)
        .describe(
          'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
        ),
      value: type('string').and(/^\d+$/).describe('The value of the transaction in Wei.'),
    }).describe('The details of the transaction to be signed and submitted to execute the swap.'),
  }),
).and(CommonSwapResponseSchema)

export type CreateSwapQuoteResponse = typeof CreateSwapQuoteResponseSchema.infer

export const CreateSwapQuoteResponseWrapperSchema = type(CreateSwapQuoteResponseSchema)
  .or(SwapUnavailableResponseSchema)
  .describe('A wrapper for the response of a swap quote operation.')

export type CreateSwapQuoteResponseWrapper = typeof CreateSwapQuoteResponseWrapperSchema.infer

export const ListEvmTokenBalancesNetworkSchema = type(
  "'base' | 'base-sepolia' | 'ethereum' | 'arbitrum' | 'polygon' | 'optimism'",
).describe('The name of the supported EVM networks in human-readable format.')

export type ListEvmTokenBalancesNetwork = typeof ListEvmTokenBalancesNetworkSchema.infer

export const TokenAmountSchema = type({
  amount: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'The amount is denominated in the smallest indivisible unit of the token. For ETH, the smallest indivisible unit is Wei (10^-18 ETH). For ERC-20s, the smallest unit is the unit returned from `function totalSupply() public view returns (uint256)`.',
    ),
  decimals: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- In the case of the native gas token, `decimals` is defined via convention. As an example, for ETH of Ethereum mainnet, the standard denomination is 10^-18 the smallest denomination (Wei). As such, for ETH on Ethereum mainnet, `decimals` is 18. - In the case of ERC-20 tokens, `decimals` is defined via configuration. `decimals` will be the number returned by `function decimals() public view returns (uint8)` on the underlying token contract.\nNot all tokens have a `decimals` field, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#decimals). This field will be left empty if the underlying token contract doesn't implement `decimals`.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.",
    ),
}).describe('Amount of a given token.')

export type TokenAmount = typeof TokenAmountSchema.infer

export const TokenSchema = type({
  network: ListEvmTokenBalancesNetworkSchema,
  'symbol?': type('string').describe(
    'The symbol of this token (ex: SOL, ETH, USDC).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor native gas tokens, this symbol is defined via convention. As an example, for ETH on Ethereum mainnet, the symbol is "ETH". For ERC-20 tokens, this symbol is defined via configuration. `symbol` will be the string returned by `function symbol() public view returns (string)` on the underlying token contract.\nNot all tokens have a symbol, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#symbol). This field will only be populated when the token\'s underlying ERC-20 contract has a `symbol()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
  ),
  'name?': type('string').describe(
    'The name of this token (ex: "Solana", "Ether", "USD Coin").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor native gas tokens, this name is defined via convention. As an example, for ETH on Ethereum mainnet, the name is "Ether". For ERC-20 tokens, this name is defined via configuration. `name` will be the string returned by `function name() public view returns (string)` on the underlying token contract.\nNot all tokens have a name, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#name). This field will only be populated when the token\'s underlying ERC-20 contract has a `name()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
  ),
  contractAddress: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The contract address of the token.\nFor Ether, the contract address is `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` per [EIP-7528](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-7528.md). For ERC-20 tokens, this is the contract address where the token is deployed.',
    ),
}).describe(
  'General information about a token. Includes the type, the network, and other identifying information.',
)

export type Token = typeof TokenSchema.infer

export const TokenBalanceSchema = type({ amount: TokenAmountSchema, token: TokenSchema })

export type TokenBalance = typeof TokenBalanceSchema.infer

export const PolicyGroupTypeSchema = type("'project' | 'entity'").describe(
  "Whether policy operations use the entity ID or the project ID from the caller's credential.",
)

export type PolicyGroupType = typeof PolicyGroupTypeSchema.infer

export const EthValueCriterionSchema = type({
  type: type("'ethValue'").describe('The type of criterion to use. This should be `ethValue`.'),
  ethValue: type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 78 || ctx.mustBe('at most 78 characters'))
    .describe(
      "The amount of ETH, in wei, that the transaction's `value` field should be compared to.",
    ),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    "The operator to use for the comparison. The transaction's `value` field will be on the left-hand side of the operator, and the `ethValue` field will be on the right-hand side.",
  ),
}).describe('A schema for specifying a criterion for the `value` field of an EVM transaction.')

export type EthValueCriterion = typeof EthValueCriterionSchema.infer

export const EvmAddressCriterionSchema = type({
  type: type("'evmAddress'").describe('The type of criterion to use. This should be `evmAddress`.'),
  addresses: type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe(
        "The 0x-prefixed EVM address that the transaction's `to` field should be compared to.",
      ),
  )
    .array()
    .describe(
      "A list of 0x-prefixed EVM addresses that the transaction's `to` field should be compared to. There is a limit of 300 addresses per criterion.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. The transaction's `to` field will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
  ),
}).describe('A schema for specifying a criterion for the `to` field of an EVM transaction.')

export type EvmAddressCriterion = typeof EvmAddressCriterionSchema.infer

export const KnownAbiTypeSchema = type("'erc20' | 'erc721' | 'erc1155'").describe(
  'A reference to an established EIP standard. When referencing a `KnownAbiType` within a policy rule configuring an `EvmDataCriterion`, criteria will only decode function data officially documented in the standard. For more information on supported token standards, see the links below.\n  - [erc20 - Token Standard](https://eips.ethereum.org/EIPS/eip-20).\n  - [erc721 - Non-Fungible Token Standard](https://eips.ethereum.org/EIPS/eip-721).\n  - [erc1155 - Multi Token Standard](https://eips.ethereum.org/EIPS/eip-1155).',
)

export type KnownAbiType = typeof KnownAbiTypeSchema.infer

export const AbiParameterSchema = scope({
  AbiParameterSchema: [
    {
      'name?': ['string', '@', 'The name of the parameter.'],
      type: ['string', '@', 'The canonical type of the parameter.'],
      'internalType?': ['string', '@', 'The internal Solidity type used by the compiler.'],
      'components?': ['AbiParameterSchema[]', '@', 'Used for tuple types.'],
    },
    '@',
    'Parameter definition for ABI functions, errors, and constructors.',
  ],
}).export().AbiParameterSchema

export type AbiParameter = typeof AbiParameterSchema.infer

export const AbiStateMutabilitySchema = type("'pure' | 'view' | 'nonpayable' | 'payable'").describe(
  'State mutability of a function in Solidity.',
)

export type AbiStateMutability = typeof AbiStateMutabilitySchema.infer

export const AbiFunctionSchema = type({
  type: type("'function'").describe('The type of the ABI item, must be `function`.'),
  name: type('string').describe('The name of the ABI function.'),
  inputs: type(AbiParameterSchema)
    .array()
    .describe('The list of ABI parameters used for this function.'),
  outputs: type(AbiParameterSchema).array().describe('The values returned by this function.'),
  'constant?': type('boolean').describe(
    'Deprecated. Use pure or view from stateMutability instead.',
  ),
  'payable?': type('boolean').describe(
    'Deprecated. Use payable or nonpayable from `stateMutability` instead.',
  ),
  stateMutability: AbiStateMutabilitySchema,
  'gas?': type('number.integer').describe('Deprecated. Vyper used to provide gas estimates.'),
}).describe('ABI function type for contract functions.')

export type AbiFunction = typeof AbiFunctionSchema.infer

export const AbiInputSchema = type({
  type: type("'constructor' | 'error' | 'event' | 'fallback' | 'receive'").describe(
    'The type of the ABI item.',
  ),
  'additionalProperties?': type('unknown').describe(
    'For additional information on the ABI JSON specification, see [the Solidity documentation](https://docs.soliditylang.org/en/latest/abi-spec.html#json).',
  ),
}).describe('Generic ABI item type encapsulating all other types besides `function`.')

export type AbiInput = typeof AbiInputSchema.infer

export const AbiSchema = type(type(AbiFunctionSchema).or(AbiInputSchema))
  .array()
  .describe("Contract ABI Specification following Solidity's external JSON interface format.")

export type Abi = typeof AbiSchema.infer

export const EvmDataParameterConditionSchema = type({
  name: type('string').describe(
    "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
  ),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
  ),
  value: type('string').describe(
    'A single value to compare the value resolved at `name` to. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
  ),
})

export type EvmDataParameterCondition = typeof EvmDataParameterConditionSchema.infer

export const EvmDataParameterConditionListSchema = type({
  name: type('string').describe(
    "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
  ),
  operator: type("'in' | 'not in'").describe(
    'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `values` field will be on the right-hand side.',
  ),
  values: type(
    type('string').describe(
      'A single potential value to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
    ),
  )
    .array()
    .describe(
      'Values to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
    ),
})

export type EvmDataParameterConditionList = typeof EvmDataParameterConditionListSchema.infer

export const EvmDataConditionSchema = type({
  function: type('string').describe('The name of a smart contract function being called.'),
  'params?': type(
    type(EvmDataParameterConditionSchema)
      .or(EvmDataParameterConditionListSchema)
      .describe(
        "A list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
      ),
  )
    .array()
    .describe(
      "An optional list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
    ),
}).describe(
  "A single condition to apply against the function and encoded arguments in the transaction's `data` field. Each `parameter` configuration must be successfully evaluated against the corresponding function argument in order for a policy to be accepted.",
)

export type EvmDataCondition = typeof EvmDataConditionSchema.infer

export const EvmDataCriterionSchema = type({
  type: type("'evmData'").describe('The type of criterion to use. This should be `evmData`.'),
  abi: type(KnownAbiTypeSchema)
    .or(AbiSchema)
    .describe(
      'The ABI of the smart contract being called. This can be a partial structure with only specific functions.',
    ),
  conditions: type(EvmDataConditionSchema)
    .array()
    .describe(
      "A list of conditions to apply against the function and encoded arguments in the transaction's `data` field. Each condition must be met in order for this policy to be accepted or rejected.",
    ),
}).describe('A schema for specifying a criterion for the `data` field of an EVM transaction.')

export type EvmDataCriterion = typeof EvmDataCriterionSchema.infer

export const NetUSDChangeCriterionSchema = type({
  type: type("'netUSDChange'").describe(
    'The type of criterion to use. This should be `netUSDChange`.',
  ),
  changeCents: type('number.integer').describe(
    "The amount of USD, in cents, that the total value of a transaction's asset transfer should be compared to.",
  ),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    "The operator to use for the comparison. The total value of a transaction's asset transfer will be on the left-hand side of the operator, and the `changeCents` field will be on the right-hand side.",
  ),
}).describe(
  'A schema for specifying a criterion for the USD denominated asset transfer or exposure for a transaction. This includes native transfers, as well as token transfers.',
)

export type NetUSDChangeCriterion = typeof NetUSDChangeCriterionSchema.infer

export const SignEvmTransactionCriteriaSchema = type(
  type(
    type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the SignEvmTransaction operation.')

export type SignEvmTransactionCriteria = typeof SignEvmTransactionCriteriaSchema.infer

export const SignEvmTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEvmTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEvmTransactionCriteriaSchema,
})

export type SignEvmTransactionRule = typeof SignEvmTransactionRuleSchema.infer

export const EvmNetworkCriterionSchema = type({
  type: type("'evmNetwork'").describe('The type of criterion to use. This should be `evmNetwork`.'),
  networks: type(
    type(
      "'base-sepolia' | 'base' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'zora' | 'bnb' | 'world' | 'world-sepolia'",
    ).describe('The network the transaction is for.'),
  )
    .array()
    .describe(
      "A list of EVM network identifiers that the transaction's intended `network` should be compared to.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. The transaction's intended `network` will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
  ),
}).describe('A schema for specifying a criterion for the intended `network` of an EVM transaction.')

export type EvmNetworkCriterion = typeof EvmNetworkCriterionSchema.infer

export const SendEvmTransactionCriteriaSchema = type(
  type(
    type(
      type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(
        EvmNetworkCriterionSchema,
      ),
    ).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the SignEvmTransaction operation.')

export type SendEvmTransactionCriteria = typeof SendEvmTransactionCriteriaSchema.infer

export const SendEvmTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendEvmTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendEvmTransactionCriteriaSchema,
})

export type SendEvmTransactionRule = typeof SendEvmTransactionRuleSchema.infer

export const EvmMessageCriterionSchema = type({
  type: type("'evmMessage'").describe('The type of criterion to use. This should be `evmMessage`.'),
  match: type('string').describe(
    'A regular expression the message is matched against. Accepts valid regular expression syntax described by [RE2](https://github.com/google/re2/wiki/Syntax).',
  ),
}).describe('A schema for specifying a criterion for the message being signed.')

export type EvmMessageCriterion = typeof EvmMessageCriterionSchema.infer

export const SignEvmMessageCriteriaSchema = type(EvmMessageCriterionSchema)
  .array()
  .describe('A schema for specifying the rejection criteria for the SignEvmMessage operation.')

export type SignEvmMessageCriteria = typeof SignEvmMessageCriteriaSchema.infer

export const SignEvmMessageRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEvmMessage'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEvmMessageCriteriaSchema,
})

export type SignEvmMessageRule = typeof SignEvmMessageRuleSchema.infer

export const EvmTypedAddressConditionSchema = type({
  addresses: type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe(
        "The 0x-prefixed EVM address that the value located at the message's path should be compared to.",
      ),
  )
    .array()
    .describe(
      "A list of 0x-prefixed EVM addresses that the value located at the message's path should be compared to. There is a limit of 300 addresses per criterion.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
  ),
  path: type('string').describe(
    'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
  ),
}).describe(
  "A schema for specifying criterion for an address field of an EVM typed message. The address can be deeply nested within the typed data's message.",
)

export type EvmTypedAddressCondition = typeof EvmTypedAddressConditionSchema.infer

export const EvmTypedNumericalConditionSchema = type({
  value: type('string')
    .and(/^[0-9]+$/)
    .describe("The amount that the value located at the message's path should be compared to."),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.",
  ),
  path: type('string').describe(
    'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
  ),
}).describe(
  "A schema for specifying criterion for a numerical field of an EVM typed message. The value can be deeply nested within the typed data's message.",
)

export type EvmTypedNumericalCondition = typeof EvmTypedNumericalConditionSchema.infer

export const EvmTypedStringConditionSchema = type({
  match: type('string').describe('A regular expression the field is matched against.'),
  path: type('string').describe(
    'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
  ),
}).describe(
  "A schema for specifying criterion for a string field of an EVM typed message. The value can be deeply nested within the typed data's message.",
)

export type EvmTypedStringCondition = typeof EvmTypedStringConditionSchema.infer

export const SignEvmTypedDataFieldCriterionSchema = type({
  type: type("'evmTypedDataField'").describe(
    'The type of criterion to use. This should be `evmTypedDataField`.',
  ),
  types: type({
    types: type({
      '[string]': type(
        type({
          'name?': type('string').describe('The name of a key within an EIP-712 data structure.'),
          'type?': type('string').describe(
            'The Solidity type of a value within an EIP-712 data structure.',
          ),
        }),
      )
        .array()
        .describe('Object containing names and types for fields within structured data.'),
    }).describe('EIP-712 compliant map of model names to model definitions.'),
    primaryType: type('string').describe(
      'The name of the root EIP-712 type. This value must be included in the `types` object.',
    ),
  }).describe(
    'An object containing EIP-712 type definitions, as well as a primary type for the root message object.',
  ),
  conditions: type(
    type(type(EvmTypedAddressConditionSchema).or(EvmTypedNumericalConditionSchema)).or(
      EvmTypedStringConditionSchema,
    ),
  )
    .array()
    .describe(
      'A list of conditions to check against the data being signed. Each condition must be met for the rule to take effect.',
    ),
})

export type SignEvmTypedDataFieldCriterion = typeof SignEvmTypedDataFieldCriterionSchema.infer

export const SignEvmTypedDataVerifyingContractCriterionSchema = type({
  type: type("'evmTypedDataVerifyingContract'").describe(
    'The type of criterion to use. This should be `evmTypedDataVerifyingContract`.',
  ),
  addresses: type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe(
        "The 0x-prefixed EVM address that the domain's verifying contract should be compared to.",
      ),
  )
    .array()
    .describe(
      "A list of 0x-prefixed EVM addresses that the domain's verifying contract should be compared to. There is a limit of 300 addresses per criterion.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. The domain's verifying contract will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
  ),
}).describe("A schema for specifying criterion for a domain's verifying contract.")

export type SignEvmTypedDataVerifyingContractCriterion =
  typeof SignEvmTypedDataVerifyingContractCriterionSchema.infer

export const SignEvmTypedDataCriteriaSchema = type(
  type(SignEvmTypedDataFieldCriterionSchema).or(SignEvmTypedDataVerifyingContractCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the SignEvmTypedData operation.')

export type SignEvmTypedDataCriteria = typeof SignEvmTypedDataCriteriaSchema.infer

export const SignEvmTypedDataRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEvmTypedData'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEvmTypedDataCriteriaSchema,
})

export type SignEvmTypedDataRule = typeof SignEvmTypedDataRuleSchema.infer

export const SolAddressCriterionSchema = type({
  type: type("'solAddress'").describe('The type of criterion to use. This should be `solAddress`.'),
  addresses: type(
    type('string')
      .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .describe(
        "The Solana address that is compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      ),
  )
    .array()
    .describe(
      "The Solana addresses that are compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. Each of the native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
  ),
}).describe(
  "The criterion for the recipient addresses of a Solana transaction's native transfer instruction.",
)

export type SolAddressCriterion = typeof SolAddressCriterionSchema.infer

export const SolValueCriterionSchema = type({
  type: type("'solValue'").describe('The type of criterion to use. This should be `solValue`.'),
  solValue: type('string').describe(
    "The amount of SOL in lamports that the transaction instruction's `value` field should be compared to.",
  ),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `solValue` field will be on the right-hand side.",
  ),
}).describe(
  'The criterion for the SOL value in lamports of a native transfer instruction in a Solana transaction.',
)

export type SolValueCriterion = typeof SolValueCriterionSchema.infer

export const SplAddressCriterionSchema = type({
  type: type("'splAddress'").describe('The type of criterion to use. This should be `splAddress`.'),
  addresses: type(
    type('string')
      .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .describe(
        "The Solana address that is compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      ),
  )
    .array()
    .describe(
      "The Solana addresses that are compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. Each of the SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
  ),
}).describe(
  "The criterion for the recipient addresses of a Solana transaction's SPL token transfer instructions.",
)

export type SplAddressCriterion = typeof SplAddressCriterionSchema.infer

export const SplValueCriterionSchema = type({
  type: type("'splValue'").describe('The type of criterion to use. This should be `splValue`.'),
  splValue: type('string').describe(
    "The amount of the SPL token that the transaction instruction's `value` field should be compared to.",
  ),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `splValue` field will be on the right-hand side.",
  ),
}).describe(
  'The criterion for the SPL token value of a SPL token transfer instruction in a Solana transaction.',
)

export type SplValueCriterion = typeof SplValueCriterionSchema.infer

export const MintAddressCriterionSchema = type({
  type: type("'mintAddress'").describe(
    'The type of criterion to use. This should be `mintAddress`.',
  ),
  addresses: type(
    type('string')
      .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .describe(
        "The Solana address that is compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
      ),
  )
    .array()
    .describe(
      "The Solana addresses that are compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. Each of the token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
  ),
}).describe(
  "The criterion for the token mint addresses of a Solana transaction's SPL token transfer instructions.",
)

export type MintAddressCriterion = typeof MintAddressCriterionSchema.infer

export const KnownIdlTypeSchema = type(
  "'SystemProgram' | 'TokenProgram' | 'AssociatedTokenProgram'",
).describe(
  'A reference to an established Solana program. When referencing a `KnownIdlType` within a policy rule configuring an `SolDataCriterion`, criteria will decode instruction data as documented in the programs. For more information on supported programs, see the links below.\n  - [SystemProgram](https://docs.rs/solana-program/latest/solana_program/system_instruction/enum.SystemInstruction.html).\n  - [TokenProgram](https://docs.rs/spl-token/latest/spl_token/instruction/enum.TokenInstruction.html).\n  - [AssociatedTokenProgram](https://docs.rs/spl-associated-token-account/latest/spl_associated_token_account/instruction/index.html).',
)

export type KnownIdlType = typeof KnownIdlTypeSchema.infer

export const IdlSchema = type({
  address: type('string').describe('The program address.'),
  instructions: type(
    type({
      name: type('string').describe('The instruction name.'),
      discriminator: type(type('number.integer >= 0 & number.integer <= 255').array())
        .and(type('unknown[] == 8'))
        .describe('Array of 8 numbers representing the instruction discriminator.'),
      args: type(
        type({
          name: type('string').describe('The argument name.'),
          type: type('string').describe('The argument type.'),
        }),
      )
        .array()
        .describe('List of instruction arguments.'),
      'accounts?': type(
        type({
          name: type('string').describe('The account name.'),
          'writable?': type('boolean').describe('Whether the account is writable.'),
          'signer?': type('boolean').describe('Whether the account must be a signer.'),
        }),
      )
        .array()
        .describe('Optional list of accounts required by the instruction.'),
    }),
  )
    .array()
    .describe('List of program instructions.'),
  'metadata?': type({
    'name?': type('string').describe('The program name.'),
    'version?': type('string').describe('The program version.'),
    'spec?': type('string').describe('The IDL specification version.'),
  }).describe('Optional metadata about the IDL.'),
  'types?': type(type({}))
    .array()
    .describe('Optional type definitions for custom data structures used in the program.'),
}).describe("IDL Specification following Anchor's IDL format v0.30+.")

export type Idl = typeof IdlSchema.infer

export const SolDataParameterConditionSchema = type({
  name: type('string').describe('The parameter name.'),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
  ),
  value: type('string').describe('The value to compare against.'),
}).describe("A single parameter condition to apply against a specific instruction's parameters.")

export type SolDataParameterCondition = typeof SolDataParameterConditionSchema.infer

export const SolDataParameterConditionListSchema = type({
  name: type('string').describe('The parameter name.'),
  operator: type("'in' | 'not in'").describe(
    'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
  ),
  values: type(
    type('string').describe(
      'A single potential value to compare against the resolved `name` value.',
    ),
  )
    .array()
    .describe('The values to compare against.'),
}).describe("A single parameter condition to apply against a specific instruction's parameters.")

export type SolDataParameterConditionList = typeof SolDataParameterConditionListSchema.infer

export const SolDataConditionSchema = type({
  instruction: type('string').describe('The instruction name.'),
  'params?': type(
    type(SolDataParameterConditionSchema)
      .or(SolDataParameterConditionListSchema)
      .describe("A list of parameter conditions to apply against a specific instruction's data."),
  )
    .array()
    .describe('Parameter conditions for the instruction.'),
}).describe('A single condition to apply against a specific instruction type and its parameters.')

export type SolDataCondition = typeof SolDataConditionSchema.infer

export const SolDataCriterionSchema = type({
  type: type("'solData'").describe('The type of criterion to use. This should be `solData`.'),
  idls: type(type(KnownIdlTypeSchema).or(IdlSchema))
    .array()
    .describe(
      'List of IDL specifications. Can contain known program names (strings) or custom IDL objects.',
    ),
  conditions: type(SolDataConditionSchema)
    .array()
    .describe(
      'A list of conditions to apply against the transaction instruction. Only one condition must evaluate to true for this criterion to be met.',
    ),
}).describe('A schema for specifying criterion for instruction data in a Solana transaction.')

export type SolDataCriterion = typeof SolDataCriterionSchema.infer

export const ProgramIdCriterionSchema = type({
  type: type("'programId'").describe('The type of criterion to use. This should be `programId`.'),
  programIds: type(
    type('string')
      .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .describe(
        "The Solana program ID that is compared to the list of program IDs in the transaction's instructions.",
      ),
  )
    .array()
    .describe(
      "The Solana program IDs that are compared to the list of program IDs in the transaction's instructions.",
    ),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. Each of the program IDs in the transaction's instructions will be on the left-hand side of the operator, and the `programIds` field will be on the right-hand side.",
  ),
}).describe("The criterion for the program IDs of a Solana transaction's instructions.")

export type ProgramIdCriterion = typeof ProgramIdCriterionSchema.infer

export const SignSolTransactionCriteriaSchema = type(
  type(
    type(
      type(
        type(
          type(type(SolAddressCriterionSchema).or(SolValueCriterionSchema)).or(
            SplAddressCriterionSchema,
          ),
        ).or(SplValueCriterionSchema),
      ).or(MintAddressCriterionSchema),
    ).or(SolDataCriterionSchema),
  ).or(ProgramIdCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the SignSolTransaction operation.')

export type SignSolTransactionCriteria = typeof SignSolTransactionCriteriaSchema.infer

export const SignSolTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signSolTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignSolTransactionCriteriaSchema,
})

export type SignSolTransactionRule = typeof SignSolTransactionRuleSchema.infer

export const SolNetworkCriterionSchema = type({
  type: type("'solNetwork'").describe('The type of criterion to use. This should be `solNetwork`.'),
  networks: type(
    type("'solana-devnet' | 'solana'").describe('The Solana network the transaction is for.'),
  )
    .array()
    .describe("The Solana networks that the transaction's intended network should be compared to."),
  operator: type("'in' | 'not in'").describe(
    "The operator to use for the comparison. The transaction's intended network will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
  ),
}).describe('The criterion for the Solana network of a transaction.')

export type SolNetworkCriterion = typeof SolNetworkCriterionSchema.infer

export const SendSolTransactionCriteriaSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(SolAddressCriterionSchema).or(SolValueCriterionSchema)).or(
              SplAddressCriterionSchema,
            ),
          ).or(SplValueCriterionSchema),
        ).or(MintAddressCriterionSchema),
      ).or(SolDataCriterionSchema),
    ).or(ProgramIdCriterionSchema),
  ).or(SolNetworkCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the SendSolTransaction operation.')

export type SendSolTransactionCriteria = typeof SendSolTransactionCriteriaSchema.infer

export const SendSolTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendSolTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendSolTransactionCriteriaSchema,
})

export type SendSolTransactionRule = typeof SendSolTransactionRuleSchema.infer

export const SolMessageCriterionSchema = type({
  type: type("'solMessage'").describe('The type of criterion to use. This should be `solMessage`.'),
  match: type('string').describe('A regular expression the field is matched against.'),
}).describe('The criterion for the message of a Solana transaction.')

export type SolMessageCriterion = typeof SolMessageCriterionSchema.infer

export const SignSolMessageCriteriaSchema = type(SolMessageCriterionSchema)
  .array()
  .describe('A schema for specifying criteria for the SignSolMessage operation.')

export type SignSolMessageCriteria = typeof SignSolMessageCriteriaSchema.infer

export const SignSolMessageRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signSolMessage'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignSolMessageCriteriaSchema,
})

export type SignSolMessageRule = typeof SignSolMessageRuleSchema.infer

export const SignEvmHashRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
  ),
  operation: type("'signEvmHash'").describe('The operation to which the rule applies.'),
})

export type SignEvmHashRule = typeof SignEvmHashRuleSchema.infer

export const PrepareUserOperationCriteriaSchema = type(
  type(
    type(
      type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(
        EvmNetworkCriterionSchema,
      ),
    ).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the PrepareUserOperation operation.')

export type PrepareUserOperationCriteria = typeof PrepareUserOperationCriteriaSchema.infer

export const PrepareUserOperationRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'prepareUserOperation'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: PrepareUserOperationCriteriaSchema,
})

export type PrepareUserOperationRule = typeof PrepareUserOperationRuleSchema.infer

export const SendUserOperationCriteriaSchema = type(
  type(
    type(
      type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(
        EvmNetworkCriterionSchema,
      ),
    ).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the SendUserOperation operation.')

export type SendUserOperationCriteria = typeof SendUserOperationCriteriaSchema.infer

export const SendUserOperationRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendUserOperation'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendUserOperationCriteriaSchema,
})

export type SendUserOperationRule = typeof SendUserOperationRuleSchema.infer

export const SignEndUserEvmTransactionCriteriaSchema = type(
  type(
    type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the signEndUserEvmTransaction operation.')

export type SignEndUserEvmTransactionCriteria = typeof SignEndUserEvmTransactionCriteriaSchema.infer

export const SignEndUserEvmTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEndUserEvmTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEndUserEvmTransactionCriteriaSchema,
})

export type SignEndUserEvmTransactionRule = typeof SignEndUserEvmTransactionRuleSchema.infer

export const SendEndUserEvmTransactionCriteriaSchema = type(
  type(
    type(
      type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(
        EvmNetworkCriterionSchema,
      ),
    ).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the sendEndUserEvmTransaction operation.')

export type SendEndUserEvmTransactionCriteria = typeof SendEndUserEvmTransactionCriteriaSchema.infer

export const SendEndUserEvmTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendEndUserEvmTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendEndUserEvmTransactionCriteriaSchema,
})

export type SendEndUserEvmTransactionRule = typeof SendEndUserEvmTransactionRuleSchema.infer

export const SignEndUserEvmMessageCriteriaSchema = type(EvmMessageCriterionSchema)
  .array()
  .describe('A schema for specifying criteria for the signEndUserEvmMessage operation.')

export type SignEndUserEvmMessageCriteria = typeof SignEndUserEvmMessageCriteriaSchema.infer

export const SignEndUserEvmMessageRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEndUserEvmMessage'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEndUserEvmMessageCriteriaSchema,
})

export type SignEndUserEvmMessageRule = typeof SignEndUserEvmMessageRuleSchema.infer

export const SignEndUserEvmTypedDataCriteriaSchema = type(
  type(SignEvmTypedDataFieldCriterionSchema).or(SignEvmTypedDataVerifyingContractCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the signEndUserEvmTypedData operation.')

export type SignEndUserEvmTypedDataCriteria = typeof SignEndUserEvmTypedDataCriteriaSchema.infer

export const SignEndUserEvmTypedDataRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEndUserEvmTypedData'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEndUserEvmTypedDataCriteriaSchema,
})

export type SignEndUserEvmTypedDataRule = typeof SignEndUserEvmTypedDataRuleSchema.infer

export const SignEndUserEvmHashRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
  ),
  operation: type("'signEndUserEvmHash'").describe('The operation to which the rule applies.'),
})

export type SignEndUserEvmHashRule = typeof SignEndUserEvmHashRuleSchema.infer

export const SignEndUserSolTransactionCriteriaSchema = type(
  type(
    type(
      type(
        type(
          type(type(SolAddressCriterionSchema).or(SolValueCriterionSchema)).or(
            SplAddressCriterionSchema,
          ),
        ).or(SplValueCriterionSchema),
      ).or(MintAddressCriterionSchema),
    ).or(SolDataCriterionSchema),
  ).or(ProgramIdCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the signEndUserSolTransaction operation.')

export type SignEndUserSolTransactionCriteria = typeof SignEndUserSolTransactionCriteriaSchema.infer

export const SignEndUserSolTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEndUserSolTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEndUserSolTransactionCriteriaSchema,
})

export type SignEndUserSolTransactionRule = typeof SignEndUserSolTransactionRuleSchema.infer

export const SendEndUserSolTransactionCriteriaSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(SolAddressCriterionSchema).or(SolValueCriterionSchema)).or(
              SplAddressCriterionSchema,
            ),
          ).or(SplValueCriterionSchema),
        ).or(MintAddressCriterionSchema),
      ).or(SolDataCriterionSchema),
    ).or(ProgramIdCriterionSchema),
  ).or(SolNetworkCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the sendEndUserSolTransaction operation.')

export type SendEndUserSolTransactionCriteria = typeof SendEndUserSolTransactionCriteriaSchema.infer

export const SendEndUserSolTransactionRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendEndUserSolTransaction'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendEndUserSolTransactionCriteriaSchema,
})

export type SendEndUserSolTransactionRule = typeof SendEndUserSolTransactionRuleSchema.infer

export const SignEndUserSolMessageCriteriaSchema = type(SolMessageCriterionSchema)
  .array()
  .describe('A schema for specifying criteria for the signEndUserSolMessage operation.')

export type SignEndUserSolMessageCriteria = typeof SignEndUserSolMessageCriteriaSchema.infer

export const SignEndUserSolMessageRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'signEndUserSolMessage'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SignEndUserSolMessageCriteriaSchema,
})

export type SignEndUserSolMessageRule = typeof SignEndUserSolMessageRuleSchema.infer

export const SendEndUserEvmAssetCriteriaSchema = type(
  type(type(EvmNetworkCriterionSchema).or(EvmDataCriterionSchema)).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the sendEndUserEvmAsset operation.')

export type SendEndUserEvmAssetCriteria = typeof SendEndUserEvmAssetCriteriaSchema.infer

export const SendEndUserEvmAssetRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendEndUserEvmAsset'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendEndUserEvmAssetCriteriaSchema,
})

export type SendEndUserEvmAssetRule = typeof SendEndUserEvmAssetRuleSchema.infer

export const SendEndUserSolAssetCriteriaSchema = type(
  type(
    type(type(SplAddressCriterionSchema).or(SplValueCriterionSchema)).or(SolDataCriterionSchema),
  ).or(SolNetworkCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the sendEndUserSolAsset operation.')

export type SendEndUserSolAssetCriteria = typeof SendEndUserSolAssetCriteriaSchema.infer

export const SendEndUserSolAssetRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendEndUserSolAsset'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendEndUserSolAssetCriteriaSchema,
})

export type SendEndUserSolAssetRule = typeof SendEndUserSolAssetRuleSchema.infer

export const SendEndUserOperationCriteriaSchema = type(
  type(
    type(
      type(type(EthValueCriterionSchema).or(EvmAddressCriterionSchema)).or(
        EvmNetworkCriterionSchema,
      ),
    ).or(EvmDataCriterionSchema),
  ).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the sendEndUserOperation operation.')

export type SendEndUserOperationCriteria = typeof SendEndUserOperationCriteriaSchema.infer

export const SendEndUserOperationRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'sendEndUserOperation'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: SendEndUserOperationCriteriaSchema,
})

export type SendEndUserOperationRule = typeof SendEndUserOperationRuleSchema.infer

export const CreateEndUserEvmSwapCriteriaSchema = type(
  type(type(EvmNetworkCriterionSchema).or(EvmDataCriterionSchema)).or(NetUSDChangeCriterionSchema),
)
  .array()
  .describe('A schema for specifying criteria for the createEndUserEvmSwap operation.')

export type CreateEndUserEvmSwapCriteria = typeof CreateEndUserEvmSwapCriteriaSchema.infer

export const CreateEndUserEvmSwapRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule will cause the request to be rejected or accepted.',
  ),
  operation: type("'createEndUserEvmSwap'").describe(
    'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
  ),
  criteria: CreateEndUserEvmSwapCriteriaSchema,
})

export type CreateEndUserEvmSwapRule = typeof CreateEndUserEvmSwapRuleSchema.infer

export const TransferAmountCriterionSchema = type({
  type: type("'transferAmount'").describe(
    'The type of criterion to use. This should be `transferAmount`.',
  ),
  currency: type("'usd' | 'eur'").describe(
    'The currency of the comparison. `usd` covers `usd`, `usdc`, and custom stablecoins backed by USD. `eur` covers `eur`, `eurc`, and custom stablecoins backed by EUR.',
  ),
  amount: NonNegativeDecimalSchema.describe(
    'The amount, as a decimal string in standard units of `currency` (e.g., "10000.00" for 10,000 USD), that the transfer\'s eligible leg should be compared to.',
  ),
  operator: type("'>' | '>=' | '<' | '<=' | '=='").describe(
    'The operator to use for the comparison. The larger eligible leg of the transfer will be on the left-hand side of the operator, and the `amount` field will be on the right-hand side.',
  ),
}).describe(
  "A schema for specifying a criterion for the amount of a custodial transfer in a given currency. The criterion compares the larger of the transfer's quoted legs whose asset belongs to the specified currency, so fees and spread cannot shrink the compared amount. `usd` covers `usd` and `usdc`. `eur` covers `eur` and `eurc`. A custom stablecoin needs no criterion of its own. Its amount counts toward the currency that backs it, so a criterion with `currency: usd` also applies to a custom stablecoin backed by USD. Each covered asset counts 1:1 toward its currency. Legs in other currencies are never converted at an exchange rate. A transfer with no leg in the specified currency does not match.",
)

export type TransferAmountCriterion = typeof TransferAmountCriterionSchema.infer

export const TransferCriteriaSchema = type(
  type(
    type(
      type(
        type(type(EvmAddressCriterionSchema).and({ type: "'evmAddress'" })).or(
          type(EvmNetworkCriterionSchema).and({ type: "'evmNetwork'" }),
        ),
      ).or(type(SolAddressCriterionSchema).and({ type: "'solAddress'" })),
    ).or(type(SolNetworkCriterionSchema).and({ type: "'solNetwork'" })),
  ).or(type(TransferAmountCriterionSchema).and({ type: "'transferAmount'" })),
)
  .array()
  .describe(
    'A set of criteria that must all match for the transfer rule to apply. The `evmAddress`, `evmNetwork`, `solAddress`, and `solNetwork` criteria apply only to onchain transfer targets. The `transferAmount` criterion applies to every transfer target.',
  )

export type TransferCriteria = typeof TransferCriteriaSchema.infer

export const TransferRuleSchema = type({
  action: type("'reject' | 'accept'").describe(
    'Whether matching the rule rejects or accepts the transfer.',
  ),
  operation: type("'transfer'").describe(
    'The custodial operation to which the rule applies. Transfer rules are accepted only in policies for custodial wallets.',
  ),
  criteria: TransferCriteriaSchema,
})

export type TransferRule = typeof TransferRuleSchema.infer

export const RuleSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(SignEvmTransactionRuleSchema).and({
                                              operation: "'signEvmTransaction'",
                                            }),
                                          ).or(
                                            type(SendEvmTransactionRuleSchema).and({
                                              operation: "'sendEvmTransaction'",
                                            }),
                                          ),
                                        ).or(
                                          type(SignEvmMessageRuleSchema).and({
                                            operation: "'signEvmMessage'",
                                          }),
                                        ),
                                      ).or(
                                        type(SignEvmTypedDataRuleSchema).and({
                                          operation: "'signEvmTypedData'",
                                        }),
                                      ),
                                    ).or(
                                      type(SignSolTransactionRuleSchema).and({
                                        operation: "'signSolTransaction'",
                                      }),
                                    ),
                                  ).or(
                                    type(SendSolTransactionRuleSchema).and({
                                      operation: "'sendSolTransaction'",
                                    }),
                                  ),
                                ).or(
                                  type(SignSolMessageRuleSchema).and({
                                    operation: "'signSolMessage'",
                                  }),
                                ),
                              ).or(type(SignEvmHashRuleSchema).and({ operation: "'signEvmHash'" })),
                            ).or(
                              type(PrepareUserOperationRuleSchema).and({
                                operation: "'prepareUserOperation'",
                              }),
                            ),
                          ).or(
                            type(SendUserOperationRuleSchema).and({
                              operation: "'sendUserOperation'",
                            }),
                          ),
                        ).or(
                          type(SignEndUserEvmTransactionRuleSchema).and({
                            operation: "'signEndUserEvmTransaction'",
                          }),
                        ),
                      ).or(
                        type(SendEndUserEvmTransactionRuleSchema).and({
                          operation: "'sendEndUserEvmTransaction'",
                        }),
                      ),
                    ).or(
                      type(SignEndUserEvmMessageRuleSchema).and({
                        operation: "'signEndUserEvmMessage'",
                      }),
                    ),
                  ).or(
                    type(SignEndUserEvmTypedDataRuleSchema).and({
                      operation: "'signEndUserEvmTypedData'",
                    }),
                  ),
                ).or(type(SignEndUserEvmHashRuleSchema).and({ operation: "'signEndUserEvmHash'" })),
              ).or(
                type(SignEndUserSolTransactionRuleSchema).and({
                  operation: "'signEndUserSolTransaction'",
                }),
              ),
            ).or(
              type(SendEndUserSolTransactionRuleSchema).and({
                operation: "'sendEndUserSolTransaction'",
              }),
            ),
          ).or(type(SignEndUserSolMessageRuleSchema).and({ operation: "'signEndUserSolMessage'" })),
        ).or(type(SendEndUserEvmAssetRuleSchema).and({ operation: "'sendEndUserEvmAsset'" })),
      ).or(type(SendEndUserSolAssetRuleSchema).and({ operation: "'sendEndUserSolAsset'" })),
    ).or(type(SendEndUserOperationRuleSchema).and({ operation: "'sendEndUserOperation'" })),
  ).or(type(CreateEndUserEvmSwapRuleSchema).and({ operation: "'createEndUserEvmSwap'" })),
)
  .or(type(TransferRuleSchema).and({ operation: "'transfer'" }))
  .describe('A rule that limits the behavior of an account.')

export type Rule = typeof RuleSchema.infer

export const PolicyRulesSchema = type(RuleSchema)
  .array()
  .describe(
    'A list of rules that comprise the policy. Each policy is limited to 100 rules and a total serialized size of 8 MiB.',
  )

export type PolicyRules = typeof PolicyRulesSchema.infer

export const PolicySchema = type({
  id: type('string')
    .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
    .describe('The unique identifier for the policy.'),
  'description?': type('string')
    .and(/^[A-Za-z0-9 ,.]{1,50}$/)
    .describe(
      'An optional human-readable description of the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
    ),
  scope: type("'project' | 'account'").describe(
    'The scope of the policy. Only one project-level policy can exist at any time.',
  ),
  'status?': type("'active' | 'paused'").describe('The current evaluation status of the policy.'),
  'pausedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the policy was paused. Present only when status is paused.'),
  'resumeAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When a paused policy resumes automatically. Absent for an indefinite pause.'),
  rules: PolicyRulesSchema,
  createdAt: type('string').describe('The ISO 8601 timestamp at which the Policy was created.'),
  updatedAt: type('string').describe(
    'The ISO 8601 timestamp at which the Policy was last updated.',
  ),
})

export type Policy = typeof PolicySchema.infer

export const SignEvmTransactionSimulationInputSchema = type({
  operation: type("'signEvmTransaction'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account.'),
  transaction: type('string').describe(
    'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
  ),
  '+': 'reject',
})

export type SignEvmTransactionSimulationInput = typeof SignEvmTransactionSimulationInputSchema.infer

export const SendEvmTransactionSimulationInputSchema = type({
  operation: type("'sendEvmTransaction'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account.'),
  transaction: type('string').describe(
    'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
  ),
  network: type(
    "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
  ).describe('The network to send the transaction to.'),
  '+': 'reject',
})

export type SendEvmTransactionSimulationInput = typeof SendEvmTransactionSimulationInputSchema.infer

export const SignEvmHashSimulationInputSchema = type({
  operation: type("'signEvmHash'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account.'),
  hash: type('string').describe('The arbitrary 32 byte hash to evaluate.'),
  '+': 'reject',
})

export type SignEvmHashSimulationInput = typeof SignEvmHashSimulationInputSchema.infer

export const SignEvmMessageSimulationInputSchema = type({
  operation: type("'signEvmMessage'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account.'),
  message: type('string').describe('The message to evaluate.'),
  '+': 'reject',
})

export type SignEvmMessageSimulationInput = typeof SignEvmMessageSimulationInputSchema.infer

export const SignEvmTypedDataSimulationInputSchema = type({
  operation: type("'signEvmTypedData'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account.'),
  domain: EIP712DomainSchema,
  types: EIP712TypesSchema,
  primaryType: type('string').describe(
    'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
  ),
  message: type({}).describe(
    'The message to evaluate. The structure of this message must match the `primaryType` struct in the `types` object.',
  ),
  '+': 'reject',
})

export type SignEvmTypedDataSimulationInput = typeof SignEvmTypedDataSimulationInputSchema.infer

export const PrepareUserOperationSimulationInputSchema = type({
  operation: type("'prepareUserOperation'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The Smart Account address.'),
  network: EvmUserOperationNetworkSchema,
  calls: type(EvmCallSchema).array().describe('The list of calls to make from the Smart Account.'),
  'paymasterUrl?': UrlSchema.describe('The URL of the paymaster to use for the user operation.'),
  'paymasterContext?': PaymasterContextSchema,
  'dataSuffix?': type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe(
      'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
    ),
  '+': 'reject',
})

export type PrepareUserOperationSimulationInput =
  typeof PrepareUserOperationSimulationInputSchema.infer

export const SendUserOperationSimulationInputSchema = type({
  operation: type("'sendUserOperation'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The Smart Account address.'),
  userOpHash: type('string')
    .and(/^0x[0-9a-fA-F]{64}$/)
    .describe('The hash of the prepared user operation.'),
  '+': 'reject',
})

export type SendUserOperationSimulationInput = typeof SendUserOperationSimulationInputSchema.infer

export const SignSolTransactionSimulationInputSchema = type({
  operation: type("'signSolTransaction'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded address of the Solana account.'),
  'network?': type("'solana' | 'solana-devnet'").describe(
    'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
  ),
  transaction: type('string').describe('The base64 encoded transaction to evaluate.'),
  '+': 'reject',
})

export type SignSolTransactionSimulationInput = typeof SignSolTransactionSimulationInputSchema.infer

export const SendSolTransactionSimulationInputSchema = type({
  operation: type("'sendSolTransaction'").describe('Rule operation to simulate.'),
  network: type("'solana' | 'solana-devnet'").describe(
    'The Solana network to send the transaction to.',
  ),
  transaction: type('string').describe(
    'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
  ),
  'useCdpSponsor?': type('boolean').describe(
    'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
  ),
  '+': 'reject',
})

export type SendSolTransactionSimulationInput = typeof SendSolTransactionSimulationInputSchema.infer

export const SignSolMessageSimulationInputSchema = type({
  operation: type("'signSolMessage'").describe('Rule operation to simulate.'),
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded address of the Solana account.'),
  message: type('string').describe('The arbitrary message to evaluate.'),
  'encoding?': type("'utf8' | 'base64'").describe(
    'The encoding of the message. Use `utf8` to evaluate the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before evaluating. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
  ),
  '+': 'reject',
})

export type SignSolMessageSimulationInput = typeof SignSolMessageSimulationInputSchema.infer

export const SignEndUserEvmHashSimulationInputSchema = type({
  operation: type("'signEndUserEvmHash'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
  hash: type('string').describe('The arbitrary 32 byte hash to evaluate.'),
  '+': 'reject',
})

export type SignEndUserEvmHashSimulationInput = typeof SignEndUserEvmHashSimulationInputSchema.infer

export const SignEndUserEvmTransactionSimulationInputSchema = type({
  operation: type("'signEndUserEvmTransaction'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
  transaction: type('string').describe(
    'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
  ),
  '+': 'reject',
})

export type SignEndUserEvmTransactionSimulationInput =
  typeof SignEndUserEvmTransactionSimulationInputSchema.infer

export const SendEndUserEvmTransactionSimulationInputSchema = type({
  operation: type("'sendEndUserEvmTransaction'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
  network: type(
    "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
  ).describe('The network to send the transaction to.'),
  transaction: type('string').describe(
    'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
  ),
  '+': 'reject',
})

export type SendEndUserEvmTransactionSimulationInput =
  typeof SendEndUserEvmTransactionSimulationInputSchema.infer

export const SignEndUserEvmMessageSimulationInputSchema = type({
  operation: type("'signEndUserEvmMessage'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
  message: type('string').describe('The message to evaluate.'),
  '+': 'reject',
})

export type SignEndUserEvmMessageSimulationInput =
  typeof SignEndUserEvmMessageSimulationInputSchema.infer

export const SignEndUserEvmTypedDataSimulationInputSchema = type({
  operation: type("'signEndUserEvmTypedData'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
  typedData: EIP712MessageSchema,
  '+': 'reject',
})

export type SignEndUserEvmTypedDataSimulationInput =
  typeof SignEndUserEvmTypedDataSimulationInputSchema.infer

export const SendEndUserOperationSimulationInputSchema = type({
  operation: type("'sendEndUserOperation'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The Smart Account address.'),
  network: EvmUserOperationNetworkSchema,
  calls: type(EvmCallSchema).array().describe('The list of calls to make from the Smart Account.'),
  useCdpPaymaster: type('boolean').describe(
    'Whether to use the CDP Paymaster for the user operation.',
  ),
  'paymasterUrl?': UrlSchema.describe(
    'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the useCdpPaymaster option.',
  ),
  'paymasterContext?': PaymasterContextSchema,
  'dataSuffix?': type('string')
    .and(/^0x[0-9a-fA-F]+$/)
    .describe(
      'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
    ),
  '+': 'reject',
})

export type SendEndUserOperationSimulationInput =
  typeof SendEndUserOperationSimulationInputSchema.infer

export const SignEndUserSolTransactionSimulationInputSchema = type({
  operation: type("'signEndUserSolTransaction'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded address of the Solana account belonging to the end user.'),
  'network?': type("'solana' | 'solana-devnet'").describe(
    'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
  ),
  transaction: type('string').describe('The base64 encoded transaction to evaluate.'),
  '+': 'reject',
})

export type SignEndUserSolTransactionSimulationInput =
  typeof SignEndUserSolTransactionSimulationInputSchema.infer

export const SendEndUserSolTransactionSimulationInputSchema = type({
  operation: type("'sendEndUserSolTransaction'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded address of the Solana account belonging to the end user.'),
  network: type("'solana' | 'solana-devnet'").describe(
    'The Solana network to send the transaction to.',
  ),
  transaction: type('string').describe(
    'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
  ),
  'useCdpSponsor?': type('boolean').describe(
    'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
  ),
  '+': 'reject',
})

export type SendEndUserSolTransactionSimulationInput =
  typeof SendEndUserSolTransactionSimulationInputSchema.infer

export const SignEndUserSolMessageSimulationInputSchema = type({
  operation: type("'signEndUserSolMessage'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded address of the Solana account belonging to the end user.'),
  message: type('string').describe('The base64 encoded arbitrary message to evaluate.'),
  '+': 'reject',
})

export type SignEndUserSolMessageSimulationInput =
  typeof SignEndUserSolMessageSimulationInputSchema.infer

export const SendEndUserEvmAssetSimulationInputSchema = type({
  operation: type("'sendEndUserEvmAsset'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: BlockchainAddressSchema.describe('The EVM account address to send USDC from.'),
  asset: AssetSchema.describe('The asset to send.'),
  to: BlockchainAddressSchema.describe('The 0x-prefixed address of the recipient.'),
  amount: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").'),
  network: type(
    "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
  ).describe('The EVM network to send USDC on.'),
  'useCdpPaymaster?': type('boolean').describe(
    'Whether to use CDP Paymaster for gas sponsorship on Smart Accounts. Ignored for EOAs; cannot be used with paymasterUrl.',
  ),
  'paymasterUrl?': UrlSchema.describe(
    'Optional custom Paymaster URL for gas sponsorship on Smart Accounts. Cannot be used with useCdpPaymaster.',
  ),
  'paymasterContext?': PaymasterContextSchema,
  '+': 'reject',
})

export type SendEndUserEvmAssetSimulationInput =
  typeof SendEndUserEvmAssetSimulationInputSchema.infer

export const SendEndUserSolAssetSimulationInputSchema = type({
  operation: type("'sendEndUserSolAsset'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  address: BlockchainAddressSchema.describe('The Solana account address to send USDC from.'),
  asset: AssetSchema.describe('The asset to send.'),
  to: BlockchainAddressSchema.describe('The base58 encoded address of the recipient.'),
  amount: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").'),
  network: type("'solana' | 'solana-devnet'").describe('The Solana network to send USDC on.'),
  'createRecipientAta?': type('boolean').describe(
    "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
  ),
  'useCdpSponsor?': type('boolean').describe(
    'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
  ),
  '+': 'reject',
})

export type SendEndUserSolAssetSimulationInput =
  typeof SendEndUserSolAssetSimulationInputSchema.infer

export const CreateEndUserEvmSwapSimulationInputSchema = type({
  operation: type("'createEndUserEvmSwap'").describe('Rule operation to simulate.'),
  userId: type('string')
    .and(/^[a-zA-Z0-9-]{1,100}$/)
    .describe('The ID of the end user.'),
  taker: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      "The end user's EVM address (EOA or smart account) that will send fromToken. Must belong to this end user.",
    ),
  network: EvmSwapsNetworkSchema,
  fromToken: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed contract address of the token to sell.'),
  toToken: type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe('The 0x-prefixed contract address of the token to buy.'),
  fromAmount: type('string')
    .and(/^[1-9]\d*$/)
    .describe(
      'The amount of `fromToken` to sell, in atomic units. For example, `100000000000000000` when selling WETH equates to 0.1 WETH.',
    ),
  'slippageBps?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'Maximum slippage in basis points (100 = 1%). Sets the minimum output floor baked into the transaction calldata. If the onchain price moves beyond this tolerance, the transaction reverts. Default is 100 (1%).',
  ),
  'useCdpPaymaster?': type('boolean').describe(
    'Whether to use the CDP Paymaster for the user operation.',
  ),
  'paymasterUrl?': UrlSchema.describe(
    'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the useCdpPaymaster option.',
  ),
  '+': 'reject',
})

export type CreateEndUserEvmSwapSimulationInput =
  typeof CreateEndUserEvmSwapSimulationInputSchema.infer

export const SimulatePoliciesRequestSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(SignEvmTransactionSimulationInputSchema).and({
                                            operation: "'signEvmTransaction'",
                                          }),
                                        ).or(
                                          type(SendEvmTransactionSimulationInputSchema).and({
                                            operation: "'sendEvmTransaction'",
                                          }),
                                        ),
                                      ).or(
                                        type(SignEvmHashSimulationInputSchema).and({
                                          operation: "'signEvmHash'",
                                        }),
                                      ),
                                    ).or(
                                      type(SignEvmMessageSimulationInputSchema).and({
                                        operation: "'signEvmMessage'",
                                      }),
                                    ),
                                  ).or(
                                    type(SignEvmTypedDataSimulationInputSchema).and({
                                      operation: "'signEvmTypedData'",
                                    }),
                                  ),
                                ).or(
                                  type(PrepareUserOperationSimulationInputSchema).and({
                                    operation: "'prepareUserOperation'",
                                  }),
                                ),
                              ).or(
                                type(SendUserOperationSimulationInputSchema).and({
                                  operation: "'sendUserOperation'",
                                }),
                              ),
                            ).or(
                              type(SignSolTransactionSimulationInputSchema).and({
                                operation: "'signSolTransaction'",
                              }),
                            ),
                          ).or(
                            type(SendSolTransactionSimulationInputSchema).and({
                              operation: "'sendSolTransaction'",
                            }),
                          ),
                        ).or(
                          type(SignSolMessageSimulationInputSchema).and({
                            operation: "'signSolMessage'",
                          }),
                        ),
                      ).or(
                        type(SignEndUserEvmHashSimulationInputSchema).and({
                          operation: "'signEndUserEvmHash'",
                        }),
                      ),
                    ).or(
                      type(SignEndUserEvmTransactionSimulationInputSchema).and({
                        operation: "'signEndUserEvmTransaction'",
                      }),
                    ),
                  ).or(
                    type(SendEndUserEvmTransactionSimulationInputSchema).and({
                      operation: "'sendEndUserEvmTransaction'",
                    }),
                  ),
                ).or(
                  type(SignEndUserEvmMessageSimulationInputSchema).and({
                    operation: "'signEndUserEvmMessage'",
                  }),
                ),
              ).or(
                type(SignEndUserEvmTypedDataSimulationInputSchema).and({
                  operation: "'signEndUserEvmTypedData'",
                }),
              ),
            ).or(
              type(SendEndUserOperationSimulationInputSchema).and({
                operation: "'sendEndUserOperation'",
              }),
            ),
          ).or(
            type(SignEndUserSolTransactionSimulationInputSchema).and({
              operation: "'signEndUserSolTransaction'",
            }),
          ),
        ).or(
          type(SendEndUserSolTransactionSimulationInputSchema).and({
            operation: "'sendEndUserSolTransaction'",
          }),
        ),
      ).or(
        type(SignEndUserSolMessageSimulationInputSchema).and({
          operation: "'signEndUserSolMessage'",
        }),
      ),
    ).or(
      type(SendEndUserEvmAssetSimulationInputSchema).and({ operation: "'sendEndUserEvmAsset'" }),
    ),
  ).or(type(SendEndUserSolAssetSimulationInputSchema).and({ operation: "'sendEndUserSolAsset'" })),
)
  .or(type(CreateEndUserEvmSwapSimulationInputSchema).and({ operation: "'createEndUserEvmSwap'" }))
  .describe(
    'Inputs for one operation, without signing credentials. `operation` is the policy rule operation name (for example `signSolTransaction`), not the HTTP operation ID (`signSolanaTransaction`).',
  )

export type SimulatePoliciesRequest = typeof SimulatePoliciesRequestSchema.infer

export const EvaluatedPolicySchema = type({
  id: type('string')
    .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
    .describe('The ID of the policy.'),
  scope: type("'project' | 'account'").describe('The scope of the policy.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The version of the policy evaluated. Rule and criterion indices refer to this version.',
  ),
}).describe('A policy consulted during evaluation, at the version evaluated.')

export type EvaluatedPolicy = typeof EvaluatedPolicySchema.infer

export const EthValueObservationSchema = type({
  type: type("'ethValue'").describe('The criterion type.'),
  ethValue: type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 78 || ctx.mustBe('at most 78 characters'))
    .describe('The transaction `value`, in wei. `0` when the transaction transfers no ETH.'),
  '+': 'reject',
}).describe('The transaction `value` an `ethValue` criterion compared.')

export type EthValueObservation = typeof EthValueObservationSchema.infer

export const EvmAddressObservationSchema = type({
  type: type("'evmAddress'").describe('The criterion type.'),
  'address?': type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe(
      'The transaction `to` address. Omitted for a contract-creation transaction, which has none.',
    ),
  '+': 'reject',
}).describe(
  'The transaction `to` address an `evmAddress` criterion compared. For a token transfer, this is the token contract, not the token recipient; use an `evmData` criterion to constrain the recipient.',
)

export type EvmAddressObservation = typeof EvmAddressObservationSchema.infer

export const EvmNetworkObservationSchema = type({
  type: type("'evmNetwork'").describe('The criterion type.'),
  'network?': type('string').describe(
    "The network the operation targets, from the request's `network` or derived from the transaction's chain ID. Omitted when the chain ID is not a supported network.",
  ),
  'chainId?': type('number.integer >= 0').describe(
    "The chain ID from the transaction. Omitted when the network came from the request's `network`.",
  ),
  '+': 'reject',
}).describe('The network an `evmNetwork` criterion compared.')

export type EvmNetworkObservation = typeof EvmNetworkObservationSchema.infer

export const ObservedArgumentSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The argument name from the ABI or IDL. Empty when the ABI leaves it unnamed.'),
  type: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The argument type from the ABI or IDL.'),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The decoded value as text: integers in decimal base units, EVM addresses 0x-prefixed, Solana public keys in base58, bytes 0x-prefixed hex, booleans `true` or `false`, strings as-is, and arrays, tuples, and structs as compact JSON.',
    ),
  truncated: type('boolean').describe('Whether `value` was cut to its first 256 characters.'),
  '+': 'reject',
}).describe('A decoded function or instruction argument.')

export type ObservedArgument = typeof ObservedArgumentSchema.infer

export const EvmDataObservationSchema = type({
  type: type("'evmData'").describe('The criterion type.'),
  'selector?': type('string')
    .and(/^0x[0-9a-f]{8}$/)
    .describe('The 4-byte function selector. Omitted when `data` is shorter than 4 bytes.'),
  'function?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The name of the ABI function with this selector. Omitted when no function in the `abi` has it.',
    ),
  arguments: type(type(ObservedArgumentSchema).array())
    .and(type('unknown[] <= 32'))
    .describe(
      'The decoded arguments of `function`, in ABI order. Empty when `function` is omitted. Only the first 32 arguments are returned.',
    ),
  '+': 'reject',
}).describe(
  "The call an `evmData` criterion decoded from the transaction `data` with the criterion's `abi`. Parameters are checked against the first of the criterion's `conditions` whose `function` equals `function`.",
)

export type EvmDataObservation = typeof EvmDataObservationSchema.infer

export const ObservedMessageTextSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The message exactly as matched, including line breaks. When `encoding` is `hex`, the message bytes are not valid UTF-8 and are shown as a 0x-prefixed hex string instead.',
  )

export type ObservedMessageText = typeof ObservedMessageTextSchema.infer

export const ObservedMessageEncodingSchema = type("'utf8' | 'hex'").describe(
  'How `message` represents the matched bytes: `utf8` for the text itself, or `hex` for a 0x-prefixed hex string when the bytes are not valid UTF-8.',
)

export type ObservedMessageEncoding = typeof ObservedMessageEncodingSchema.infer

export const EvmMessageObservationSchema = type({
  type: type("'evmMessage'").describe('The criterion type.'),
  message: ObservedMessageTextSchema,
  encoding: ObservedMessageEncodingSchema,
  truncated: type('boolean').describe(
    'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
  ),
  '+': 'reject',
}).describe('The message an `evmMessage` criterion matched its `match` expression against.')

export type EvmMessageObservation = typeof EvmMessageObservationSchema.infer

export const ObservedTypedDataFieldSchema = type({
  conditionIndex: type('number.integer >= 0').describe(
    "Zero-based index into the criterion's `conditions`.",
  ),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "The value at the condition's `path`, as text in the same format as `ObservedArgument.value`. Omitted when the message has no value at that path.",
    ),
  truncated: type('boolean').describe('Whether `value` was cut to its first 256 characters.'),
  '+': 'reject',
}).describe('The value an `evmTypedDataField` condition read from the typed data message.')

export type ObservedTypedDataField = typeof ObservedTypedDataFieldSchema.infer

export const EvmTypedDataFieldObservationSchema = type({
  type: type("'evmTypedDataField'").describe('The criterion type.'),
  typesMatched: type('boolean').describe(
    "Whether the message's types matched the criterion's `types`. When `false`, no condition was checked and `fields` is empty.",
  ),
  fields: type(type(ObservedTypedDataFieldSchema).array())
    .and(type('unknown[] <= 64'))
    .describe(
      'The fields that decided the criterion. When the criterion is unmet, this is the field of the first failing condition only. When it is met, this is the field of every condition, in `conditions` order.',
    ),
  '+': 'reject',
}).describe(
  "The typed data fields an `evmTypedDataField` criterion compared. The message's types must match the criterion's `types` before any condition is checked.",
)

export type EvmTypedDataFieldObservation = typeof EvmTypedDataFieldObservationSchema.infer

export const EvmTypedDataVerifyingContractObservationSchema = type({
  type: type("'evmTypedDataVerifyingContract'").describe('The criterion type.'),
  'address?': type('string')
    .and(/^0x[0-9a-fA-F]{40}$/)
    .describe("The domain's `verifyingContract`. Omitted when the domain has none."),
  '+': 'reject',
}).describe('The domain `verifyingContract` an `evmTypedDataVerifyingContract` criterion compared.')

export type EvmTypedDataVerifyingContractObservation =
  typeof EvmTypedDataVerifyingContractObservationSchema.infer

export const NetUSDChangeObservationSchema = type({
  type: type("'netUSDChange'").describe('The criterion type.'),
  skipped: type('boolean').describe(
    'Whether simulation was skipped because the operation targets a testnet. A skipped criterion is treated as met, as in the real operation, and `changeCents` is omitted.',
  ),
  'changeCents?': type('number.integer').describe(
    "The net USD change, in cents, of the transaction's asset transfers and exposure, as simulated at evaluation time. Present exactly when `skipped` is `false`.",
  ),
  '+': 'reject',
}).describe('The simulated net USD change a `netUSDChange` criterion compared.')

export type NetUSDChangeObservation = typeof NetUSDChangeObservationSchema.infer

export const SolAddressObservationSchema = type({
  type: type("'solAddress'").describe('The criterion type.'),
  addresses: type(
    type(
      type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('A transfer recipient.'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe(
      'The recipient of each System Program transfer, in instruction order. Empty when the transaction has none.',
    ),
  '+': 'reject',
}).describe('The native SOL transfer recipients a `solAddress` criterion compared.')

export type SolAddressObservation = typeof SolAddressObservationSchema.infer

export const SolValueObservationSchema = type({
  type: type("'solValue'").describe('The criterion type.'),
  solValues: type(
    type(
      type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('A transfer amount in lamports.'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe(
      'The amount of each System Program transfer, in lamports, in instruction order. Empty when the transaction has none.',
    ),
  '+': 'reject',
}).describe('The native SOL transfer amounts a `solValue` criterion compared.')

export type SolValueObservation = typeof SolValueObservationSchema.infer

export const SplAddressObservationSchema = type({
  type: type("'splAddress'").describe('The criterion type.'),
  addresses: type(
    type(
      type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('A token transfer recipient.'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe(
      'The recipient of each SPL token transfer, in instruction order. Empty when the transaction has none.',
    ),
  '+': 'reject',
}).describe(
  "The SPL token transfer recipients an `splAddress` criterion compared. For a raw transaction these are the recipients' token accounts (usually associated token accounts), not their wallet addresses. For `sendEndUserSolAsset` they are wallet addresses.",
)

export type SplAddressObservation = typeof SplAddressObservationSchema.infer

export const SplValueObservationSchema = type({
  type: type("'splValue'").describe('The criterion type.'),
  splValues: type(
    type(
      type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('A transfer amount in atomic units.'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe(
      "The amount of each `TransferChecked` instruction, in the token's atomic units (not scaled by decimals), in instruction order. Empty when the transaction has none.",
    ),
  '+': 'reject',
}).describe('The SPL token transfer amounts an `splValue` criterion compared.')

export type SplValueObservation = typeof SplValueObservationSchema.infer

export const MintAddressObservationSchema = type({
  type: type("'mintAddress'").describe('The criterion type.'),
  addresses: type(
    type(
      type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('A token mint.'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe(
      'The mint of each SPL token transfer, in instruction order. Empty when the transaction has none.',
    ),
  '+': 'reject',
}).describe('The token mints of the SPL token transfers a `mintAddress` criterion compared.')

export type MintAddressObservation = typeof MintAddressObservationSchema.infer

export const ObservedInstructionSchema = type({
  index: type('number.integer >= 0').describe(
    'Zero-based index of the instruction in the transaction.',
  ),
  programId: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The program the instruction invokes.'),
  'instruction?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The instruction name from the IDL. Omitted when no IDL in the criterion decodes the instruction.',
    ),
  arguments: type(type(ObservedArgumentSchema).array())
    .and(type('unknown[] <= 32'))
    .describe(
      'The decoded arguments, in IDL order. Empty when `instruction` is omitted. Only the first 32 arguments are returned.',
    ),
  '+': 'reject',
}).describe('A Solana instruction as decoded by a `solData` criterion.')

export type ObservedInstruction = typeof ObservedInstructionSchema.infer

export const SolDataObservationSchema = type({
  type: type("'solData'").describe('The criterion type.'),
  instructions: type(type(ObservedInstructionSchema).array())
    .and(type('unknown[] <= 64'))
    .describe(
      'The instructions that decided the criterion. When the criterion is unmet, this is the first instruction that matched no condition, only. When it is met, this is every instruction, in transaction order.',
    ),
  truncated: type('boolean').describe('Whether `instructions` was cut to its first 64 entries.'),
  '+': 'reject',
}).describe(
  "The instructions a `solData` criterion decoded with the criterion's `idls`. The criterion is met when every instruction matches at least one of its `conditions`.",
)

export type SolDataObservation = typeof SolDataObservationSchema.infer

export const SolMessageObservationSchema = type({
  type: type("'solMessage'").describe('The criterion type.'),
  message: ObservedMessageTextSchema,
  encoding: ObservedMessageEncodingSchema,
  truncated: type('boolean').describe(
    'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
  ),
  '+': 'reject',
}).describe(
  "The message a `solMessage` criterion matched its `match` expression against, after decoding the request's base64 `message` when its `encoding` is `base64`.",
)

export type SolMessageObservation = typeof SolMessageObservationSchema.infer

export const ProgramIdObservationSchema = type({
  type: type("'programId'").describe('The criterion type.'),
  programIds: type(
    type(
      type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('An instruction program ID.'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe('The program ID of each instruction, in instruction order.'),
  '+': 'reject',
}).describe('The instruction program IDs a `programId` criterion compared.')

export type ProgramIdObservation = typeof ProgramIdObservationSchema.infer

export const SolNetworkObservationSchema = type({
  type: type("'solNetwork'").describe('The criterion type.'),
  'network?': type('string').describe(
    "The request's `network`. Omitted when the request has none, which no `networks` value matches.",
  ),
  '+': 'reject',
}).describe('The network a `solNetwork` criterion compared.')

export type SolNetworkObservation = typeof SolNetworkObservationSchema.infer

export const RateLimitCountUsageSchema = type({
  type: type("'count'").describe('The usage type.'),
  windowCount: type('number.integer >= 0').describe('Operations counted in the current `window`.'),
  pendingCount: type('number.integer >= 0').describe(
    'Operations added by earlier units of this simulation request. They are not persisted. Always `0` when `evaluatedUnit` is absent.',
  ),
  '+': 'reject',
}).describe(
  'Operation counts for a `maxCount` criterion. The criterion is met when `windowCount + pendingCount + 1 <= maxCount` and unmet when the sum exceeds `maxCount`, where `1` is this operation.',
)

export type RateLimitCountUsage = typeof RateLimitCountUsageSchema.infer

export const RateLimitValueUsageSchema = type({
  type: type("'value'").describe('The usage type.'),
  windowCents: type('number.integer >= 0').describe(
    'USD value, in cents, counted in the current `window`.',
  ),
  pendingCents: type('number.integer >= 0').describe(
    'USD value, in cents, added by earlier units of this simulation request. It is not persisted. Always `0` when `evaluatedUnit` is absent.',
  ),
  operationCents: type('number.integer >= 0').describe(
    'The absolute USD value, in cents, of this operation.',
  ),
  '+': 'reject',
}).describe(
  'USD totals, in cents, for a `maxValueCents` criterion. The criterion is met when `windowCents + pendingCents + operationCents <= maxValueCents` and unmet when the sum exceeds `maxValueCents`.',
)

export type RateLimitValueUsage = typeof RateLimitValueUsageSchema.infer

export const RateLimitUsageSchema = type(type(RateLimitCountUsageSchema).and({ type: "'count'" }))
  .or(type(RateLimitValueUsageSchema).and({ type: "'value'" }))
  .describe(
    'The usage totals the criterion compared, discriminated by `type`: `count` when the criterion sets `maxCount`, `value` when it sets `maxValueCents`.',
  )

export type RateLimitUsage = typeof RateLimitUsageSchema.infer

export const RateLimitingObservationSchema = type({
  type: type("'rateLimiting'").describe('The criterion type.'),
  scope: type("'project' | 'end_user'").describe(
    'Whose operations the counter totals. `project` counts operations of every account in the project, not only the account in the request. `end_user` counts operations of the end user in the request.',
  ),
  usage: RateLimitUsageSchema,
  '+': 'reject',
}).describe(
  'The rate-limit usage a `rateLimiting` criterion compared, read without being consumed. The criterion is met when the projected usage stays within the limit and unmet when it exceeds the limit. Totals can change before a real call.',
)

export type RateLimitingObservation = typeof RateLimitingObservationSchema.infer

export const PolicyCriterionObservationSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(EthValueObservationSchema).and({ type: "'ethValue'" }),
                                ).or(
                                  type(EvmAddressObservationSchema).and({ type: "'evmAddress'" }),
                                ),
                              ).or(type(EvmNetworkObservationSchema).and({ type: "'evmNetwork'" })),
                            ).or(type(EvmDataObservationSchema).and({ type: "'evmData'" })),
                          ).or(type(EvmMessageObservationSchema).and({ type: "'evmMessage'" })),
                        ).or(
                          type(EvmTypedDataFieldObservationSchema).and({
                            type: "'evmTypedDataField'",
                          }),
                        ),
                      ).or(
                        type(EvmTypedDataVerifyingContractObservationSchema).and({
                          type: "'evmTypedDataVerifyingContract'",
                        }),
                      ),
                    ).or(type(NetUSDChangeObservationSchema).and({ type: "'netUSDChange'" })),
                  ).or(type(SolAddressObservationSchema).and({ type: "'solAddress'" })),
                ).or(type(SolValueObservationSchema).and({ type: "'solValue'" })),
              ).or(type(SplAddressObservationSchema).and({ type: "'splAddress'" })),
            ).or(type(SplValueObservationSchema).and({ type: "'splValue'" })),
          ).or(type(MintAddressObservationSchema).and({ type: "'mintAddress'" })),
        ).or(type(SolDataObservationSchema).and({ type: "'solData'" })),
      ).or(type(SolMessageObservationSchema).and({ type: "'solMessage'" })),
    ).or(type(ProgramIdObservationSchema).and({ type: "'programId'" })),
  ).or(type(SolNetworkObservationSchema).and({ type: "'solNetwork'" })),
)
  .or(type(RateLimitingObservationSchema).and({ type: "'rateLimiting'" }))
  .describe(
    "The value taken from the operation that a criterion was compared against, discriminated by the criterion's `type`. Amounts use the criterion's units: integer strings of base units (wei, lamports, or token atomic units) and USD in integer cents, so a unit mistake in a rule shows as a difference in magnitude. A field is omitted when the operation has no such value; each field says when that happens.\nValues come only from the request, the prepared user operation it names, transaction simulation, and the rate-limit counters the criterion reads. These are never returned: signatures, raw transaction bytes, calldata or instruction data beyond the decoded selector, instruction and arguments, the operations or accounts that make up a rate-limit total, and simulation results other than the net USD change. A string longer than its `maxLength` is cut to its first `maxLength` characters and marked `truncated: true`.",
  )

export type PolicyCriterionObservation = typeof PolicyCriterionObservationSchema.infer

export const MatchedPolicyRuleSchema = type({
  policy: EvaluatedPolicySchema,
  ruleIndex: type('number.integer >= 0').describe("Zero-based index into the policy's `rules`."),
  rule: RuleSchema.describe(
    'The full rule as defined at the evaluated policy version (`policy.updatedAt`).',
  ),
  'observations?': type(PolicyCriterionObservationSchema)
    .array()
    .describe(
      'The value each criterion was compared against, index-aligned with `rule.criteria`: `observations[i]` belongs to `rule.criteria[i]` and has the same `type`. Either every criterion has an entry or the field is omitted. Empty when the rule has no criteria.',
    ),
}).describe('The rule whose action decided the evaluation.')

export type MatchedPolicyRule = typeof MatchedPolicyRuleSchema.infer

export const PolicyCriterionSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(type(EthValueCriterionSchema).and({ type: "'ethValue'" })).or(
                                type(EvmAddressCriterionSchema).and({ type: "'evmAddress'" }),
                              ),
                            ).or(type(EvmNetworkCriterionSchema).and({ type: "'evmNetwork'" })),
                          ).or(type(EvmDataCriterionSchema).and({ type: "'evmData'" })),
                        ).or(type(EvmMessageCriterionSchema).and({ type: "'evmMessage'" })),
                      ).or(
                        type(SignEvmTypedDataFieldCriterionSchema).and({
                          type: "'evmTypedDataField'",
                        }),
                      ),
                    ).or(
                      type(SignEvmTypedDataVerifyingContractCriterionSchema).and({
                        type: "'evmTypedDataVerifyingContract'",
                      }),
                    ),
                  ).or(type(NetUSDChangeCriterionSchema).and({ type: "'netUSDChange'" })),
                ).or(type(SolAddressCriterionSchema).and({ type: "'solAddress'" })),
              ).or(type(SolValueCriterionSchema).and({ type: "'solValue'" })),
            ).or(type(SplAddressCriterionSchema).and({ type: "'splAddress'" })),
          ).or(type(SplValueCriterionSchema).and({ type: "'splValue'" })),
        ).or(type(MintAddressCriterionSchema).and({ type: "'mintAddress'" })),
      ).or(type(SolDataCriterionSchema).and({ type: "'solData'" })),
    ).or(type(SolMessageCriterionSchema).and({ type: "'solMessage'" })),
  ).or(type(ProgramIdCriterionSchema).and({ type: "'programId'" })),
)
  .or(type(SolNetworkCriterionSchema).and({ type: "'solNetwork'" }))
  .describe('The unmet criterion, exactly as defined in the rule, discriminated by `type`.')

export type PolicyCriterion = typeof PolicyCriterionSchema.infer

export const UnmatchedPolicyRuleSchema = type({
  policy: EvaluatedPolicySchema,
  ruleIndex: type('number.integer >= 0').describe("Zero-based index into the policy's `rules`."),
  criterionIndex: type('number.integer >= 0').describe(
    "Zero-based index into the rule's `criteria` of the first unmet criterion.",
  ),
  criterion: PolicyCriterionSchema,
  'observed?': PolicyCriterionObservationSchema,
}).describe(
  'A rule that targeted the operation but did not match. Criteria are evaluated in order and evaluation stops at the first unmet one, so later criteria were not evaluated. `observed` is present when the service captured the value `criterion` was compared against.',
)

export type UnmatchedPolicyRule = typeof UnmatchedPolicyRuleSchema.infer

export const EvaluatedUnitSchema = type({
  index: type('number.integer >= 0').describe(
    "Zero-based index of the unit. For user operations, this is the index into the operation's `calls`.",
  ),
  count: type('number.integer >= 2').describe('The number of units the operation was split into.'),
  'address?': type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The Solana signing account of the unit. Omitted for user operations.'),
  '+': 'reject',
}).describe(
  'The unit this result describes. Present only when the operation was evaluated as more than one unit: one unit per call for user operations, and one unit per signing account for Solana transactions. Each unit is evaluated against the policies separately, and `matchedRule`, `unmatchedRules`, `evaluatedPolicies`, and every observed value describe this unit only. When `action` is `reject`, this is the first unit that was rejected. When `action` is `accept`, every unit was accepted and this is the last one.',
)

export type EvaluatedUnit = typeof EvaluatedUnitSchema.infer

export const PolicySimulationResultSchema = type({
  action: type("'accept' | 'reject'").describe(
    'Whether the real operation would be accepted or rejected.',
  ),
  reason: type(
    "'rule_accepted' | 'rule_rejected' | 'no_rule_matched' | 'no_rule_for_operation'",
  ).describe(
    'Why the operation got its `action`. Each value implies exactly one `action`.\nWithin a policy, a matching `reject` rule overrides any matching `accept` rule, regardless of rule order.\nWith `accept`: `rule_accepted` means `matchedRule` matched all of its criteria, its action is `accept`, and no `reject` rule in the same policy matched. `no_rule_for_operation` means no rule targeted the operation, so it was accepted by default.\nWith `reject`: `rule_rejected` means `matchedRule` matched all of its criteria and its action is `reject`, so the rejection is caused by the entire rule. `no_rule_matched` means at least one rule targeted the operation but none matched, so it was rejected by default; `unmatchedRules` shows the criterion that disqualified each one.',
  ),
  'matchedRule?': MatchedPolicyRuleSchema,
  unmatchedRules: type(UnmatchedPolicyRuleSchema)
    .array()
    .describe(
      'Rules targeting the operation that were evaluated and did not match. Within a policy, `reject` rules are evaluated before `accept` rules, and evaluation stops at `matchedRule`. Rules that were not evaluated are omitted. When there is no `matchedRule`, every rule that targeted the operation appears here. Among matching rules with the same action, the first in policy order is `matchedRule`.',
    ),
  evaluatedPolicies: type(EvaluatedPolicySchema)
    .array()
    .describe(
      'Policies iterated, in order: the project policy, then the account policy. Evaluation stops at the policy containing `matchedRule`. End-user operations consult only the project policy.',
    ),
  'evaluatedUnit?': EvaluatedUnitSchema,
}).describe(
  'The action the real operation would take and why. `matchedRule` is present exactly when `reason` is `rule_accepted` or `rule_rejected`.',
)

export type PolicySimulationResult = typeof PolicySimulationResultSchema.infer

export const PausePolicyRequestSchema = type({
  'resumeAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
  ),
})

export type PausePolicyRequest = typeof PausePolicyRequestSchema.infer

export const SolanaAccountSchema = type({
  address: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe('The base58 encoded Solana address.'),
  'name?': type('string')
    .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
    .describe(
      "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Solana accounts in the developer's CDP Project.",
    ),
  'policies?': type(
    type('string').and(
      /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
    ),
  )
    .array()
    .describe(
      'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
    ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO 8601 UTC timestamp at which the account was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO 8601 UTC timestamp at which the account was last updated.'),
})

export type SolanaAccount = typeof SolanaAccountSchema.infer

export const ListSolanaTokenBalancesNetworkSchema = type("'solana' | 'solana-devnet'").describe(
  'The name of the supported Solana networks in human-readable format.',
)

export type ListSolanaTokenBalancesNetwork = typeof ListSolanaTokenBalancesNetworkSchema.infer

export const SolanaTokenAmountSchema = type({
  amount: type('string')
    .and(/^[0-9]+$/)
    .describe(
      "The amount is denominated in the smallest indivisible unit of the token. For SOL, the smallest indivisible unit is lamports (10^-9 SOL). For SPL tokens, the smallest unit is defined by the token's decimals configuration.",
    ),
  decimals: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- For native SOL, `decimals` is 9 (1 SOL = 10^9 lamports). - For SPL tokens, `decimals` is defined in the token's mint configuration.",
    ),
}).describe('Amount of a given Solana token.')

export type SolanaTokenAmount = typeof SolanaTokenAmountSchema.infer

export const SolanaTokenSchema = type({
  'symbol?': type('string').describe(
    'The symbol of this token (ex: SOL, USDC, RAY).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor the native SOL token, this symbol is "SOL". For SPL tokens, this symbol is defined in the token\'s metadata.\nNot all tokens have a symbol. This field will only be populated when the token has metadata available.',
  ),
  'name?': type('string').describe(
    'The name of this token (ex: "Solana", "USD Coin", "Raydium").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor the native SOL token, this name is "Solana". For SPL tokens, this name is defined in the token\'s metadata.\nNot all tokens have a name. This field will only be populated when the token has metadata available.',
  ),
  mintAddress: type('string')
    .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
    .describe(
      'The mint address of the token.\nFor native SOL, the mint address is `So11111111111111111111111111111111111111111`. For SPL tokens, this is the mint address where the token is defined.',
    ),
}).describe(
  'General information about a Solana token. Includes the mint address, and other identifying information.',
)

export type SolanaToken = typeof SolanaTokenSchema.infer

export const SolanaTokenBalanceSchema = type({
  amount: SolanaTokenAmountSchema,
  token: SolanaTokenSchema,
})

export type SolanaTokenBalance = typeof SolanaTokenBalanceSchema.infer

export const OnchainDataQuerySchema = type({
  sql: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
    .describe('SQL query to execute against the indexed blockchain data.'),
  'cache?': type({
    'maxAgeMs?': type('number.integer >= 500 & number.integer <= 900000').describe(
      'The maximum tolerable staleness of the query result cache in milliseconds. If a previous execution result of an identical query is older than this age, the query will be re-executed. If the data is less than this age, the result will be returned from cache.',
    ),
  }).describe(
    'Enables control over how often queries need to be fully re-executed on the backing store.\nThis can be useful in scenarios where API calls might be made frequently, API latency is critical, and some freshness lag (ex: 750ms, 2s, 5s) is tolerable.\nBy default, each query result is returned from cache so long as the result is from an identical query and less than 500ms old. This freshness tolerance can be modified upwards, to a maximum of 900000ms (i.e. 900s, 15m).\n',
  ),
}).describe('Request to execute a SQL query against indexed blockchain data.')

export type OnchainDataQuery = typeof OnchainDataQuerySchema.infer

export const OnchainDataResultSchema = type({
  'result?': type(type('unknown').describe('Row data with column names as keys.'))
    .array()
    .describe('Query result as an array of objects representing rows.'),
  'schema?': type({
    'columns?': type(
      type({
        'name?': type('string').describe('Column name.'),
        'type?': type
          .enumerated(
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
          )
          .describe('Column data type (ClickHouse types).'),
      }),
    )
      .array()
      .describe('Column definitions.'),
  }).describe(
    'Schema information for the query result. This is a derived schema from the query result, so types may not match the underlying table.\n',
  ),
  'metadata?': type({
    'cached?': type('boolean').describe(
      'Whether the result was served from the query result cache.',
    ),
    'executionTimestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the query result was executed against the backing store in RFC 3339 format.'),
    'executionTimeMs?': type('number.integer').describe('Query execution time in milliseconds.'),
    'rowCount?': type('number.integer').describe('Number of rows returned.'),
  }).describe('Metadata about query execution.'),
}).describe('Result of executing a SQL query.')

export type OnchainDataResult = typeof OnchainDataResultSchema.infer

export const OnchainDataColumnSchemaSchema = type({
  'name?': type('string').describe('Column name.'),
  'type?': type('string').describe('Column data type.'),
  'nullable?': type('boolean').describe('Whether this column can contain NULL values.'),
  'description?': DescriptionSchema.describe('Human-readable description of the column.'),
  'indexOrder?': type('number.integer').describe(
    'The order of the column in the index. A lower number means the column is more important for the index and should be first in the query.',
  ),
}).describe('Schema definition for a table column.')

export type OnchainDataColumnSchema = typeof OnchainDataColumnSchemaSchema.infer

export const OnchainDataTableSchemaSchema = type({
  'database?': type('string').describe('The blockchain network database this table belongs to.'),
  'table?': type('string').describe('Table name.'),
  'columns?': type(OnchainDataColumnSchemaSchema)
    .array()
    .describe('Column definitions for this table.'),
}).describe('Schema definition for a data table.')

export type OnchainDataTableSchema = typeof OnchainDataTableSchemaSchema.infer

export const OnchainDataSchemaResponseSchema = type({
  'tables?': type(OnchainDataTableSchemaSchema).array().describe('List of available tables.'),
}).describe('Schema information for available blockchain data tables.')

export type OnchainDataSchemaResponse = typeof OnchainDataSchemaResponseSchema.infer

export const AccountTokenAddressesResponseSchema = type({
  'accountAddress?': type('string').describe('The account address that was queried.'),
  'tokenAddresses?': type(
    type('string')
      .and(/^0x[0-9a-fA-F]{40}$/)
      .describe('Token contract address.'),
  )
    .array()
    .describe('List of token contract addresses that the account has received.'),
  'totalCount?': type('number.integer >= 0').describe(
    'Total number of unique token addresses discovered.',
  ),
}).describe('Response containing token addresses that an account has received.')

export type AccountTokenAddressesResponse = typeof AccountTokenAddressesResponseSchema.infer

export const OnchainActivityWebhookResponseLabelsSchema = type({
  network: type("'base-mainnet' | 'base-sepolia'").describe('Blockchain network being monitored.'),
  contract_address: type('string').describe('Smart contract address being monitored.'),
  'event_name?': type('string').describe('Decoded contract event name being matched.'),
  'event_signature?': type('string').describe('Canonical event signature being matched.'),
  'transaction_from?': type('string').describe('Transaction sender address being matched.'),
  'transaction_to?': type('string').describe('Transaction recipient address being matched.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        !new RegExp('^params\\.').test(key) ||
        type('string').describe('Event parameter value being matched.').allows(value),
    ),
  )
  .narrow((data) =>
    Object.keys(data).every(
      (key) =>
        [
          'network',
          'contract_address',
          'event_name',
          'event_signature',
          'transaction_from',
          'transaction_to',
        ].includes(key) || new RegExp('^params\\.').test(key),
    ),
  )
  .describe('Effective labels returned for `onchain.activity.detected` subscriptions.')

export type OnchainActivityWebhookResponseLabels =
  typeof OnchainActivityWebhookResponseLabelsSchema.infer

export const WalletActivityDetectedWebhookResponseLabelsSchema = type('unknown | unknown').describe(
  'Effective labels returned for `wallet.activity.detected` subscriptions.',
)

export type WalletActivityDetectedWebhookResponseLabels =
  typeof WalletActivityDetectedWebhookResponseLabelsSchema.infer

export const WalletActivityMultiWebhookResponseLabelsSchema = type({
  network: type("'base-mainnet' | 'base-sepolia'").describe('Blockchain network being monitored.'),
  wallet_addresses: type('string').describe(
    'Comma-separated EVM wallet addresses being monitored.',
  ),
  '+': 'reject',
}).describe('Effective labels returned for `wallet.activity.multi` subscriptions.')

export type WalletActivityMultiWebhookResponseLabels =
  typeof WalletActivityMultiWebhookResponseLabelsSchema.infer

export const HealthServiceSchema = type("'payments_acceptance' | 'webhooks'").describe(
  'A CDP service whose health and maintenance status are tracked here.',
)

export type HealthService = typeof HealthServiceSchema.infer

export const HealthWebhookResponseLabelsSchema = type({
  service: HealthServiceSchema.describe('Service whose health events are delivered.'),
  '+': 'reject',
}).describe('Effective labels returned for `health.*` subscriptions.')

export type HealthWebhookResponseLabels = typeof HealthWebhookResponseLabelsSchema.infer

export const EntityWebhookResponseLabelsSchema = type({
  entity: type('string').describe('Authenticated entity that owns the subscription.'),
  '+': 'reject',
}).describe('Server-injected labels returned for entity-scoped subscriptions.')

export type EntityWebhookResponseLabels = typeof EntityWebhookResponseLabelsSchema.infer

export const UserWebhookResponseLabelsSchema = type({
  user_uuid: type('string').describe('Authenticated user whose events are delivered.'),
  sandbox: type("'true' | 'false'").describe(
    'Stringified boolean indicating whether the subscription receives sandbox user events.',
  ),
  '+': 'reject',
}).describe(
  'Labels returned for user-scoped subscriptions, including the server-injected user UUID.',
)

export type UserWebhookResponseLabels = typeof UserWebhookResponseLabelsSchema.infer

export const ProjectWebhookResponseLabelsSchema = type({
  project: type('string').describe('Authenticated project that owns the subscription.'),
  '+': 'reject',
}).describe('Server-injected labels returned for project-scoped subscriptions.')

export type ProjectWebhookResponseLabels = typeof ProjectWebhookResponseLabelsSchema.infer

export const WebhookDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'A human-readable description of the webhook subscription.\nMust be at most 100 characters.\n',
  )

export type WebhookDescription = typeof WebhookDescriptionSchema.infer

export const EventTypeSchema = type
  .enumerated(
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
  )
  .describe(
    'A webhook event type identifier following dot-separated format:\n`<domain>.<entity>.<verb>` (e.g., "onchain.activity.detected").\n',
  )

export type EventType = typeof EventTypeSchema.infer

export const WebhookTargetSchema = type({
  url: UrlSchema.describe(
    "The webhook URL to deliver events to.\n\nMust be a publicly accessible HTTPS URL that responds to HEAD requests with a 200 status code.\n\nIf the URL is not publicly accessible or doesn't respond to HEAD requests with a 200 status code, the URL will be rejected with a 400.\n",
  ),
  'headers?': type({ '[string]': 'string' }).describe(
    'Additional headers to include in webhook requests.',
  ),
}).describe(
  'Target configuration for webhook delivery.\nSpecifies the destination URL and any custom headers to include in webhook requests.\n',
)

export type WebhookTarget = typeof WebhookTargetSchema.infer

export const WebhookResponseLabelsSchema = type({ '[string]': 'string' }).describe(
  'Effective filters stored on the webhook subscription. The response includes\nclient-supplied labels plus labels defaulted or injected by the server.\n\n* `onchain.activity.detected`, `wallet.activity.detected`, and `wallet.activity.multi`\n  include `network`. It defaults to `base-mainnet` when omitted from the request.\n* `wallet.activity.multi` includes the requested comma-separated `wallet_addresses`.\n* `health.*` includes the requested `service`.\n* Project-scoped events include the authenticated `project`.\n* Entity-scoped events include the authenticated `entity`.\n* User-scoped events include the authenticated `user_uuid` and a `sandbox` value.\n',
)

export type WebhookResponseLabels = typeof WebhookResponseLabelsSchema.infer

export const WebhookSubscriptionResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the subscription was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the subscription was last updated.'),
  'description?': WebhookDescriptionSchema,
  eventTypes: type(EventTypeSchema)
    .array()
    .describe(
      'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\n',
    ),
  isEnabled: type('boolean').describe('Whether the subscription is enabled.'),
  'metadata?': type(MetadataSchema)
    .and(
      type({
        'secret?': type('string.uuid').describe(
          'Use the root-level `secret` field instead. Maintained for backward compatibility only.',
        ),
      }),
    )
    .describe('Additional metadata for the subscription.'),
  secret: type('string.uuid').describe('Secret for webhook signature validation.'),
  subscriptionId: type('string.uuid').describe('Unique identifier for the subscription.'),
  target: WebhookTargetSchema,
  'labels?': WebhookResponseLabelsSchema,
})
  .narrow(
    (data) =>
      !type({ 'eventTypes?': 'unknown' }).allows(data) ||
      type({ labels: OnchainActivityWebhookResponseLabelsSchema }).allows(data),
  )
  .narrow((data) => type({ 'eventTypes?': 'unknown' }).allows(data) || type('unknown').allows(data))
  .describe('Response containing webhook subscription details.')

export type WebhookSubscriptionResponse = typeof WebhookSubscriptionResponseSchema.infer

export const WebhookSubscriptionListResponseSchema = type(
  type({
    subscriptions: type(WebhookSubscriptionResponseSchema)
      .array()
      .describe('The list of webhook subscriptions.'),
  }).describe('Response containing a list of webhook subscriptions.'),
).and(ListResponseSchema)

export type WebhookSubscriptionListResponse = typeof WebhookSubscriptionListResponseSchema.infer

export const OnchainActivityWebhookLabelsSchema = type({
  'network?': type("'base-mainnet' | 'base-sepolia'").describe('Blockchain network to monitor.'),
  contract_address: type('string').describe('Smart contract address to monitor.'),
  'event_name?': type('string').describe('Decoded contract event name to match.'),
  'event_signature?': type('string').describe('Canonical event signature to match.'),
  'transaction_from?': type('string').describe('Transaction sender address to match.'),
  'transaction_to?': type('string').describe('Transaction recipient address to match.'),
})
  .narrow((data) => Object.keys(data).length <= 20)
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        !new RegExp('^params\\.').test(key) ||
        type('string').describe('Event parameter value to match.').allows(value),
    ),
  )
  .narrow((data) =>
    Object.keys(data).every(
      (key) =>
        [
          'network',
          'contract_address',
          'event_name',
          'event_signature',
          'transaction_from',
          'transaction_to',
        ].includes(key) || new RegExp('^params\\.').test(key),
    ),
  )
  .describe('Labels accepted for `onchain.activity.detected` subscriptions.')

export type OnchainActivityWebhookLabels = typeof OnchainActivityWebhookLabelsSchema.infer

export const WalletActivityDetectedWebhookLabelsSchema = type('unknown | unknown').describe(
  'Labels accepted for `wallet.activity.detected` subscriptions.',
)

export type WalletActivityDetectedWebhookLabels =
  typeof WalletActivityDetectedWebhookLabelsSchema.infer

export const WalletActivityMultiWebhookLabelsSchema = type({
  'network?': type("'base-mainnet' | 'base-sepolia'").describe('Blockchain network to monitor.'),
  wallet_addresses: type('string')
    .and(/^0x[0-9a-fA-F]{40}(,0x[0-9a-fA-F]{40})*$/)
    .narrow((data, ctx) => [...data].length >= 42 || ctx.mustBe('at least 42 characters'))
    .narrow((data, ctx) => [...data].length <= 4299 || ctx.mustBe('at most 4299 characters'))
    .describe(
      'Comma-separated EVM wallet addresses to monitor. Each address must be `0x`-prefixed and contain 40 hexadecimal characters. Maximum 100 addresses.',
    ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length <= 20)
  .describe('Labels accepted for `wallet.activity.multi` subscriptions.')

export type WalletActivityMultiWebhookLabels = typeof WalletActivityMultiWebhookLabelsSchema.infer

export const HealthWebhookLabelsSchema = type({
  service: HealthServiceSchema.describe('Service whose health events should be delivered.'),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length <= 20)
  .describe('Labels accepted for `health.*` subscriptions.')

export type HealthWebhookLabels = typeof HealthWebhookLabelsSchema.infer

export const UserWebhookLabelsSchema = type({
  'sandbox?': type("'true' | 'false'").describe(
    'Whether to receive sandbox events. Defaults to `"false"` when omitted.',
  ),
  '+': 'reject',
}).describe(
  "Labels accepted for `payment_link.*`, `invoicing.*`, and `checkout.*` subscriptions.\nOmit labels or use an empty object to receive production events by default.\nThe `sandbox` label must be supplied if you'd like to receive sandbox events.\n",
)

export type UserWebhookLabels = typeof UserWebhookLabelsSchema.infer

export const WebhookMetadataSchema = type({
  '[string]': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).describe(
  'Optional subscription metadata. Up to 10 key/value pairs may be provided. Keys and values must each contain between 1 and 50 characters.',
)

export type WebhookMetadata = typeof WebhookMetadataSchema.infer

export const WebhookRequestLabelsSchema = type({ '[string]': 'string' }).describe(
  "String-valued filters supplied when creating or updating a webhook subscription.\nThe subscription's `eventTypes` determine whether labels are required and which\nlabel keys are accepted. A subscription accepts at most 20 client-supplied labels.\n\n#### Label Behavior\n\nAn event must match ALL labels to fire to your subscription `targetURL`. When multiple labels are supplied, the event must match ALL labels to fire to your subscription `targetURL`.\n",
)

export type WebhookRequestLabels = typeof WebhookRequestLabelsSchema.infer

export const WebhookSubscriptionRequestSchema = type({
  'description?': WebhookDescriptionSchema,
  eventTypes: type(EventTypeSchema)
    .array()
    .describe(
      'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\nThe subscription will only receive events matching these types AND the label filter(s).\n',
    ),
  isEnabled: type('boolean').describe('Whether the subscription is enabled.'),
  target: WebhookTargetSchema,
  'metadata?': WebhookMetadataSchema,
  'labels?': WebhookRequestLabelsSchema,
})
  .narrow(
    (data) =>
      !type({ 'eventTypes?': 'unknown' }).allows(data) ||
      type({ labels: OnchainActivityWebhookLabelsSchema }).allows(data),
  )
  .narrow((data) => type({ 'eventTypes?': 'unknown' }).allows(data) || type('unknown').allows(data))
  .describe(
    'Request to create a new webhook subscription with support for multi-label filtering.\n',
  )

export type WebhookSubscriptionRequest = typeof WebhookSubscriptionRequestSchema.infer

export const WebhookSubscriptionUpdateRequestSchema = type({
  'description?': WebhookDescriptionSchema,
  eventTypes: type(EventTypeSchema)
    .array()
    .describe(
      'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
    ),
  isEnabled: type('boolean').describe('Whether the subscription is enabled.'),
  target: WebhookTargetSchema,
  'metadata?': WebhookMetadataSchema,
  'labels?': WebhookRequestLabelsSchema,
})
  .narrow(
    (data) =>
      !type({ 'eventTypes?': 'unknown' }).allows(data) ||
      type({ labels: OnchainActivityWebhookLabelsSchema }).allows(data),
  )
  .narrow((data) => type({ 'eventTypes?': 'unknown' }).allows(data) || type('unknown').allows(data))
  .describe('Request to update an existing webhook subscription.\n')

export type WebhookSubscriptionUpdateRequest = typeof WebhookSubscriptionUpdateRequestSchema.infer

export const WebhookEventResponseDetailSchema = type({
  'httpCode?': type('number.integer').describe('HTTP status code returned by the webhook target.'),
  'elapsedTimeMs?': type('number.integer').describe(
    'Round-trip time of the webhook delivery in milliseconds.',
  ),
  'body?': type('string').describe('Response body returned by the webhook target.'),
  'errorName?': type('string').describe(
    'Error name if the delivery failed (e.g., timeout, connection_refused).',
  ),
}).describe('Details of the HTTP response received from the webhook target.')

export type WebhookEventResponseDetail = typeof WebhookEventResponseDetailSchema.infer

export const WebhookEventResponseSchema = type({
  eventId: type('string').describe('Unique identifier for the webhook event.'),
  eventTypeName: type('string').describe(
    'The type of event that was delivered (e.g., "onchain.activity.detected").',
  ),
  status: type("'pending' | 'processing' | 'succeeded' | 'failed' | 'retrying'").describe(
    'Current delivery status of the event.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event delivery attempt was created.'),
  'succeededAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the event was successfully delivered. Only present if status is "succeeded".',
  ),
  retryCount: type('number.integer').describe('Number of delivery retry attempts so far.'),
  'response?': WebhookEventResponseDetailSchema,
}).describe('Details of a webhook event delivery attempt for a subscription.')

export type WebhookEventResponse = typeof WebhookEventResponseSchema.infer

export const WebhookEventListResponseSchema = type({
  events: type(WebhookEventResponseSchema)
    .array()
    .describe('The list of webhook event delivery attempts.'),
}).describe('Response containing a list of webhook event delivery attempts.')

export type WebhookEventListResponse = typeof WebhookEventListResponseSchema.infer

export const WebhookMatchStatusSchema = type(
  "'retrying' | 'abandoned' | 'succeeded' | 'failed'",
).describe(
  'Current state of the matched event.\n\n- `retrying`: The event is currently being retried. For when the next attempt will occur, see `nextAttemptAt`.\n- `abandoned`: The event was abandoned. This means the subscription was disabled during the retry lifecycle.\n- `succeeded`: The event was successfully delivered to the `target` URL.\n- `failed`: The event delivery failed due to reaching the maximum number of retry attempts or other non-retryable failure such as a subscription misconfiguration.',
)

export type WebhookMatchStatus = typeof WebhookMatchStatusSchema.infer

export const WebhookDeliveryAttemptSchema = type({
  result: type("'success' | 'retryable_failure' | 'permanent_failure'").describe(
    'Outcome of the delivery attempt. The `result` indicates what the webhook system will do next.\n\n- `success`: The delivery succeeded.\n- `retryable_failure`: The delivery encountered a failure that is retryable, such as a timeout, 4xx or 5xx status code, or a transient connection error.\n- `permanent_failure`: The delivery encountered a non-retryable failure, such as a subscription configuration error or a disabled subscription. It will not be retried.\n',
  ),
  'errorMessage?': type('string').describe('Error message describing the failure, when available.'),
  attemptedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this delivery was attempted.'),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP status code returned by the webhook target. This is helpful for debugging delivery attempt errors.\n\nThis value is only supplied if there was a completed outgoing request to the `target` URL and a valid HTTP response was received.\n\nIf the delivery attempt experienced a network error, subscription configuration error, or other error that prevented a status code from being received, this field is omitted.\n',
  ),
  attemptNumber: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'Monotonically increasing attempt number for this matched event. The initial attempt is 1.\n\nA replayed match will have the same `eventId`, a new `matchId`, and a reset `attemptNumber` to 1.\n',
  ),
  'requestHeaders?': type(
    type({
      name: type('string').describe('Name of the header.'),
      value: type('string').describe(
        'Header value. User-supplied headers are always redacted. System-supplied headers are redacted only when sensitive.\n',
      ),
    }),
  )
    .array()
    .describe(
      "Redacted list of headers sent in the request to the `target` URL.\n\nThis list contains both:\n  * The list of headers supplied by the user in the subscription's `headers` field (redacted).\n  * The headers added by the system, such as `Content-Type`, `X-Webhook-Auth`, etc.\n",
    ),
  'targetUrl?': type('string').describe('URL of the webhook target.'),
}).describe('Outcome and timing of a single webhook delivery attempt.')

export type WebhookDeliveryAttempt = typeof WebhookDeliveryAttemptSchema.infer

export const WebhookMatchResponseSchema = type({
  eventId: type('string.uuid').describe('Unique identifier for the webhook event.'),
  matchId: type('string.uuid').describe('Unique identifier for the webhook match.'),
  subscriptionId: type('string.uuid').describe('Unique identifier for the webhook subscription.'),
  eventType: type('string').describe(
    'The type of event that was delivered (e.g., "onchain.activity.detected").',
  ),
  status: WebhookMatchStatusSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the underlying event was processed by the webhook system.\n\nIf an event is replayed, a new `createdAt` will be recorded at the time of replay.',
  ),
  occurredAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the underlying event actually occurred.\n\nThis is different from `createdAt`, which is the timestamp the event reached the webhook system and matched the subscription.\n\nIf an event is replayed, the `occurredAt` timestamp will remain the same.',
  ),
  'succeededAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the matched event was successfully delivered to the `target` URL. Only present if `status` is `succeeded`.',
  ),
  attemptCount: type('number.integer').describe(
    'Number of delivery attempts so far.\n\nIncludes the initial attempt and all retry attempts.',
  ),
  'payload?': type({}).describe('The payload of the event.'),
  'latestAttempt?': WebhookDeliveryAttemptSchema,
  'nextAttemptAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Timestamp when the matched event will be retried. Only supplied if the matched event's `status` is `retrying`.",
  ),
}).describe('Details of an event that matched a webhook subscription.')

export type WebhookMatchResponse = typeof WebhookMatchResponseSchema.infer

export const WebhookMatchListResponseSchema = type(
  type({
    matches: type(WebhookMatchResponseSchema)
      .array()
      .describe(
        'The list of webhook events that match the `subscriptionId` specified.\n\nEvents are sorted by `createdAt` in descending order (most recent first).',
      ),
  }),
)
  .and(ListResponseSchema)
  .describe(
    'Response containing a list of webhook events that match the `subscriptionId` specified.',
  )

export type WebhookMatchListResponse = typeof WebhookMatchListResponseSchema.infer

export const WebhookDeliveryResponseSchema = type({
  deliveryId: type('string').describe('Unique identifier for this delivery attempt.'),
  matchId: type('string.uuid').describe('Unique identifier for the webhook match.'),
  eventId: type('string.uuid').describe('Unique identifier for the matched webhook event.'),
  subscriptionId: type('string.uuid').describe('Unique identifier for the webhook subscription.'),
  attempt: WebhookDeliveryAttemptSchema,
}).describe('Details of a single webhook delivery attempt for an event and subscription.')

export type WebhookDeliveryResponse = typeof WebhookDeliveryResponseSchema.infer

export const WebhookDeliveryListResponseSchema = type(
  type({
    deliveries: type(WebhookDeliveryResponseSchema)
      .array()
      .describe(
        'The webhook delivery attempts, ordered by attemptedAt in descending order (most recent first).',
      ),
  }),
)
  .and(ListResponseSchema)
  .describe('Response containing a paginated list of webhook delivery attempts.')

export type WebhookDeliveryListResponse = typeof WebhookDeliveryListResponseSchema.infer

export const X402VerifyInvalidReasonSchema = type
  .enumerated(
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
  )
  .describe('The reason the payment is invalid on the x402 protocol.')

export type X402VerifyInvalidReason = typeof X402VerifyInvalidReasonSchema.infer

export const X402VerifyPaymentRejectionSchema = type({
  isValid: type('boolean').describe('Indicates whether the payment is valid.'),
  invalidReason: X402VerifyInvalidReasonSchema,
  'invalidMessage?': type('string').describe('The message describing the invalid reason.'),
  'payer?': BlockchainAddressSchema.describe(
    'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
  ),
}).describe('The result when x402 payment verification fails.')

export type X402VerifyPaymentRejection = typeof X402VerifyPaymentRejectionSchema.infer

export const X402SettleErrorReasonSchema = type
  .enumerated(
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
  )
  .describe('The reason the payment settlement errored on the x402 protocol.')

export type X402SettleErrorReason = typeof X402SettleErrorReasonSchema.infer

export const X402SettlePaymentRejectionSchema = type({
  success: type('boolean').describe('Indicates whether the payment settlement is successful.'),
  errorReason: X402SettleErrorReasonSchema,
  'errorMessage?': type('string').describe('The message describing the error reason.'),
  'payer?': BlockchainAddressSchema.describe(
    'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
  ),
  'transaction?': type('string')
    .and(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
    .describe(
      'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.\nPopulated even though `success` is `false` when `errorReason` is `settlement_pending`: the transaction broadcast successfully but its receipt could not be retrieved, so the hash is returned for the caller to reconcile before retrying.',
    ),
  'network?': type('string').describe('The network where the settlement occurred.'),
}).describe('The result when x402 payment settlement fails.')

export type X402SettlePaymentRejection = typeof X402SettlePaymentRejectionSchema.infer

export const X402SupportedPaymentKindSchema = type({
  x402Version: X402VersionSchema,
  scheme: type("'exact' | 'upto' | 'batch-settlement'").describe(
    'The scheme of the payment protocol.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
  ),
  network: type(
    "'base-sepolia' | 'base' | 'solana-devnet' | 'solana' | 'eip155:8453' | 'eip155:84532' | 'eip155:137' | 'eip155:42161' | 'eip155:143' | 'eip155:480' | 'eip155:4801' | 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp' | 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'",
  ).describe(
    'The network of the blockchain. The format corresponds to the `x402Version` of the enclosing `x402SupportedPaymentKind`: v1 uses human-readable names (see `X402V1Network`); v2 uses CAIP-2 chain IDs (see `X402V2Network`).',
  ),
  'extra?': type('unknown').describe(
    'The optional additional scheme-specific payment info.\nCommon scheme-specific fields:\n  - `exact` on Solana: `feePayer` (the base58-encoded Solana address that pays transaction fees) and `transactionVersions` (the Solana transaction message versions the facilitator settles, as JSON numbers; currently `[0]`, version 0).\n  - `upto` on EVM: `facilitatorAddress` — the EVM address of the facilitator that the client must bind into the Permit2 witness when constructing the payment payload.\n  - `batch-settlement` on EVM: `receiverAuthorizer` (the EVM address authorized to sign claim batches) and `delegatedRefund` (`true` when cooperative refunds are bound to the authenticated caller).',
  ),
}).describe(
  'The supported payment kind for the x402 protocol. A kind is comprised of a scheme and a network, which together uniquely identify a way to move money on the x402 protocol. For more details, please see [x402 Schemes](https://github.com/coinbase/x402?tab=readme-ov-file#schemes).',
)

export type X402SupportedPaymentKind = typeof X402SupportedPaymentKindSchema.infer

export const X402ResourceQualitySchema = type({
  'l30DaysTotalCalls?': type('number.integer').describe(
    'Total number of paid calls to a resource in the last 30 days.',
  ),
  'l30DaysUniquePayers?': type('number.integer').describe(
    'Number of unique payers to a resource in the last 30 days.',
  ),
  'lastCalledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the most recent paid call to a resource.'),
}).describe('Quality metrics for a discovered x402 resource.')

export type X402ResourceQuality = typeof X402ResourceQualitySchema.infer

export const X402DiscoveryResourceSchema = type({
  resource: type('string').describe('The URL of the resource.'),
  'description?': type('string').describe('A human-readable description of the resource.'),
  type: type("'http' | 'mcp'").describe('Communication protocol (e.g., "http", "mcp").'),
  x402Version: X402VersionSchema,
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last update.'),
  'accepts?': type(X402PaymentRequirementsSchema)
    .array()
    .describe('Payment requirements accepted by the resource.'),
  'extensions?': type('unknown').describe(
    'Map of x402 protocol extensions supported by the resource, keyed by extension name.',
  ),
  'quality?': X402ResourceQualitySchema,
  'serviceName?': type('string').describe(
    'Display name of the service this resource belongs to. This is a free-form\nlabel for grouping and presentation only — it is not a stable identifier, and two resources\nsharing the same `serviceName` are not guaranteed to belong to the same logical service.\n',
  ),
  'tags?': type('string[]').describe(
    'Low-cardinality string labels associated with the resource for client-side\nfiltering and display. Values are free-form (no controlled vocabulary) and case-sensitive.\nOrder is not significant and duplicates are not expected.\n',
  ),
  'bundleSlugs?': type(
    type(
      type('string')
        .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    ).array(),
  )
    .and(type('unknown[] <= 50'))
    .describe(
      'Slugs of the curated x402 bundles this resource belongs to. A bundle is an ordered, named grouping of curated resources covering a common agent workflow. Present only for Coinbase-curated resources (`curated: true`); omitted when the resource is not curated or is not a member of any bundle.',
    ),
  'iconUrl?': UrlSchema.describe(
    'URL of a square icon representing the service this resource belongs to. Distinct from a\nbrand logo: this is intended for compact, list-view rendering (favicon-style) and is\nnormalized to a square aspect ratio at ingestion. The image is moderated and re-hosted by\nCoinbase, so the URL is stable and safe to render directly in clients. Omitted when the\nprovider did not supply an icon, when the supplied icon failed moderation, or when image\nprocessing was unavailable at ingestion time.\n',
  ),
  'curated?': type('boolean').describe(
    'Whether this resource is a Coinbase-curated endpoint. Curated endpoints have passed the\npartner-admission and verification bar and surface higher in search and listing results.\nOmitted (treated as `false`) when the resource is not curated.\n',
  ),
  'skillUrl?': UrlSchema.describe(
    'URL of the SKILL.md document describing how to use this resource. Omitted when the resource\nhas no associated skill document.\n',
  ),
}).describe(
  "A single discovered x402 resource. Its fields come from three sources:\n\n- **x402 protocol** — negotiated from the resource's payment-required response: `resource`,\n  `type`, `x402Version`, `accepts`, `extensions`.\n- **Provider-supplied** — metadata published by the resource owner: `description`,\n  `serviceName`, `tags`.\n- **Coinbase-derived** — added during ingestion and curation: `iconUrl`, `quality`,\n  `lastUpdated`, and (for Coinbase-curated endpoints only) `curated`, `skillUrl` (a\n  Coinbase-authored SKILL.md), and `bundleSlugs`.\n",
)

export type X402DiscoveryResource = typeof X402DiscoveryResourceSchema.infer

export const X402DiscoveryResourcesResponseSchema = type({
  x402Version: X402VersionSchema,
  items: type(X402DiscoveryResourceSchema).array().describe('List of discovered x402 resources.'),
  pagination: type({
    'limit?': type('number.integer').describe(
      'The number of discovered x402 resources to return per page.',
    ),
    'offset?': type('number.integer').describe(
      'The offset of the first discovered x402 resource to return.',
    ),
    'total?': type('number.integer').describe('The total number of discovered x402 resources.'),
  }).describe('Pagination information for the response.'),
}).describe('Response containing discovered x402 resources.')

export type X402DiscoveryResourcesResponse = typeof X402DiscoveryResourcesResponseSchema.infer

export const X402DiscoveryMerchantResponseSchema = type({
  x402Version: X402VersionSchema,
  payTo: BlockchainAddressSchema,
  resources: type(X402DiscoveryResourceSchema)
    .array()
    .describe(
      "List of discovered x402 resources associated with the merchant's payTo address. This list is empty when no active resources are found.",
    ),
  pagination: type({
    'limit?': type('number.integer').describe('The number of resources returned per page.'),
    'offset?': type('number.integer').describe('The offset of the first resource returned.'),
    'total?': type('number.integer').describe(
      "The total number of resources associated with the merchant's payTo address.",
    ),
  }).describe('Pagination information for the response.'),
}).describe(
  'Response containing x402 resources associated with a merchant payment address. The resources list is empty when no active resources are found.',
)

export type X402DiscoveryMerchantResponse = typeof X402DiscoveryMerchantResponseSchema.infer

export const X402SearchResourcesResponseSchema = type({
  resources: type(X402DiscoveryResourceSchema)
    .array()
    .describe('List of x402 resources matching the search query and filters.'),
  partialResults: type('boolean').describe(
    'Indicates whether the result set was truncated because there were more results than the requested limit.',
  ),
  'searchMethod?': type("'text' | 'vector' | 'hybrid'").describe(
    'The search method used to retrieve the results (e.g., "text", "vector", "hybrid").',
  ),
  x402Version: X402VersionSchema,
}).describe('Response from a search for x402 resources.')

export type X402SearchResourcesResponse = typeof X402SearchResourcesResponseSchema.infer

export const X402McpRequestSchema = type({
  jsonrpc: type("'2.0'").describe('JSON-RPC version, must be "2.0".'),
  'id?': type('string | number.integer').describe('Request identifier.'),
  method: type('string').describe('The MCP method to invoke.'),
  'params?': type('unknown').describe('Optional parameters for the method.'),
}).describe('A JSON-RPC 2.0 request for the Model Context Protocol.')

export type X402McpRequest = typeof X402McpRequestSchema.infer

export const X402McpErrorSchema = type({
  code: type('number.integer').describe('Error code.'),
  message: type('string').describe('Error message.'),
  'data?': type('unknown').describe('Additional error data.'),
}).describe('JSON-RPC 2.0 error object.')

export type X402McpError = typeof X402McpErrorSchema.infer

export const X402McpResponseSchema = type({
  jsonrpc: type("'2.0'").describe('JSON-RPC version.'),
  'id?': type('string | number.integer | null').describe(
    'Request identifier (matches the request ID, null for notifications).',
  ),
  'result?': type('unknown').describe('The result of the method call (present on success).'),
  'error?': X402McpErrorSchema,
}).describe('A JSON-RPC 2.0 response for the Model Context Protocol.')

export type X402McpResponse = typeof X402McpResponseSchema.infer

export const X402BundleSchema = type({
  slug: type('string')
    .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The stable, unique, URL-safe identifier for the bundle. Used as the path segment in `GET /v2/x402/discovery/bundles/{bundleSlug}`.',
    ),
  name: type('string').describe('The human-readable display name of the bundle.'),
  'description?': type('string').describe(
    'A human-readable description of the workflow the bundle covers.',
  ),
}).describe(
  'A curated workflow bundle: an ordered, named grouping of curated x402 resources that together cover a common agent workflow. This metadata shape is returned by the bundle list endpoint; the per-bundle detail endpoint additionally returns the joined member resources.',
)

export type X402Bundle = typeof X402BundleSchema.infer

export const X402BundlesResponseSchema = type({
  bundles: type(type(X402BundleSchema).array())
    .and(type('unknown[] <= 50'))
    .describe(
      'The list of available curated bundles. This list is empty when no bundles are defined.',
    ),
}).describe(
  'Response containing the available curated x402 bundles. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.',
)

export type X402BundlesResponse = typeof X402BundlesResponseSchema.infer

export const X402BundleResponseSchema = type(X402BundleSchema)
  .and(
    type({
      resources: type(type(X402DiscoveryResourceSchema).array())
        .and(type('unknown[] <= 50'))
        .describe(
          "The bundle's member resources in bundle-defined order. Each entry is the full discovery metadata for a curated endpoint belonging to this bundle. Bundle membership is capped at 50 resources.",
        ),
    }),
  )
  .describe(
    "Response containing a single curated bundle's metadata and its ordered member resources. Members are the bundle's curated endpoints joined to their full discovery metadata, in bundle-defined order. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.",
  )

export type X402BundleResponse = typeof X402BundleResponseSchema.infer

export const X402ValidateRequestSchema = type({
  resource: HttpsUrlSchema.describe(
    'HTTPS URL of the x402 endpoint to validate. Must use the `https://` scheme.',
  ),
  'method?': type("'GET' | 'POST'").describe(
    'The HTTP method used to probe the endpoint. Only GET and POST are supported; other verbs are intentionally rejected because x402 resources are expected to respond to these methods.',
  ),
}).describe("Request to validate an x402 endpoint's bazaar-discovery configuration.")

export type X402ValidateRequest = typeof X402ValidateRequestSchema.infer

export const X402ValidateCheckSchema = type({
  check: type("'reachable' | 'returns_402' | 'has_bazaar_extension' | 'parse'").describe(
    'The name of the preflight check. New values may be added in future versions; clients should handle unknown values gracefully.',
  ),
  passed: type('boolean').describe('Whether the check passed.'),
  detail: type('string').describe('A human-readable explanation of the check result.'),
  'expected?': type('string').describe('The value the check expected, when applicable.'),
  'actual?': type('string').describe('The value the check observed, when applicable.'),
  severity: type("'required' | 'advisory'").describe(
    'Whether this check is a hard indexing requirement or a quality recommendation. A `required` check affects validity when it fails. An `advisory` check (for example, a missing output schema) is a suggestion to improve discoverability and does not make the endpoint invalid.',
  ),
}).describe('The result of a single preflight check performed against the x402 endpoint.')

export type X402ValidateCheck = typeof X402ValidateCheckSchema.infer

export const X402ValidateSimulationSchema = type({
  outcome: type("'accepted' | 'rejected'").describe(
    'The simulated facilitator outcome: `accepted` if the facilitator would index the resource, or `rejected` if it would reject it.',
  ),
  'rejectionReason?': type('string').describe(
    'The reason the resource would be rejected, present only when `outcome` is `rejected`.',
  ),
}).describe('The simulated facilitator decision for the x402 endpoint.')

export type X402ValidateSimulation = typeof X402ValidateSimulationSchema.infer

export const X402ValidateIndexSchema = type({
  active: type('boolean').describe(
    'Whether the indexed resource is active and served in discovery results.',
  ),
  lastCrawledAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the endpoint was last crawled, or `null` if it has been indexed but not yet crawled.',
    ),
  'quality?': X402ResourceQualitySchema.describe(
    'Quality metrics for the indexed resource, present only when the endpoint has call history.',
  ),
}).describe('Bazaar index status for a validated x402 endpoint.')

export type X402ValidateIndex = typeof X402ValidateIndexSchema.infer

export const X402ValidateResponseSchema = type({
  valid: type('boolean').describe(
    'Whether the endpoint is valid: all preflight checks passed and the facilitator would index the resource.',
  ),
  statusCode: type('number.integer | null').describe(
    'The HTTP status code returned by the endpoint, or `null` if the endpoint was not reachable.',
  ),
  x402Version: type('number.integer | null').describe(
    'The x402 protocol version advertised by the endpoint, or `null` if it could not be determined. Intentionally a bare integer rather than the `X402Version` enum so the validator can surface unsupported or malformed version values returned by non-conforming endpoints.',
  ),
  preflight: type(X402ValidateCheckSchema)
    .array()
    .describe(
      'All check results in run order. Well-known check names are `reachable`, `returns_402`, `has_bazaar_extension`, and `parse`. Additional checks may be added in future versions.',
    ),
  paymentRequirements: type(X402PaymentRequirementsSchema)
    .or('null')
    .describe(
      'The raw decoded payment requirements returned by the endpoint, or `null` if the endpoint was not reachable or did not return a parseable 402 payload. Lets sellers inspect exactly what their endpoint is advertising.',
    ),
  bazaarExtension: type('unknown | null').describe(
    "The `extensions.bazaar` block from the endpoint's discovery metadata, or `null` if the bazaar extension was absent or the endpoint was not reachable. Lets sellers verify the discovery configuration their endpoint is advertising.",
  ),
  simulation: X402ValidateSimulationSchema,
  index: type(X402ValidateIndexSchema)
    .or('null')
    .describe(
      'Bazaar index status for the endpoint, or `null` if the endpoint is not yet indexed. Present on every response regardless of simulation outcome.',
    ),
}).describe("Response from validating an x402 endpoint's bazaar-discovery configuration.")

export type X402ValidateResponse = typeof X402ValidateResponseSchema.infer

export const InitiateOnrampVerificationRequestSchema = type({
  channel: type("'sms' | 'email'").describe('The OTP delivery channel.'),
  destination: type(PhoneNumberSchema)
    .or(EmailSchema)
    .describe('The phone number or email address to send the OTP to.'),
}).describe('Request body for initiating an onramp OTP verification.')

export type InitiateOnrampVerificationRequest = typeof InitiateOnrampVerificationRequestSchema.infer

export const OnrampVerificationIdSchema = type('string')
  .and(/^onramp_verification_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .describe(
    'A unique identifier for an onramp verification record, in the format `onramp_verification_<uuid>`.',
  )

export type OnrampVerificationId = typeof OnrampVerificationIdSchema.infer

export const OnrampVerificationInitiationSchema = type({
  verificationId: OnrampVerificationIdSchema.describe(
    'Identifier returned by this endpoint. Pass to the Submit Onramp Verification endpoint along with the OTP code within 10 minutes.',
  ),
  otpExpiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The deadline for submitting the OTP code (10 minutes from now).'),
}).describe('The result of initiating an onramp OTP verification.')

export type OnrampVerificationInitiation = typeof OnrampVerificationInitiationSchema.infer

export const SubmitOnrampVerificationRequestSchema = type({
  otpCode: type('string')
    .and(/^\d{6}$/)
    .describe('The 6-digit OTP code the user received.'),
}).describe('Request body for submitting an OTP code to complete an onramp verification.')

export type SubmitOnrampVerificationRequest = typeof SubmitOnrampVerificationRequestSchema.infer

export const OnrampVerificationConfirmationSchema = type({
  verificationId: OnrampVerificationIdSchema.describe(
    "The same verification ID. Store on the user's device and pass to the Create Onramp Order endpoint. Valid for 60 days.",
  ),
  verificationExpiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this verification expires for order placement.'),
}).describe('The result of successfully submitting an onramp OTP verification.')

export type OnrampVerificationConfirmation = typeof OnrampVerificationConfirmationSchema.infer

export const OnrampOrderPaymentMethodTypeIdSchema = type(
  "'GUEST_CHECKOUT_APPLE_PAY' | 'GUEST_CHECKOUT_GOOGLE_PAY'",
).describe('The type of payment method to be used to complete an onramp order.')

export type OnrampOrderPaymentMethodTypeId = typeof OnrampOrderPaymentMethodTypeIdSchema.infer

export const OnrampUserAuthTokenSchema = type('string').describe(
  'A reusable, PII-free token issued after a user completes verification in the embedded onramp flow. It encodes only the underlying verification IDs, no personal information. Pass it on subsequent orders to take a returning user straight to the pay button, skipping OTP when checking out to the same wallet.\n\nIn the embedded flow, `phoneNumber`, `email`, `phoneNumberVerifiedAt`, and `agreementAcceptedAt` are handled by Coinbase in the hosted popup and may be omitted from the request even though they are required for the standard partner-verified flow. Reuse is best-effort: an invalid, expired, or different-wallet token still requires the user to verify. Valid for 60 days.',
)

export type OnrampUserAuthToken = typeof OnrampUserAuthTokenSchema.infer

export const OnrampOrderFeeSchema = type({
  type: type("'FEE_TYPE_NETWORK' | 'FEE_TYPE_EXCHANGE'").describe('The type of fee.'),
  amount: type('string').describe('The amount of the fee.'),
  currency: type('string').describe('The currency of the fee.'),
}).describe('A fee associated with an order.')

export type OnrampOrderFee = typeof OnrampOrderFeeSchema.infer

export const OnrampOrderStatusSchema = type(
  "'ONRAMP_ORDER_STATUS_PENDING_AUTH' | 'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION' | 'ONRAMP_ORDER_STATUS_PENDING_PAYMENT' | 'ONRAMP_ORDER_STATUS_PROCESSING' | 'ONRAMP_ORDER_STATUS_COMPLETED' | 'ONRAMP_ORDER_STATUS_FAILED'",
).describe('The status of an onramp order.')

export type OnrampOrderStatus = typeof OnrampOrderStatusSchema.infer

export const OnrampOrderSchema = type({
  orderId: type('string').describe('The ID of the onramp order.'),
  paymentTotal: type('string').describe(
    'The total amount of fiat to be paid, inclusive of any fees.',
  ),
  paymentSubtotal: type('string').describe('The amount of fiat to be converted to crypto.'),
  paymentCurrency: type('string').describe('The fiat currency to be converted to crypto.'),
  paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
  purchaseAmount: type('string').describe('The amount of crypto to be purchased.'),
  purchaseCurrency: type('string').describe('The crypto currency to be purchased.'),
  fees: type(OnrampOrderFeeSchema).array().describe('The fees associated with the order.'),
  exchangeRate: type('string').describe(
    'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
  ),
  destinationAddress: BlockchainAddressSchema.describe(
    'The destination address to send the crypto to.',
  ),
  destinationNetwork: type('string').describe('The network to send the crypto on.'),
  status: OnrampOrderStatusSchema,
  'txHash?': type('string').describe(
    'The transaction hash of the order (only available once crypto has been sent).',
  ),
  createdAt: type('string').describe('The date and time the order was created.'),
  updatedAt: type('string').describe('The date and time the order was last updated.'),
  'partnerUserRef?': type('string').describe('The partner user reference ID.'),
  'partnerId?': type('string').describe(
    'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
  ),
}).describe('An Onramp order.')

export type OnrampOrder = typeof OnrampOrderSchema.infer

export const OnrampPaymentLinkTypeSchema = type(
  "'PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON' | 'PAYMENT_LINK_TYPE_GOOGLE_PAY_BUTTON' | 'PAYMENT_LINK_TYPE_EMBEDDED_ORDER'",
).describe('The type of payment link.')

export type OnrampPaymentLinkType = typeof OnrampPaymentLinkTypeSchema.infer

export const OnrampPaymentLinkSchema = type({
  url: UrlSchema.describe(
    'The URL to the hosted widget the user should be redirected to. For certain payment link types you can append your own redirect_url query parameter to this URL to ensure the user is redirected back to your app after the widget completes.',
  ),
  paymentLinkType: OnrampPaymentLinkTypeSchema,
}).describe(
  'A payment link to pay for an order.\n\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp-&-offramp/onramp-apis/onramp-overview) for details on how to integrate with the different payment link types.',
)

export type OnrampPaymentLink = typeof OnrampPaymentLinkSchema.infer

export const OnrampQuotePaymentMethodTypeIdSchema = type(
  "'CARD' | 'ACH' | 'APPLE_PAY' | 'GOOGLE_PAY' | 'PAYPAL' | 'FIAT_WALLET' | 'CRYPTO_WALLET'",
).describe('The type of payment method used to generate the onramp quote.')

export type OnrampQuotePaymentMethodTypeId = typeof OnrampQuotePaymentMethodTypeIdSchema.infer

export const UriSchema = type('string.url')
  .and(/^.*:\/\/.*$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('A valid URI.')

export type Uri = typeof UriSchema.infer

export const OnrampSessionRequestSchema = type({
  purchaseCurrency: type('string').describe(
    "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`) of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
  ),
  destinationNetwork: type('string').describe(
    "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
  ),
  destinationAddress: BlockchainAddressSchema.describe(
    'The address the purchased crypto will be sent to.',
  ),
  'paymentAmount?': type('string').describe(
    'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount of the payment currency.',
  ),
  'purchaseAmount?': type('string').describe(
    'A string representing the amount of crypto the user wishes to purchase. When using this parameter, the returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase currency.',
  ),
  'paymentCurrency?': type('string').describe('The fiat currency to be converted to crypto.'),
  'paymentMethod?': OnrampQuotePaymentMethodTypeIdSchema,
  'country?': type('string').describe('The ISO 3166-1 two letter country code (e.g. US).'),
  'subdivision?': type('string').describe(
    'The ISO 3166-2 two letter state code (e.g. NY). Only required for US.',
  ),
  'redirectUrl?': UriSchema.describe(
    'URI to redirect the user to after they complete or dismiss the transaction. Embedded in the returned onramp URL as a query parameter.',
  ),
  'clientIp?': type('string').describe(
    'The IP address of the end user requesting the onramp transaction.',
  ),
  'partnerUserRef?': type('string').describe(
    'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
  ),
}).describe(
  'Common request parameters shared by [Create Onramp Session](#operation/createOnrampSession) and [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge).',
)

export type OnrampSessionRequest = typeof OnrampSessionRequestSchema.infer

export const OnrampSessionSchema = type({
  onrampUrl: UrlSchema.describe('Ready-to-use onramp URL.'),
}).describe('An onramp session containing a ready-to-use onramp URL.')

export type OnrampSession = typeof OnrampSessionSchema.infer

export const OnrampQuoteSchema = type({
  paymentTotal: type('string').describe(
    'The total amount of fiat to be paid, inclusive of any fees.',
  ),
  paymentSubtotal: type('string').describe('The amount of fiat to be converted to crypto.'),
  paymentCurrency: type('string').describe('The fiat currency to be converted to crypto.'),
  purchaseAmount: type('string').describe('The amount of crypto to be purchased.'),
  purchaseCurrency: type('string').describe('The crypto currency to be purchased.'),
  destinationNetwork: type('string').describe('The network to send the crypto on.'),
  fees: type(OnrampOrderFeeSchema).array().describe('The fees associated with the quote.'),
  exchangeRate: type('string').describe(
    'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
  ),
}).describe('Quote information with pricing details for the crypto purchase.')

export type OnrampQuote = typeof OnrampQuoteSchema.infer

export const OnrampMobileChallengeTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'An opaque server-issued token used in the App2App onramp handoff. Treat it as an opaque string — do not attempt to parse or decode its contents.',
  )

export type OnrampMobileChallengeToken = typeof OnrampMobileChallengeTokenSchema.infer

export const OnrampMobileChallengeSchema = type({
  challenge: OnrampMobileChallengeTokenSchema.describe(
    'An opaque server-issued token to be used with platform attestation (iOS App Attest or Android Play Integrity Standard). Treat it as an opaque string — do not attempt to parse its contents. Pass this value along with the attestation payload to the [Create Onramp Mobile Session](#operation/createOnrampMobileSession) endpoint to complete the App2App handoff.\n\n**iOS**: pass this value directly to `DCAppAttestService.generateAssertion(keyId, clientDataHash: SHA256(challenge))`.\n\n**Android**: pass this value unchanged as `requestHash` to `StandardIntegrityManager.requestToken(requestHash)`. Do not hash it.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the challenge expires. Challenges are short-lived; submit the attestation to [Create Onramp Mobile Session](#operation/createOnrampMobileSession) before this time or request a new challenge.',
  ),
}).describe('A server-issued challenge for platform attestation in an App2App onramp handoff.')

export type OnrampMobileChallenge = typeof OnrampMobileChallengeSchema.infer

export const IosAssertionPayloadSchema = type({
  keyId: type('string').describe(
    'The key identifier of the iOS App Attest key previously registered via the attestation registration endpoint. This is the `keyId` returned by `DCAppAttestService.generateKey()`.',
  ),
  assertion: type('string').describe(
    'Base64-encoded App Attest assertion generated by `DCAppAttestService.generateAssertion(keyId, clientDataHash: SHA256(challenge))`.',
  ),
}).describe('iOS App Attest assertion payload for verifying a signed challenge.')

export type IosAssertionPayload = typeof IosAssertionPayloadSchema.infer

export const AndroidIntegrityPayloadSchema = type({
  integrityToken: type('string').describe(
    'Play Integrity token obtained from `StandardIntegrityManager.requestToken()`, proving this request originates from a genuine, unmodified installation of the partner app. Request the token with `requestHash` set to the challenge string returned by [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge). Pass that string through unchanged. Do not hash it.',
  ),
}).describe('Android Play Integrity Standard API payload for verifying a signed challenge.')

export type AndroidIntegrityPayload = typeof AndroidIntegrityPayloadSchema.infer

export const CreateOnrampMobileSessionRequestSchema = type('unknown | unknown').describe(
  'Request body for creating an onramp mobile session.',
)

export type CreateOnrampMobileSessionRequest = typeof CreateOnrampMobileSessionRequestSchema.infer

export const IosAttestationChallengeSchema = type({
  challenge: type('string')
    .and(/^[A-Za-z0-9+\/]+=*$/)
    .narrow((data, ctx) => [...data].length === 44 || ctx.mustBe('exactly 44 characters'))
    .describe(
      'Base64-encoded cryptographically secure random challenge (32 bytes). This challenge is one-time use and must be included in the iOS attestation request.',
    ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the challenge expires. Challenges are valid for 5 minutes.'),
}).describe(
  'A cryptographic challenge for iOS App Attest attestation. Used only by iOS clients - Android uses a different flow with Play Integrity Standard API tokens.',
)

export type IosAttestationChallenge = typeof IosAttestationChallengeSchema.infer

export const IosBundleIdSchema = type('string')
  .and(/^[a-zA-Z0-9.-]+$/)
  .describe(
    "iOS application bundle identifier (`CFBundleIdentifier`), as configured in the app's Xcode project / Info.plist, or shown for the App ID in Apple Developer. Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), and periods (.), typically in reverse-DNS form (e.g. `com.example.app`). Underscores are not permitted.",
  )

export type IosBundleId = typeof IosBundleIdSchema.infer

export const IosAttestationPayloadSchema = type({
  keyId: type('string').describe('The key identifier generated by DCAppAttestService.'),
  attestation: type('string')
    .and(/^[A-Za-z0-9+\/]+=*$/)
    .describe('Base64-encoded attestation object from DCAppAttestService.attestKey().'),
  bundleId: IosBundleIdSchema,
}).describe('iOS App Attest payload for verification.')

export type IosAttestationPayload = typeof IosAttestationPayloadSchema.infer

export const IosAttestationRegistrationRequestSchema = type({
  challenge: type('string')
    .and(/^[A-Za-z0-9+\/]+=*$/)
    .describe('The challenge received from the challenge endpoint.'),
  ios: IosAttestationPayloadSchema,
}).describe(
  'Request to register device public key for iOS App Attest attestation. This endpoint is iOS-only. Android devices use Play Integrity Standard API tokens sent directly in request headers instead.',
)

export type IosAttestationRegistrationRequest = typeof IosAttestationRegistrationRequestSchema.infer

export const IosAttestationRegistrationResponseSchema = type({
  keyId: type('string').describe(
    'The key identifier that was registered. Include this value in subsequent [Create Onramp Mobile Session](#operation/createOnrampMobileSession) requests as `ios.keyId`.',
  ),
  platform: type("'ios'").describe('The mobile platform that was attested (iOS only).'),
  appId: type('string').describe(
    'The verified Apple application identifier in `teamID.bundleID` format. This is not a CDP project ID.',
  ),
  attestedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the attestation was performed.'),
}).describe(
  'Response confirming successful attestation verification and device key registration. The device public key is now stored for validating future assertion signatures.',
)

export type IosAttestationRegistrationResponse =
  typeof IosAttestationRegistrationResponseSchema.infer

export const OnrampUserIdTypeSchema = type("'phone_number'").describe(
  'The type of user identifier:\n- `phone_number`: A phone number in E.164 format associated with an onramp user.\n',
)

export type OnrampUserIdType = typeof OnrampUserIdTypeSchema.infer

export const OnrampLimitTypeSchema = type("'weekly_spending' | 'lifetime_transactions'").describe(
  "The type of limit:\n- `weekly_spending`: Rolling 7-day spending limit. The limit applies to the sum of all completed transactions \n  within a sliding 168-hour (7-day) window. As time passes, older transactions naturally expire from the window. \n  $500 is the default limit.\n- `lifetime_transactions`: All-time transaction count limit. Tracks the total number of completed transactions \n  across the user's entire history with no time-based expiration. Once the limit is reached, no further \n  transactions are allowed. 15 is the default limit.\n",
)

export type OnrampLimitType = typeof OnrampLimitTypeSchema.infer

export const OnrampUserLimitSchema = type({
  limitType: OnrampLimitTypeSchema,
  'currency?': type('string').describe(
    'The currency of the limit amounts. Only present for spending limits, not for count-based limits.',
  ),
  limit: type('string').describe('The maximum limit value.'),
  remaining: type('string').describe('The remaining amount or count available.'),
}).describe('A single limit with remaining capacity.')

export type OnrampUserLimit = typeof OnrampUserLimitSchema.infer

export const OnrampLimitUpgradeStatusSchema = type(
  "'unrequested' | 'resubmit' | 'pending' | 'active' | 'inactive'",
).describe(
  'The status of verification:\n- `unrequested`: The limit upgrade has not been submitted.\n- `resubmit`: One or more identity fields must be resubmitted.\n- `pending`: The submitted identity fields are pending review.\n- `active`: The limit upgrade is active.\n- `inactive`: The limit upgrade was rejected and cannot be resubmitted.\n',
)

export type OnrampLimitUpgradeStatus = typeof OnrampLimitUpgradeStatusSchema.infer

export const OnrampLimitUpgradeIdentityFieldKeySchema = type("'ssnLast4' | 'dateOfBirth'").describe(
  'The identity field key for limit upgrades. These keys correspond to the fields\nin the limits upgrade request:\n- `ssnLast4`: Last 4 digits of the Social Security Number\n- `dateOfBirth`: Date of birth\n',
)

export type OnrampLimitUpgradeIdentityFieldKey =
  typeof OnrampLimitUpgradeIdentityFieldKeySchema.infer

export const OnrampLimitUpgradeSchema = type({
  limitType: OnrampLimitTypeSchema,
  maxUpgrade: type('string').describe(
    'The maximum limit value possible after completing the upgrade. Risk factors may impact the actual limit value that takes effect. For `lifetime_transactions`, `2147483647` represents an unlimited number of transactions.',
  ),
}).describe('Describes a limit value associated with an upgrade.')

export type OnrampLimitUpgrade = typeof OnrampLimitUpgradeSchema.infer

export const OnrampLimitUpgradeOptionSchema = type({
  status: OnrampLimitUpgradeStatusSchema,
  fields: type(OnrampLimitUpgradeIdentityFieldKeySchema)
    .array()
    .describe(
      'The identity fields associated with the current status. Contains fields to submit for `unrequested` and `resubmit`, fields pending review for `pending`, and is empty for `active` and `inactive`.',
    ),
  limitUpgrades: type(OnrampLimitUpgradeSchema)
    .array()
    .describe('The limit values associated with this upgrade.'),
}).describe('Describes the current status and potential limit changes for a limit upgrade.')

export type OnrampLimitUpgradeOption = typeof OnrampLimitUpgradeOptionSchema.infer

export const OnrampLimitUpgradeInteractionModeSchema = type("'api' | 'embedded'").describe(
  'The interaction mode for the limit upgrade request:\n- `api`: Submit identity fields directly in the API request.\n- `embedded`: Return a Coinbase-hosted URL where the user enters identity fields.\n',
)

export type OnrampLimitUpgradeInteractionMode = typeof OnrampLimitUpgradeInteractionModeSchema.infer

export const OnrampLimitUpgradeIdentityFieldsSchema = type({
  'ssnLast4?': type('string').describe(
    'Last 4 digits of the Social Security Number (no dashes or spaces).',
  ),
  'dateOfBirth?': DateOfBirthSchema.describe('Date of birth.'),
}).describe(
  "Populate the properties that correspond to the `fields` array from the user's `OnrampLimitUpgradeOption`.",
)

export type OnrampLimitUpgradeIdentityFields = typeof OnrampLimitUpgradeIdentityFieldsSchema.infer

export const OnrampLimitUpgradeRequestSchema = type({
  userId: type('string').describe(
    'The user identifier value. For `phone_number` type, this must be in E.164 format.',
  ),
  userIdType: OnrampUserIdTypeSchema,
  'interactionMode?': OnrampLimitUpgradeInteractionModeSchema.describe(
    'The interaction mode for the limit upgrade request. Defaults to `api`.',
  ),
  'fields?': OnrampLimitUpgradeIdentityFieldsSchema.describe(
    "Populate the properties that correspond to the `fields` array from the user's `OnrampLimitUpgradeOption`. Required in `api` mode. Omit in `embedded` mode — the user enters their identity information on the Coinbase-hosted upgrade page (see `interactionMode`), so any value sent here is rejected.",
  ),
}).describe('Request to request a limits upgrade for a user.')

export type OnrampLimitUpgradeRequest = typeof OnrampLimitUpgradeRequestSchema.infer

export const OnrampLimitUpgradeEmbeddedResponseSchema = type({
  upgradeUrl: UrlSchema.describe(
    'The Coinbase-hosted URL where the user enters identity information for the limit upgrade. Treat the session token in this URL as opaque.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the hosted limit upgrade URL expires. Request a new upgrade URL after this time.',
  ),
}).describe('A Coinbase-hosted URL for collecting limit upgrade identity fields.')

export type OnrampLimitUpgradeEmbeddedResponse =
  typeof OnrampLimitUpgradeEmbeddedResponseSchema.infer

export const PaymentMethodBaseSchema = type({
  paymentMethodId: PaymentMethodIdSchema,
  active: type('boolean').describe(
    'Whether the payment method is active and can be used in transfers.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the payment method was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the payment method was last updated.'),
}).describe('Common properties shared by all payment method types.')

export type PaymentMethodBase = typeof PaymentMethodBaseSchema.infer

export const FedwireDetailsSchema = type({
  asset: type('string').describe('The asset for this payment method. Always `usd` for Fedwire.'),
  bankName: type('string').describe('The name of the bank.'),
  accountLast4: type('string')
    .and(/^[0-9]{4}$/)
    .describe('The last 4 digits of the bank account number.'),
  routingNumber: type('string')
    .and(/^[0-9]{9}$/)
    .describe('The ABA routing number of the bank.'),
}).describe('Details specific to Fedwire (domestic USD wire) payment methods.')

export type FedwireDetails = typeof FedwireDetailsSchema.infer

export const FedwirePaymentMethodSchema = type(PaymentMethodBaseSchema)
  .and(
    type({
      paymentRail: type("'fedwire'").describe('The payment rail for this payment method.'),
      fedwire: FedwireDetailsSchema.describe('Fedwire (domestic USD wire) details.'),
    }),
  )
  .describe('A Fedwire (domestic USD wire) payment method linked to your entity.')

export type FedwirePaymentMethod = typeof FedwirePaymentMethodSchema.infer

export const SwiftDetailsSchema = type({
  asset: type('string').describe('The asset for this payment method (e.g., `eur`, `gbp`).'),
  bankName: type('string').describe('The name of the bank.'),
  accountLast4: type('string')
    .and(/^[A-Z0-9]{4}$/)
    .describe(
      'The last 4 characters of the account identifier. For IBAN-based accounts (e.g., EU), this is the last 4 characters of the IBAN. For account number-based accounts (e.g., US), this is the last 4 digits of the account number.',
    ),
  'ibanLast4?': type('string')
    .and(/^[A-Z0-9]{4}$/)
    .describe(
      'Deprecated: use `accountLast4` instead. The last 4 characters of the account identifier.',
    ),
  bic: type('string')
    .and(/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/)
    .describe('The Bank Identifier Code (BIC) / SWIFT code.'),
}).describe('Details specific to SWIFT (international wire) payment methods.')

export type SwiftDetails = typeof SwiftDetailsSchema.infer

export const SwiftPaymentMethodSchema = type(PaymentMethodBaseSchema)
  .and(
    type({
      paymentRail: type("'swift'").describe('The payment rail for this payment method.'),
      swift: SwiftDetailsSchema.describe('SWIFT (international wire) details.'),
    }),
  )
  .describe('A SWIFT (international wire) payment method linked to your entity.')

export type SwiftPaymentMethod = typeof SwiftPaymentMethodSchema.infer

export const SepaDetailsSchema = type({
  asset: type('string').describe('The asset for this payment method. Always `eur` for SEPA.'),
  bankName: type('string').describe('The name of the bank.'),
  ibanLast4: type('string')
    .and(/^[A-Z0-9]{4}$/)
    .describe('The last 4 characters of the IBAN.'),
  bic: type('string')
    .and(/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/)
    .describe('The Bank Identifier Code (BIC) / SWIFT code.'),
}).describe('Details specific to SEPA (Single Euro Payments Area) payment methods.')

export type SepaDetails = typeof SepaDetailsSchema.infer

export const SepaPaymentMethodSchema = type(PaymentMethodBaseSchema)
  .and(
    type({
      paymentRail: type("'sepa'").describe('The payment rail for this payment method.'),
      sepa: SepaDetailsSchema.describe('SEPA (Single Euro Payments Area) details.'),
    }),
  )
  .describe('A SEPA (Single Euro Payments Area) payment method linked to your entity.')

export type SepaPaymentMethod = typeof SepaPaymentMethodSchema.infer

export const PaymentMethodsPaymentMethodSchema = type(
  type(type(FedwirePaymentMethodSchema).and({ paymentRail: "'fedwire'" })).or(
    type(SwiftPaymentMethodSchema).and({ paymentRail: "'swift'" }),
  ),
)
  .or(type(SepaPaymentMethodSchema).and({ paymentRail: "'sepa'" }))
  .describe(
    'A payment method linked to your entity. Payment methods represent external financial instruments that can be used as a target for transfers.\n\nThe `paymentRail` field indicates which type-specific details object is present. Type-specific fields are nested under a key matching the rail name (e.g., `fedwire`, `swift`).',
  )

export type PaymentMethodsPaymentMethod = typeof PaymentMethodsPaymentMethodSchema.infer

export const OnchainActivityEventParametersSchema = type({ '[string]': 'string' }).describe(
  'Decoded event parameters from the contract event. Keys correspond to the named arguments in the event signature (e.g., `from`, `to`, `value` for an ERC-20 `Transfer`). Values are returned as strings to preserve precision for large integers and to avoid loss for address types. The exact set of keys depends on the contract event.',
)

export type OnchainActivityEventParameters = typeof OnchainActivityEventParametersSchema.infer

export const OnchainActivityDetectedEventSchema = type({
  block_number: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The block number containing the transaction that emitted the event.'),
  contract_address: type('string').describe('The contract address that emitted the event.'),
  event_name: type('string').describe('The name of the decoded contract event.'),
  event_signature: type('string').describe(
    'The canonical event signature used to decode the log, including parameter types (e.g., `Transfer(address,address,uint256)`).',
  ),
  log_index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The zero-based index of the log within the transaction.'),
  network: type('string').describe('The blockchain network where the activity was detected.'),
  parameters: OnchainActivityEventParametersSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The block timestamp of the transaction (ISO 8601 format).'),
  transaction_from: type('string').describe(
    'The address that initiated the transaction (the transaction sender).',
  ),
  transaction_hash: type('string').describe('The hash of the transaction that emitted the event.'),
  transaction_to: type('string').describe(
    'The address the transaction was sent to (typically a contract address).',
  ),
}).describe(
  'The payload delivered when onchain activity matching your subscription filters is detected. Each event corresponds to a single decoded contract log emitted onchain. The set of keys in `parameters` varies by the contract event being decoded (e.g., `Transfer(address,address,uint256)`).',
)

export type OnchainActivityDetectedEvent = typeof OnchainActivityDetectedEventSchema.infer

export const OnchainActivityEventDataSchema = type({
  network: type('string').describe('The blockchain network where the activity was detected.'),
  'blockNumber?': type('string').describe('The block number containing the transaction.'),
  'blockTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the block.'),
  transactionHash: type('string').describe('The transaction hash of the detected activity.'),
  'logIndex?': type('string').describe('The log index within the transaction.'),
  'contractAddress?': type('string').describe('The contract address that emitted the event.'),
  'eventName?': type('string').describe('The name of the decoded contract event.'),
  '+': 'delete',
}).describe(
  'Decoded blockchain event data for the wallet activity webhook. The exact fields depend on the type of onchain activity detected. Common fields include network, block info, and transaction hash. Additional fields are event-specific (e.g., `from`, `to`, `value` for transfers).',
)

export type OnchainActivityEventData = typeof OnchainActivityEventDataSchema.infer

export const WalletActivityEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this webhook event. Use this for idempotency.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this event occurred (ISO 8601 format).'),
  data: OnchainActivityEventDataSchema,
}).describe('Common fields included in every wallet activity webhook event payload.')

export type WalletActivityEventBase = typeof WalletActivityEventBaseSchema.infer

export const WalletActivityDetectedEventSchema = type(WalletActivityEventBaseSchema).and(
  type({ eventType: type("'wallet.activity.detected'").describe('The type of webhook event.') }),
)

export type WalletActivityDetectedEvent = typeof WalletActivityDetectedEventSchema.infer

export const WalletActivityMultiEventSchema = type(WalletActivityEventBaseSchema).and(
  type({ eventType: type("'wallet.activity.multi'").describe('The type of webhook event.') }),
)

export type WalletActivityMultiEvent = typeof WalletActivityMultiEventSchema.infer

export const WalletEvmTransactionCreatedPayloadSchema = type({
  address: BlockchainAddressSchema.describe('The EVM wallet address that created the transaction.'),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was created (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.created` on EVM networks. Includes the originating `address`.',
)

export type WalletEvmTransactionCreatedPayload =
  typeof WalletEvmTransactionCreatedPayloadSchema.infer

export const WalletApiKeyEventPayloadSchema = type({}).describe(
  'Payload for API Key Wallet events. These events carry no end-user payload fields, so neither `user_id` nor `delegation_id` is present.',
)

export type WalletApiKeyEventPayload = typeof WalletApiKeyEventPayloadSchema.infer

export const WalletSolanaTransactionCreatedPayloadSchema = type({
  network: NetworkSchema.describe('The blockchain network identifier.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was created (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.created` on Solana. Solana transaction events do not include an `address`.',
)

export type WalletSolanaTransactionCreatedPayload =
  typeof WalletSolanaTransactionCreatedPayloadSchema.infer

export const WalletUserEventPayloadSchema = type({
  user_id: type('string').describe('The user ID that owns the User Wallet.'),
}).describe(
  'Payload for User Wallet events. The wallet is owned by an end user, identified by `user_id`. User Wallet actions do not include `delegation_id`.',
)

export type WalletUserEventPayload = typeof WalletUserEventPayloadSchema.infer

export const WalletDelegatedEventPayloadSchema = type({
  user_id: type('string').describe('The user ID that owns the User Wallet.'),
  delegation_id: type('string').describe('The delegation grant ID used to authorize the action.'),
}).describe(
  'Payload for delegated User Wallet events, where a User Wallet action was authorized via a delegation grant. Includes `user_id` and the `delegation_id` of the active grant.',
)

export type WalletDelegatedEventPayload = typeof WalletDelegatedEventPayloadSchema.infer

export const WalletTransactionCreatedEventSchema = type(
  type(
    type(
      type(
        type(type(WalletEvmTransactionCreatedPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
          type(WalletSolanaTransactionCreatedPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmTransactionCreatedPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaTransactionCreatedPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmTransactionCreatedPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaTransactionCreatedPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a transaction is created. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletTransactionCreatedEvent = typeof WalletTransactionCreatedEventSchema.infer

export const WalletEvmSigningPayloadSchema = type({
  address: BlockchainAddressSchema.describe('The EVM wallet address that performed the signing.'),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the signing occurred (ISO 8601 format).'),
}).describe(
  'Payload for EVM wallet signing events. Carries the EVM signing `address` and timestamp; no network or transaction identifier.',
)

export type WalletEvmSigningPayload = typeof WalletEvmSigningPayloadSchema.infer

export const WalletSolanaSigningPayloadSchema = type({
  address: BlockchainAddressSchema.describe(
    'The Solana wallet address that performed the signing.',
  ),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the signing occurred (ISO 8601 format).'),
}).describe(
  'Payload for Solana wallet signing events. Carries the Solana signing `address` and timestamp; no network or transaction identifier.',
)

export type WalletSolanaSigningPayload = typeof WalletSolanaSigningPayloadSchema.infer

export const WalletTransactionSignedEventSchema = type(
  type(
    type(
      type(
        type(type(WalletEvmSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
          type(WalletSolanaSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmSigningPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaSigningPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a transaction is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletTransactionSignedEvent = typeof WalletTransactionSignedEventSchema.infer

export const WalletEvmTransactionBroadcastPayloadSchema = type({
  transaction_hash: type('string').describe('The onchain transaction hash.'),
  address: BlockchainAddressSchema.describe(
    'The EVM wallet address that broadcast the transaction.',
  ),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  broadcast_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was broadcast (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.broadcast` on EVM networks. Includes `transaction_hash` and `address`.',
)

export type WalletEvmTransactionBroadcastPayload =
  typeof WalletEvmTransactionBroadcastPayloadSchema.infer

export const WalletSolanaTransactionBroadcastPayloadSchema = type({
  transaction_signature: type('string').describe('The Solana transaction signature.'),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  broadcast_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was broadcast (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.broadcast` on Solana. Includes `transaction_signature` and omits `address`.',
)

export type WalletSolanaTransactionBroadcastPayload =
  typeof WalletSolanaTransactionBroadcastPayloadSchema.infer

export const WalletTransactionBroadcastEventSchema = type(
  type(
    type(
      type(
        type(
          type(WalletEvmTransactionBroadcastPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ).or(
          type(WalletSolanaTransactionBroadcastPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmTransactionBroadcastPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaTransactionBroadcastPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmTransactionBroadcastPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaTransactionBroadcastPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a transaction is broadcast to the network. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletTransactionBroadcastEvent = typeof WalletTransactionBroadcastEventSchema.infer

export const WalletTransactionReplacedPayloadSchema = type({
  transaction_hash: type('string').describe(
    'The onchain transaction hash of the replaced transaction.',
  ),
  address: BlockchainAddressSchema.describe(
    'The EVM wallet address whose transaction was replaced.',
  ),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  replaced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was replaced (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.replaced`. EVM-only; Solana transactions are not replaceable.',
)

export type WalletTransactionReplacedPayload = typeof WalletTransactionReplacedPayloadSchema.infer

export const WalletTransactionReplacedEventSchema = type(
  type(type(WalletTransactionReplacedPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
    type(WalletTransactionReplacedPayloadSchema).and(WalletUserEventPayloadSchema),
  ),
)
  .or(type(WalletTransactionReplacedPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a pending transaction is replaced (e.g. a fee bump). EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  )

export type WalletTransactionReplacedEvent = typeof WalletTransactionReplacedEventSchema.infer

export const WalletTransactionPendingPayloadSchema = type({
  transaction_hash: type('string').describe('The onchain transaction hash.'),
  address: BlockchainAddressSchema.describe('The EVM wallet address whose transaction is pending.'),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  pending_since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction entered the pending state (ISO 8601 format).'),
  max_fee_per_gas: type('string').describe('EIP-1559 max fee per gas in wei.'),
  max_priority_fee_per_gas: type('string').describe('EIP-1559 max priority fee per gas in wei.'),
}).describe('Payload for `wallet.transaction.pending`. EVM-only. EIP-1559 fee fields are included.')

export type WalletTransactionPendingPayload = typeof WalletTransactionPendingPayloadSchema.infer

export const WalletTransactionPendingEventSchema = type(
  type(type(WalletTransactionPendingPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
    type(WalletTransactionPendingPayloadSchema).and(WalletUserEventPayloadSchema),
  ),
)
  .or(type(WalletTransactionPendingPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a transaction enters the pending state. EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  )

export type WalletTransactionPendingEvent = typeof WalletTransactionPendingEventSchema.infer

export const WalletEvmTransactionConfirmedPayloadSchema = type({
  transaction_hash: type('string').describe('The onchain transaction hash.'),
  address: BlockchainAddressSchema.describe(
    'The EVM wallet address that submitted the transaction.',
  ),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  confirmed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was confirmed (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.confirmed` on EVM networks. Includes `transaction_hash` and `address`.',
)

export type WalletEvmTransactionConfirmedPayload =
  typeof WalletEvmTransactionConfirmedPayloadSchema.infer

export const WalletSolanaTransactionConfirmedPayloadSchema = type({
  transaction_signature: type('string').describe('The Solana transaction signature.'),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  confirmed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was confirmed (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.confirmed` on Solana. Includes `transaction_signature` and omits `address`.',
)

export type WalletSolanaTransactionConfirmedPayload =
  typeof WalletSolanaTransactionConfirmedPayloadSchema.infer

export const WalletTransactionConfirmedEventSchema = type(
  type(
    type(
      type(
        type(
          type(WalletEvmTransactionConfirmedPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ).or(
          type(WalletSolanaTransactionConfirmedPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmTransactionConfirmedPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaTransactionConfirmedPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmTransactionConfirmedPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaTransactionConfirmedPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a transaction is confirmed onchain. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletTransactionConfirmedEvent = typeof WalletTransactionConfirmedEventSchema.infer

export const WalletEvmTransactionFailedPayloadSchema = type({
  transaction_hash: type('string').describe('The onchain transaction hash.'),
  address: BlockchainAddressSchema.describe(
    'The EVM wallet address that submitted the transaction.',
  ),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction failed (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.failed` on EVM networks. Includes `transaction_hash` and `address`.',
)

export type WalletEvmTransactionFailedPayload = typeof WalletEvmTransactionFailedPayloadSchema.infer

export const WalletSolanaTransactionFailedPayloadSchema = type({
  transaction_signature: type('string').describe('The Solana transaction signature.'),
  network: NetworkSchema.describe('The blockchain network identifier.'),
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction failed (ISO 8601 format).'),
}).describe(
  'Payload for `wallet.transaction.failed` on Solana. Includes `transaction_signature` and omits `address`.',
)

export type WalletSolanaTransactionFailedPayload =
  typeof WalletSolanaTransactionFailedPayloadSchema.infer

export const WalletTransactionFailedEventSchema = type(
  type(
    type(
      type(
        type(type(WalletEvmTransactionFailedPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
          type(WalletSolanaTransactionFailedPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmTransactionFailedPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaTransactionFailedPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmTransactionFailedPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaTransactionFailedPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a transaction fails. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletTransactionFailedEvent = typeof WalletTransactionFailedEventSchema.infer

export const WalletDelegationCreatedEventSchema = type({
  delegation_id: type('string').describe('The unique identifier for the delegation grant.'),
  user_id: type('string').describe('The user ID that owns the delegation.'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the delegation expires (ISO 8601 format).'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the delegation was created (ISO 8601 format).'),
}).describe('Delivered when a delegation grant is created for a User Wallet.')

export type WalletDelegationCreatedEvent = typeof WalletDelegationCreatedEventSchema.infer

export const WalletDelegationRevokedEventSchema = type({
  delegation_id: type('string').describe('The unique identifier for the delegation grant.'),
  user_id: type('string').describe('The user ID that owns the delegation.'),
  revoked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the delegation was revoked (ISO 8601 format).'),
}).describe('Delivered when a delegation grant is revoked.')

export type WalletDelegationRevokedEvent = typeof WalletDelegationRevokedEventSchema.infer

export const WalletTypedDataSignedEventSchema = type(
  type(type(WalletEvmSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
    type(WalletEvmSigningPayloadSchema).and(WalletUserEventPayloadSchema),
  ),
)
  .or(type(WalletEvmSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when EIP-712 typed data is signed. EVM-only. Uses the EVM signing payload. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  )

export type WalletTypedDataSignedEvent = typeof WalletTypedDataSignedEventSchema.infer

export const WalletMessageSignedEventSchema = type(
  type(
    type(
      type(
        type(type(WalletEvmSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
          type(WalletSolanaSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmSigningPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaSigningPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a message is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletMessageSignedEvent = typeof WalletMessageSignedEventSchema.infer

export const WalletHashSignedEventSchema = type(
  type(
    type(
      type(
        type(type(WalletEvmSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema)).or(
          type(WalletSolanaSigningPayloadSchema).and(WalletApiKeyEventPayloadSchema),
        ),
      ).or(type(WalletEvmSigningPayloadSchema).and(WalletUserEventPayloadSchema)),
    ).or(type(WalletSolanaSigningPayloadSchema).and(WalletUserEventPayloadSchema)),
  ).or(type(WalletEvmSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema)),
)
  .or(type(WalletSolanaSigningPayloadSchema).and(WalletDelegatedEventPayloadSchema))
  .describe(
    'Delivered when a raw hash is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  )

export type WalletHashSignedEvent = typeof WalletHashSignedEventSchema.infer

export const PaymentsTransfersEventBaseSchema = type({
  eventID: type('string.uuid').describe(
    'Unique identifier for this webhook event. Use this for idempotency.',
  ),
  eventType: type('string').describe('The type of webhook event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
  ),
  data: TransferSchema,
}).describe('Common envelope fields included in every payments transfers webhook event payload.')

export type PaymentsTransfersEventBase = typeof PaymentsTransfersEventBaseSchema.infer

export const PaymentsTransfersQuotedEventSchema = type(PaymentsTransfersEventBaseSchema).and(
  type({ eventType: type("'payments.transfers.quoted'").describe('The type of webhook event.') }),
)

export type PaymentsTransfersQuotedEvent = typeof PaymentsTransfersQuotedEventSchema.infer

export const PaymentsTransfersProcessingEventSchema = type(PaymentsTransfersEventBaseSchema).and(
  type({
    eventType: type("'payments.transfers.processing'").describe('The type of webhook event.'),
  }),
)

export type PaymentsTransfersProcessingEvent = typeof PaymentsTransfersProcessingEventSchema.infer

export const PaymentsTransfersCompletedEventSchema = type(PaymentsTransfersEventBaseSchema).and(
  type({
    eventType: type("'payments.transfers.completed'").describe('The type of webhook event.'),
  }),
)

export type PaymentsTransfersCompletedEvent = typeof PaymentsTransfersCompletedEventSchema.infer

export const PaymentsTransfersFailedEventSchema = type(PaymentsTransfersEventBaseSchema).and(
  type({ eventType: type("'payments.transfers.failed'").describe('The type of webhook event.') }),
)

export type PaymentsTransfersFailedEvent = typeof PaymentsTransfersFailedEventSchema.infer

export const PaymentsTransfersExpiredEventSchema = type(PaymentsTransfersEventBaseSchema).and(
  type({ eventType: type("'payments.transfers.expired'").describe('The type of webhook event.') }),
)

export type PaymentsTransfersExpiredEvent = typeof PaymentsTransfersExpiredEventSchema.infer

export const PaymentsTransfersTravelRuleIncompleteEventSchema = type(
  PaymentsTransfersEventBaseSchema,
).and(
  type({
    eventType: type("'payments.transfers.travel_rule_incomplete'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type PaymentsTransfersTravelRuleIncompleteEvent =
  typeof PaymentsTransfersTravelRuleIncompleteEventSchema.infer

export const PaymentsTransfersTravelRuleCompletedEventSchema = type(
  PaymentsTransfersEventBaseSchema,
).and(
  type({
    eventType: type("'payments.transfers.travel_rule_completed'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type PaymentsTransfersTravelRuleCompletedEvent =
  typeof PaymentsTransfersTravelRuleCompletedEventSchema.infer

export const PaymentsDepositDestinationsEventDataSchema = type({
  depositDestinationId: DepositDestinationIdSchema,
  '+': 'reject',
}).describe(
  'The ID of the deposit destination associated with this event. Use the ID to retrieve the full destination details.',
)

export type PaymentsDepositDestinationsEventData =
  typeof PaymentsDepositDestinationsEventDataSchema.infer

export const PaymentsDepositDestinationsEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this webhook event. Use this for idempotency.',
  ),
  eventType: type('string').describe('The type of webhook event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp at which the underlying lifecycle transition occurred, not the time at which this webhook was delivered.',
  ),
  data: PaymentsDepositDestinationsEventDataSchema,
}).describe(
  'Common envelope fields included in every payments deposit destinations webhook event payload.',
)

export type PaymentsDepositDestinationsEventBase =
  typeof PaymentsDepositDestinationsEventBaseSchema.infer

export const PaymentsDepositDestinationsInitiatedEventSchema = type(
  PaymentsDepositDestinationsEventBaseSchema,
).and(
  type({
    eventType: type("'payments.deposit_destinations.initiated'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type PaymentsDepositDestinationsInitiatedEvent =
  typeof PaymentsDepositDestinationsInitiatedEventSchema.infer

export const PaymentsDepositDestinationsActivatedEventSchema = type(
  PaymentsDepositDestinationsEventBaseSchema,
).and(
  type({
    eventType: type("'payments.deposit_destinations.activated'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type PaymentsDepositDestinationsActivatedEvent =
  typeof PaymentsDepositDestinationsActivatedEventSchema.infer

export const PaymentsDepositDestinationsDeactivatedEventSchema = type(
  PaymentsDepositDestinationsEventBaseSchema,
).and(
  type({
    eventType: type("'payments.deposit_destinations.deactivated'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type PaymentsDepositDestinationsDeactivatedEvent =
  typeof PaymentsDepositDestinationsDeactivatedEventSchema.infer

export const MoneyAmountSchema = type({
  currency: type('string').describe('Currency code (e.g., "USD", "USDC", "ETH").'),
  value: type('string').describe('The amount as a string.'),
}).describe('A monetary amount with currency.')

export type MoneyAmount = typeof MoneyAmountSchema.infer

export const OnrampTransactionPayloadSchema = type({
  eventType: type('string').describe('The webhook event type.'),
  transactionId: type('string').describe('Unique transaction identifier.'),
  status: type(
    "'ONRAMP_TRANSACTION_STATUS_UNSPECIFIED' | 'ONRAMP_TRANSACTION_STATUS_CREATED' | 'ONRAMP_TRANSACTION_STATUS_IN_PROGRESS' | 'ONRAMP_TRANSACTION_STATUS_SUCCESS' | 'ONRAMP_TRANSACTION_STATUS_FAILED' | 'ONRAMP_TRANSACTION_STATUS_AWAITING_AUTH' | 'ONRAMP_TRANSACTION_STATUS_AWAITING_PAYMENT'",
  ).describe('Current status of the transaction.'),
  'purchaseCurrency?': type('string').describe(
    'The crypto currency purchased (e.g., "USDC", "ETH").',
  ),
  'purchaseNetwork?': type('string').describe(
    'The blockchain network for the purchase (e.g., "ethereum", "base").',
  ),
  'purchaseAmount?': MoneyAmountSchema,
  'paymentTotal?': MoneyAmountSchema,
  'paymentTotalUsd?': MoneyAmountSchema,
  'paymentSubtotal?': MoneyAmountSchema,
  'coinbaseFee?': MoneyAmountSchema,
  'networkFee?': MoneyAmountSchema,
  'exchangeRate?': MoneyAmountSchema,
  'txHash?': type('string').describe(
    'The onchain transaction hash of the send (0x-prefixed for EVM).',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was created.'),
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction completed (uses send_started_at for early success).'),
  'country?': type('string').describe("The user's country code."),
  'userId?': type('string').describe(
    'Hashed user identifier (entity hash for guest, user ID for authed).',
  ),
  'paymentMethod?': type(
    "'UNSPECIFIED' | 'CARD' | 'ACH_BANK_ACCOUNT' | 'APPLE_PAY' | 'FIAT_WALLET' | 'CRYPTO_ACCOUNT' | 'GUEST_CHECKOUT_CARD' | 'PAYPAL' | 'RTP' | 'GUEST_CHECKOUT_APPLE_PAY' | 'GUEST_CHECKOUT_GOOGLE_PAY'",
  ).describe('The payment method used.'),
  'walletAddress?': type('string').describe('The destination wallet address.'),
  'type?': type(
    "'ONRAMP_TRANSACTION_TYPE_UNSPECIFIED' | 'ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND' | 'ONRAMP_TRANSACTION_TYPE_SEND'",
  ).describe('The type of onramp transaction.'),
  'userType?': type("'USER_TYPE_UNSPECIFIED' | 'USER_TYPE_AUTHED' | 'USER_TYPE_GUEST'").describe(
    'Whether the user is authed or guest.',
  ),
  'partnerUserRef?': type('string').describe(
    'The partnerUserId provided when initializing the onramp session.',
  ),
  'contractAddress?': type('string').describe(
    'The token contract address (populated when asset metadata is available).',
  ),
  'failureReason?': type(
    "'FAILURE_REASON_UNSPECIFIED' | 'FAILURE_REASON_BUY_FAILED' | 'FAILURE_REASON_SEND_FAILED'",
  ).describe('The reason for failure (if applicable).'),
  'endPartnerName?': type('string').describe('The name of the developer app.'),
  'errorCode?': type('string').describe('Error code for the transaction failure (if applicable).'),
  'partnerId?': type('string').describe(
    'The Onramp-issued identifier of the end partner this transaction was scoped to via the X-Onramp-Partner-Id header on the session that initiated it. Only present for transactions created by an aggregator on behalf of a registered end partner.',
  ),
}).describe(
  'Webhook payload for standard onramp transactions (guest checkout and authed flow). Serialized from the OnrampTransaction proto via protojson with eventType appended.',
)

export type OnrampTransactionPayload = typeof OnrampTransactionPayloadSchema.infer

export const OrderFeeSchema = type({
  'feeType?': type("'FEE_TYPE_UNSPECIFIED' | 'FEE_TYPE_NETWORK' | 'FEE_TYPE_EXCHANGE'").describe(
    'The type of fee.',
  ),
  'feeAmount?': type('string').describe('The amount of the fee.'),
  'feeCurrency?': type('string').describe('The currency of the fee.'),
}).describe('A fee associated with a Headless Onramp API order.')

export type OrderFee = typeof OrderFeeSchema.infer

export const OnrampOrderPayloadSchema = type({
  eventType: type('string').describe('The webhook event type.'),
  orderId: type('string.uuid').describe('Unique order identifier.'),
  'paymentTotal?': type('string').describe('The total fiat amount paid.'),
  'paymentSubtotal?': type('string').describe(
    'The fiat amount converted to crypto (excluding fees).',
  ),
  'paymentCurrency?': type('string').describe('The fiat currency used for payment.'),
  'paymentMethod?': type(
    "'UNSPECIFIED' | 'CARD' | 'ACH_BANK_ACCOUNT' | 'APPLE_PAY' | 'FIAT_WALLET' | 'CRYPTO_ACCOUNT' | 'GUEST_CHECKOUT_CARD' | 'PAYPAL' | 'RTP' | 'GUEST_CHECKOUT_APPLE_PAY' | 'GUEST_CHECKOUT_GOOGLE_PAY'",
  ).describe('The payment method used.'),
  'purchaseAmount?': type('string').describe('The amount of crypto purchased.'),
  'purchaseCurrency?': type('string').describe('The crypto currency purchased.'),
  'fees?': type(OrderFeeSchema).array().describe('Breakdown of fees for the order.'),
  'exchangeRate?': type('string').describe('The exchange rate used for conversion.'),
  'destinationAddress?': type('string').describe('The destination wallet address.'),
  'destinationNetwork?': type('string').describe('The blockchain network for delivery.'),
  status: type(
    "'ONRAMP_ORDER_STATUS_UNSPECIFIED' | 'ONRAMP_ORDER_STATUS_PENDING_AUTH' | 'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION' | 'ONRAMP_ORDER_STATUS_PENDING_PAYMENT' | 'ONRAMP_ORDER_STATUS_PROCESSING' | 'ONRAMP_ORDER_STATUS_COMPLETED' | 'ONRAMP_ORDER_STATUS_FAILED'",
  ).describe('The status of the order.'),
  'txHash?': type('string').describe(
    'The onchain transaction hash (available once crypto is sent).',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the order was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the order was last updated.'),
  'partnerUserRef?': type('string').describe('The partner user reference ID.'),
  'partnerId?': type('string').describe(
    'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
  ),
}).describe(
  'Webhook payload for Headless Onramp API orders (Apple Pay / Google Pay). Serialized from the OnrampOrder proto via protojson with eventType appended.',
)

export type OnrampOrderPayload = typeof OnrampOrderPayloadSchema.infer

export const OnrampTransactionEventSchema = type(OnrampTransactionPayloadSchema)
  .or(OnrampOrderPayloadSchema)
  .describe(
    'Webhook payload for all onramp transaction events (created, updated, success, failed). Shape depends on transaction type — standard flow (guest checkout / authorized) uses OnrampTransactionPayload, Headless API (Apple Pay / Google Pay) uses OnrampOrderPayload. Distinguish by presence of `orderId` (Headless) vs `transactionId` (standard).',
  )

export type OnrampTransactionEvent = typeof OnrampTransactionEventSchema.infer

export const OnrampTransactionCreatedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionCreatedEvent = typeof OnrampTransactionCreatedEventSchema.infer

export const OnrampTransactionUpdatedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionUpdatedEvent = typeof OnrampTransactionUpdatedEventSchema.infer

export const OnrampTransactionSuccessEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionSuccessEvent = typeof OnrampTransactionSuccessEventSchema.infer

export const OnrampTransactionFailedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionFailedEvent = typeof OnrampTransactionFailedEventSchema.infer

export const OfframpTransactionPayloadSchema = type({
  eventType: type('string').describe('The webhook event type.'),
  transactionId: type('string').describe('Unique transaction identifier.'),
  status: type(
    "'TRANSACTION_STATUS_UNSPECIFIED' | 'TRANSACTION_STATUS_CREATED' | 'TRANSACTION_STATUS_EXPIRED' | 'TRANSACTION_STATUS_STARTED' | 'TRANSACTION_STATUS_SUCCESS' | 'TRANSACTION_STATUS_FAILED'",
  ).describe('Current status of the offramp transaction.'),
  'asset?': type('string').describe('The crypto currency being sold (e.g., "ETH", "USDC").'),
  'network?': type('string').describe('The blockchain network (e.g., "ethereum", "base").'),
  'sellAmount?': MoneyAmountSchema,
  'total?': MoneyAmountSchema,
  'minimumTotal?': MoneyAmountSchema,
  'subtotal?': MoneyAmountSchema,
  'coinbaseFee?': MoneyAmountSchema,
  'exchangeRate?': MoneyAmountSchema,
  'unitPrice?': MoneyAmountSchema,
  'fromAddress?': type('string').describe('The address crypto was received from.'),
  'toAddress?': type('string').describe(
    'The address crypto was sent to (Coinbase deposit address).',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the transaction was last updated.'),
  'txHash?': type('string').describe('The onchain transaction hash of the crypto send.'),
  'redirectUrl?': type('string').describe(
    'The URL the user was redirected to after confirming the offramp.',
  ),
  'paymentMethod?': type(
    "'UNSPECIFIED' | 'CARD' | 'ACH_BANK_ACCOUNT' | 'APPLE_PAY' | 'FIAT_WALLET' | 'CRYPTO_ACCOUNT' | 'GUEST_CHECKOUT_CARD' | 'PAYPAL' | 'RTP' | 'GUEST_CHECKOUT_APPLE_PAY' | 'GUEST_CHECKOUT_GOOGLE_PAY'",
  ).describe('The payment method type used for cashout.'),
  'partnerUserRef?': type('string').describe(
    'The partnerUserId provided when initializing the offramp session.',
  ),
}).describe(
  'Webhook payload for offramp transactions. Serialized from the OfframpTransaction proto via protojson with eventType appended.',
)

export type OfframpTransactionPayload = typeof OfframpTransactionPayloadSchema.infer

export const OfframpTransactionCreatedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionCreatedEvent = typeof OfframpTransactionCreatedEventSchema.infer

export const OfframpTransactionUpdatedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionUpdatedEvent = typeof OfframpTransactionUpdatedEventSchema.infer

export const OfframpTransactionSuccessEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionSuccessEvent = typeof OfframpTransactionSuccessEventSchema.infer

export const OfframpTransactionFailedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionFailedEvent = typeof OfframpTransactionFailedEventSchema.infer

export const PaymentSessionSummarySchema = type({
  paymentSessionId: PaymentSessionIdSchema.describe(
    'The unique identifier of the payment session.',
  ),
  entityId: type('string').describe('The ID of the entity that owns the payment session.'),
  amount: type('string').describe(
    'A decimal representation of the payment amount, denominated in `asset`.',
  ),
  asset: AssetSchema.describe('The symbol of the asset for the payment amount.'),
  'source?': PaymentSessionSourceSchema.describe(
    "The payer's address and network. Set after a successful authorization. Not present before authorization.",
  ),
  target: PaymentSessionTargetSchema.describe('The recipient of the payment.'),
  autoCapture: type('boolean').describe(
    'When true, a capture is automatically created after a successful authorization.',
  ),
  expiries: PaymentExpiriesSchema.describe(
    'Deadline timestamps for authorization, capture, and refund windows.',
  ),
  status: PaymentSessionStatusSchema.describe(
    'The current status of the payment session at the time the event was emitted.',
  ),
  balances: PaymentSessionBalancesSchema.describe(
    'Running balance totals for the payment session at the time the event was emitted.',
  ),
  'externalReferenceId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
    ),
  'customerDisplay?': CustomerDisplaySchema,
  'metadata?': MetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the payment session was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp at which the payment session was last updated.'),
}).describe(
  'A summary of the payment session included in webhook payloads. Contains the session identity, amount, asset, payer and recipient information, execution behavior, expiry deadlines, current status, running balance totals, and any metadata originally provided when the session was created.',
)

export type PaymentSessionSummary = typeof PaymentSessionSummarySchema.infer

export const PaymentSessionEventDataSchema = type({
  paymentSession: PaymentSessionSummarySchema,
  'authorization?': type({
    authorizationId: AuthorizationIdSchema.describe('The unique identifier of the authorization.'),
    status: PaymentActionStatusSchema.describe('The current status of the authorization.'),
    amount: type('string').describe(
      "A decimal representation of the authorized amount, denominated in the session's `asset`.",
    ),
    'externalReferenceId?': ExternalReferenceIdSchema.describe(
      "An optional merchant-provided internal identifier for this authorization, from the merchant's own system—not visible to the payer. Present only when supplied on the authorization request.",
    ),
    'customerDisplay?': OperationCustomerDisplaySchema.describe(
      "Customer-facing display data for this authorization, shown to the payer. Present when supplied on the authorization request or when the session's `orderCode` fallback applies; otherwise omitted.",
    ),
    'error?': PaymentErrorSchema.describe(
      'Error details, present only when the authorization failed.',
    ),
    'onchainTransactions?': type(OnchainTransactionSchema)
      .array()
      .describe('The onchain transactions associated with this authorization.'),
    'metadata?': MetadataSchema,
    'source?': PaymentSessionSourceSchema.describe(
      'The payer for this authorization. For wallet authorizations, this is the blockchain address that signed the payloads. For Coinbase authorizations, this is the authenticated Coinbase account.',
    ),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the authorization was created.'),
    updatedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the authorization was last updated.'),
  }).describe(
    'Present when the event was triggered by an authorization status transition (`pending`, `succeeded`, or `failed`).',
  ),
  'capture?': type({
    captureId: CaptureIdSchema.describe('The unique identifier of the capture.'),
    status: PaymentActionStatusSchema.describe('The current status of the capture.'),
    amount: type('string').describe(
      "A decimal representation of the captured amount, denominated in the session's `asset`.",
    ),
    'externalReferenceId?': ExternalReferenceIdSchema.describe(
      "An optional merchant-provided internal identifier for this capture, from the merchant's own system—not visible to the payer. For an auto-capture, it is copied from the authorization.",
    ),
    'customerDisplay?': OperationCustomerDisplaySchema.describe(
      "Customer-facing display data for this capture, shown to the payer. An auto-capture reuses the authorization's `referenceCode`.",
    ),
    finalCapture: type('boolean').describe(
      'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
    ),
    'error?': PaymentErrorSchema.describe('Error details, present only when the capture failed.'),
    'onchainTransactions?': type(OnchainTransactionSchema)
      .array()
      .describe('The onchain transactions associated with this capture.'),
    'metadata?': MetadataSchema,
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the capture was created.'),
    updatedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the capture was last updated.'),
  }).describe(
    'Present when the event was triggered by a capture status transition (`pending`, `succeeded`, or `failed`).',
  ),
  'void?': type({
    voidId: VoidIdSchema.describe('The unique identifier of the void.'),
    status: PaymentActionStatusSchema.describe('The current status of the void.'),
    amount: type('string').describe(
      "A decimal representation of the voided amount, denominated in the session's `asset`.",
    ),
    'externalReferenceId?': ExternalReferenceIdSchema.describe(
      "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer. Present only when supplied on the create void request.",
    ),
    'customerDisplay?': OperationCustomerDisplaySchema.describe(
      "Customer-facing display data for this void, shown to the payer. Present when supplied on the create void request or when the session's `orderCode` fallback applies; otherwise omitted.",
    ),
    'error?': PaymentErrorSchema.describe('Error details, present only when the void failed.'),
    'onchainTransactions?': type(OnchainTransactionSchema)
      .array()
      .describe('The onchain transactions associated with this void.'),
    'metadata?': MetadataSchema,
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the void was created.'),
    updatedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the void was last updated.'),
  }).describe(
    'Present when the event was triggered by a void status transition (`pending`, `succeeded`, or `failed`).',
  ),
  'refund?': type({
    refundId: RefundIdSchema.describe('The unique identifier of the refund.'),
    status: PaymentActionStatusSchema.describe('The current status of the refund.'),
    amount: type('string').describe(
      "A decimal representation of the refunded amount, denominated in the session's `asset`.",
    ),
    'externalReferenceId?': ExternalReferenceIdSchema.describe(
      "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer. Present only when supplied on the create refund request.",
    ),
    'customerDisplay?': OperationCustomerDisplaySchema.describe(
      "Customer-facing display data for this refund, shown to the payer. Present when supplied on the create refund request or when the session's `orderCode` fallback applies; otherwise omitted.",
    ),
    'reason?': type('string').describe(
      'The reason for the refund, if provided when the refund was created.',
    ),
    'error?': PaymentErrorSchema.describe('Error details, present only when the refund failed.'),
    'onchainTransactions?': type(OnchainTransactionSchema)
      .array()
      .describe('The onchain transactions associated with this refund.'),
    'metadata?': MetadataSchema,
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the refund was created.'),
    updatedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 timestamp at which the refund was last updated.'),
  }).describe(
    'Present when the event was triggered by a refund status transition (`pending`, `succeeded`, or `failed`).',
  ),
}).describe(
  "The data payload for a payment session webhook event. Always contains the `paymentSession` summary reflecting the session's current state. When the event was triggered by an action (authorization, capture, void, or refund), the corresponding optional field is present with the action details. For session-level events (created, canceled) no action field is included — the `paymentSession.status` value is sufficient.",
)

export type PaymentSessionEventData = typeof PaymentSessionEventDataSchema.infer

export const PaymentSessionEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this webhook event. Use this for idempotency.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this event occurred (ISO 8601 format).'),
  data: PaymentSessionEventDataSchema,
}).describe('Common fields included in every PaymentSessionEvent payload.')

export type PaymentSessionEventBase = typeof PaymentSessionEventBaseSchema.infer

export const AcceptancePaymentSessionCreatedEventSchema = type(PaymentSessionEventBaseSchema).and(
  type({
    eventType: type("'acceptance.payment_session.created'").describe('The type of webhook event.'),
  }),
)

export type AcceptancePaymentSessionCreatedEvent =
  typeof AcceptancePaymentSessionCreatedEventSchema.infer

export const AcceptancePaymentSessionCanceledEventSchema = type(PaymentSessionEventBaseSchema).and(
  type({
    eventType: type("'acceptance.payment_session.canceled'").describe('The type of webhook event.'),
  }),
)

export type AcceptancePaymentSessionCanceledEvent =
  typeof AcceptancePaymentSessionCanceledEventSchema.infer

export const AcceptancePaymentSessionAuthorizationPendingEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.authorization_pending'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionAuthorizationPendingEvent =
  typeof AcceptancePaymentSessionAuthorizationPendingEventSchema.infer

export const AcceptancePaymentSessionAuthorizationSucceededEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.authorization_succeeded'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionAuthorizationSucceededEvent =
  typeof AcceptancePaymentSessionAuthorizationSucceededEventSchema.infer

export const AcceptancePaymentSessionAuthorizationFailedEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.authorization_failed'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionAuthorizationFailedEvent =
  typeof AcceptancePaymentSessionAuthorizationFailedEventSchema.infer

export const AcceptancePaymentSessionCapturePendingEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.capture_pending'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionCapturePendingEvent =
  typeof AcceptancePaymentSessionCapturePendingEventSchema.infer

export const AcceptancePaymentSessionCaptureSucceededEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.capture_succeeded'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionCaptureSucceededEvent =
  typeof AcceptancePaymentSessionCaptureSucceededEventSchema.infer

export const AcceptancePaymentSessionCaptureFailedEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.capture_failed'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionCaptureFailedEvent =
  typeof AcceptancePaymentSessionCaptureFailedEventSchema.infer

export const AcceptancePaymentSessionRefundPendingEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.refund_pending'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionRefundPendingEvent =
  typeof AcceptancePaymentSessionRefundPendingEventSchema.infer

export const AcceptancePaymentSessionRefundSucceededEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.refund_succeeded'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionRefundSucceededEvent =
  typeof AcceptancePaymentSessionRefundSucceededEventSchema.infer

export const AcceptancePaymentSessionRefundFailedEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.refund_failed'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionRefundFailedEvent =
  typeof AcceptancePaymentSessionRefundFailedEventSchema.infer

export const AcceptancePaymentSessionVoidPendingEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.void_pending'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionVoidPendingEvent =
  typeof AcceptancePaymentSessionVoidPendingEventSchema.infer

export const AcceptancePaymentSessionVoidSucceededEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.void_succeeded'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionVoidSucceededEvent =
  typeof AcceptancePaymentSessionVoidSucceededEventSchema.infer

export const AcceptancePaymentSessionVoidFailedEventSchema = type(
  PaymentSessionEventBaseSchema,
).and(
  type({
    eventType: type("'acceptance.payment_session.void_failed'").describe(
      'The type of webhook event.',
    ),
  }),
)

export type AcceptancePaymentSessionVoidFailedEvent =
  typeof AcceptancePaymentSessionVoidFailedEventSchema.infer

export const MandateEventDataSchema = type({
  mandate: MandateSchema,
  'approval?': ApprovalSchema.describe(
    'The approval attempt this event concerns. Present only on the approval events (`acceptance.mandate.approval_initiated`, `acceptance.mandate.approval_succeeded`, and `acceptance.mandate.approval_failed`); absent on all other events. A `failed` approval carries an `error`.',
  ),
  'revocation?': RevocationSchema.describe(
    'The wallet revocation this event concerns. Present only on revocation events (`revocation_initiated`, `revocation_succeeded`, `revocation_failed`); absent on all others. A `failed` revocation carries an `error`.',
  ),
}).describe(
  'The `data` payload for every mandate webhook event. Always contains the full `mandate`. Action events also carry the relevant sub-resource: `approval` on the three `approval_*` events, `revocation` on the three `revocation_*` events. The `created` and `canceled` events carry only the `mandate`.\n\n`mandate.status` reflects only the latest action. Read `mandate.canceledAt` and `mandate.revokedAt` to know what has durably happened: the on-chain spending allowance is gone precisely when `revokedAt` is set, and canceling alone does not remove it.',
)

export type MandateEventData = typeof MandateEventDataSchema.infer

export const MandateEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this webhook event. Use this for idempotency.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this event occurred (ISO 8601 format).'),
  data: MandateEventDataSchema,
}).describe('Common fields included in every mandate webhook event payload.')

export type MandateEventBase = typeof MandateEventBaseSchema.infer

export const AcceptanceMandateCreatedEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.created'").describe('The type of webhook event.'),
    }),
  )
  .describe('The `acceptance.mandate.created` event. `data` carries the full `mandate`.')

export type AcceptanceMandateCreatedEvent = typeof AcceptanceMandateCreatedEventSchema.infer

export const AcceptanceMandateCanceledEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.canceled'").describe('The type of webhook event.'),
    }),
  )
  .describe(
    'The `acceptance.mandate.canceled` event. `data` carries the full `mandate`, now in `canceled` status with `canceledAt` set. The on-chain spending allowance is unaffected; it is gone only if `mandate.revokedAt` is set.',
  )

export type AcceptanceMandateCanceledEvent = typeof AcceptanceMandateCanceledEventSchema.infer

export const AcceptanceMandateApprovalInitiatedEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.approval_initiated'").describe(
        'The type of webhook event.',
      ),
    }),
  )
  .describe(
    'The `acceptance.mandate.approval_initiated` event. `data` carries the full `mandate` and the `approval`.',
  )

export type AcceptanceMandateApprovalInitiatedEvent =
  typeof AcceptanceMandateApprovalInitiatedEventSchema.infer

export const AcceptanceMandateApprovalSucceededEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.approval_succeeded'").describe(
        'The type of webhook event.',
      ),
    }),
  )
  .describe(
    'The `acceptance.mandate.approval_succeeded` event. `data` carries the full `mandate` and the `approval`.',
  )

export type AcceptanceMandateApprovalSucceededEvent =
  typeof AcceptanceMandateApprovalSucceededEventSchema.infer

export const AcceptanceMandateApprovalFailedEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.approval_failed'").describe(
        'The type of webhook event.',
      ),
    }),
  )
  .describe(
    'The `acceptance.mandate.approval_failed` event. `data` carries the full `mandate` and the failed `approval`.',
  )

export type AcceptanceMandateApprovalFailedEvent =
  typeof AcceptanceMandateApprovalFailedEventSchema.infer

export const AcceptanceMandateRevocationInitiatedEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.revocation_initiated'").describe(
        'The type of webhook event.',
      ),
    }),
  )
  .describe(
    'The `acceptance.mandate.revocation_initiated` event. `data` carries the full `mandate` and the `revocation`. Emitted when a wallet revocation is submitted to the network.',
  )

export type AcceptanceMandateRevocationInitiatedEvent =
  typeof AcceptanceMandateRevocationInitiatedEventSchema.infer

export const AcceptanceMandateRevocationSucceededEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.revocation_succeeded'").describe(
        'The type of webhook event.',
      ),
    }),
  )
  .describe(
    'The `acceptance.mandate.revocation_succeeded` event. `data` carries the full `mandate` and the `revocation`. The spending allowance has been removed on-chain, `mandate.revokedAt` is set, and `mandate.status` becomes `revocation_succeeded`. This is terminal. It applies regardless of whether the mandate was previously canceled (`canceledAt` remains set).',
  )

export type AcceptanceMandateRevocationSucceededEvent =
  typeof AcceptanceMandateRevocationSucceededEventSchema.infer

export const AcceptanceMandateRevocationFailedEventSchema = type(MandateEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.mandate.revocation_failed'").describe(
        'The type of webhook event.',
      ),
    }),
  )
  .describe(
    'The `acceptance.mandate.revocation_failed` event. `data` carries the full `mandate` and the failed `revocation`, including its `error`. `mandate.status` becomes `revocation_failed`; the allowance was not removed (`revokedAt` stays unset), so the mandate stays usable if it was usable before. Retry with a new wallet revocation.',
  )

export type AcceptanceMandateRevocationFailedEvent =
  typeof AcceptanceMandateRevocationFailedEventSchema.infer

export const DisbursementEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'The unique identifier for this webhook event. Use it to deduplicate deliveries.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 timestamp when the event occurred.'),
  data: DisbursementSchema,
}).describe('Fields shared by disbursement webhook events.')

export type DisbursementEventBase = typeof DisbursementEventBaseSchema.infer

export const AcceptanceDisbursementPendingEventSchema = type(DisbursementEventBaseSchema).and(
  type({
    eventType: type("'acceptance.disbursement.pending'").describe('The type of webhook event.'),
  }),
)

export type AcceptanceDisbursementPendingEvent =
  typeof AcceptanceDisbursementPendingEventSchema.infer

export const AcceptanceDisbursementSucceededEventSchema = type(DisbursementEventBaseSchema).and(
  type({
    eventType: type("'acceptance.disbursement.succeeded'").describe('The type of webhook event.'),
  }),
)

export type AcceptanceDisbursementSucceededEvent =
  typeof AcceptanceDisbursementSucceededEventSchema.infer

export const AcceptanceDisbursementFailedEventSchema = type(DisbursementEventBaseSchema).and(
  type({
    eventType: type("'acceptance.disbursement.failed'").describe('The type of webhook event.'),
  }),
)

export type AcceptanceDisbursementFailedEvent = typeof AcceptanceDisbursementFailedEventSchema.infer

export const TopUpLinkEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this webhook event. Use this for idempotency.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this event occurred (ISO 8601 format).'),
}).describe('Common fields included in every Top-Up Link webhook event payload.')

export type TopUpLinkEventBase = typeof TopUpLinkEventBaseSchema.infer

export const TopUpLinkCreatedEventDataSchema = type({ topUpLink: TopUpLinkSchema }).describe(
  'The `data` payload for the `acceptance.top_up_link.created` event. Carries the complete immutable `topUpLink` resource as created, including the resolved `customerDisplay.merchantName`. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.',
)

export type TopUpLinkCreatedEventData = typeof TopUpLinkCreatedEventDataSchema.infer

export const AcceptanceTopUpLinkCreatedEventSchema = type(TopUpLinkEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.top_up_link.created'").describe('The type of webhook event.'),
      data: TopUpLinkCreatedEventDataSchema,
    }),
  )
  .describe(
    "The `acceptance.top_up_link.created` event. Emitted when a Top-Up Link is created. `data.topUpLink` carries the complete immutable resource. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback.",
  )

export type AcceptanceTopUpLinkCreatedEvent = typeof AcceptanceTopUpLinkCreatedEventSchema.infer

export const TopUpLinkFundsAddedEventDataSchema = type({
  topUpLinkId: TopUpLinkIdSchema,
  toppedUpAmount: TopUpLinkAmountSchema.describe(
    "The actual net amount credited by this purchase, denominated in `asset`. Never cumulative and independent of the link's suggested amounts.",
  ),
  asset: TopUpLinkAssetSchema.describe(
    'The asset credited by this purchase. Currently, only `usdc` is supported.',
  ),
}).describe(
  'The `data` payload for the `acceptance.top_up_link.funds_added` event. The event reports the purchase that spent the link. `eventId` (from `TopUpLinkEventBase`) uniquely identifies and deduplicates this event; `topUpLinkId` associates it with the link the purchase spent.',
)

export type TopUpLinkFundsAddedEventData = typeof TopUpLinkFundsAddedEventDataSchema.infer

export const AcceptanceTopUpLinkFundsAddedEventSchema = type(TopUpLinkEventBaseSchema)
  .and(
    type({
      eventType: type("'acceptance.top_up_link.funds_added'").describe(
        'The type of webhook event.',
      ),
      data: TopUpLinkFundsAddedEventDataSchema,
    }),
  )
  .describe(
    "The `acceptance.top_up_link.funds_added` event. Emitted when a purchase credits funds through a link, which spends it. A link funds a single purchase, so it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts. `topUpLinkId` associates the event with the link the purchase spent.",
  )

export type AcceptanceTopUpLinkFundsAddedEvent =
  typeof AcceptanceTopUpLinkFundsAddedEventSchema.infer

export const HealthOperationSchema = type(
  "'payment_session_authorize_wallet' | 'payment_session_authorize_coinbase' | 'payment_session_authorize_x402' | 'payment_session_capture' | 'payment_session_void' | 'payment_session_refund' | 'disbursement' | 'account_linking'",
).describe(
  'A finer-grained operation within a service. Optional — omitted when a health status or maintenance window applies to the service as a whole.',
)

export type HealthOperation = typeof HealthOperationSchema.infer

export const HealthStatusValueSchema = type(
  "'operational' | 'degraded_performance' | 'partial_outage' | 'major_outage' | 'under_maintenance'",
).describe(
  'The operational status of a service or operation. `operational`, `degraded_performance`, `partial_outage`, and `major_outage` form a severity ladder that can move up or down between adjacent levels as an organic issue develops or recovers.',
)

export type HealthStatusValue = typeof HealthStatusValueSchema.infer

export const HealthStatusSchema = type({
  service: HealthServiceSchema.describe('The service this status applies to.'),
  'operation?': HealthOperationSchema.describe(
    'The operation this status applies to. Omitted when the status applies to the service as a whole.',
  ),
  status: HealthStatusValueSchema.describe('The current health status.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this status took effect.'),
  'message?': type('string').describe('A human-readable description of the status.'),
}).describe(
  "The health status of a service or operation. See `HealthStatusValue` for the severity ladder this moves along, and `under_maintenance`'s special computed-status behavior.",
)

export type HealthStatus = typeof HealthStatusSchema.infer

export const HealthStatusUpdatedEventSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
  ),
  eventType: type("'health.status.updated'").describe('The type of webhook event.'),
  data: HealthStatusSchema,
})

export type HealthStatusUpdatedEvent = typeof HealthStatusUpdatedEventSchema.infer

export const MaintenanceEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
  ),
}).describe('Common fields included in every maintenance event payload.')

export type MaintenanceEventBase = typeof MaintenanceEventBaseSchema.infer

export const MaintenanceStatusSchema = type(
  "'scheduled' | 'started' | 'completed' | 'canceled'",
).describe(
  'The lifecycle status of a maintenance window: `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. `completed` and `canceled` are terminal.',
)

export type MaintenanceStatus = typeof MaintenanceStatusSchema.infer

export const MaintenanceWindowSchema = type({
  service: HealthServiceSchema.describe('The service this maintenance window applies to.'),
  'operation?': HealthOperationSchema.describe(
    'The operation this maintenance window applies to. Omitted when the maintenance window applies to the service as a whole.',
  ),
  startsAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the maintenance window: in the future for a `scheduled` window, in the past for one that has already `started`.',
  ),
  'expectedDurationSeconds?': type('number.integer >= 0').describe(
    'The expected duration of the maintenance window, in seconds.',
  ),
  status: MaintenanceStatusSchema.describe('The current status of the maintenance window.'),
  'message?': type('string').describe('A human-readable description of the maintenance window.'),
}).describe(
  "A maintenance window for a service or operation, moving through `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. While `started`, it moves the affected service or operation's effective `HealthStatus` to `under_maintenance`.",
)

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const HealthMaintenanceScheduledEventSchema = type(MaintenanceEventBaseSchema).and(
  type({
    eventType: type("'health.maintenance.scheduled'").describe('The type of webhook event.'),
    data: type(MaintenanceWindowSchema)
      .and(type({ 'status?': "'scheduled'" }))
      .describe(
        "Announces a future maintenance window. Does not change the affected service's or operation's current recorded status.",
      ),
  }),
)

export type HealthMaintenanceScheduledEvent = typeof HealthMaintenanceScheduledEventSchema.infer

export const HealthMaintenanceStartedEventSchema = type(MaintenanceEventBaseSchema).and(
  type({
    eventType: type("'health.maintenance.started'").describe('The type of webhook event.'),
    data: type(MaintenanceWindowSchema)
      .and(type({ 'status?': "'started'" }))
      .describe(
        "Fired when a previously scheduled maintenance window begins. The affected service's or operation's effective health status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority.",
      ),
  }),
)

export type HealthMaintenanceStartedEvent = typeof HealthMaintenanceStartedEventSchema.infer

export const HealthMaintenanceCompletedEventSchema = type(MaintenanceEventBaseSchema).and(
  type({
    eventType: type("'health.maintenance.completed'").describe('The type of webhook event.'),
    data: type(MaintenanceWindowSchema)
      .and(type({ 'status?': "'completed'" }))
      .describe(
        "Fired when a maintenance window ends normally. The affected service's or operation's effective health status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
      ),
  }),
)

export type HealthMaintenanceCompletedEvent = typeof HealthMaintenanceCompletedEventSchema.infer

export const HealthMaintenanceCanceledEventSchema = type(MaintenanceEventBaseSchema).and(
  type({
    eventType: type("'health.maintenance.canceled'").describe('The type of webhook event.'),
    data: type(MaintenanceWindowSchema)
      .and(type({ 'status?': "'canceled'" }))
      .describe(
        'Fired when a previously scheduled maintenance window is canceled before it starts.',
      ),
  }),
)

export type HealthMaintenanceCanceledEvent = typeof HealthMaintenanceCanceledEventSchema.infer

export const CustomersEventBaseSchema = type({
  eventId: type('string.uuid').describe(
    'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
  ),
  eventType: type('string').describe('The type of webhook event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
  ),
}).describe('Common envelope fields included in every Customers webhook event payload.')

export type CustomersEventBase = typeof CustomersEventBaseSchema.infer

export const CustomersCapabilityChangedEventSchema = type(CustomersEventBaseSchema).and(
  type({
    eventType: type("'customers.capability.changed'").describe('The type of webhook event.'),
    data: type({
      customerId: CustomerIdSchema.describe('The CDP Customer ID the event applies to.'),
      capabilities: type(
        type(
          type({
            code: CapabilityNameSchema.describe('The capability whose status changed.'),
            status: CapabilityStatusSchema.describe(
              'The new status of the capability after the change.',
            ),
          }).describe('A single capability whose status changed. Carries only `{code, status}`.'),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('The set of capabilities whose status changed in this event.'),
    }).describe(
      'Payload body for the `customers.capability.changed` event. Emitted when the status of a capability changes. Several capabilities may change in a single event, with each change represented by a distinct entry in the `capabilities` array.',
    ),
  }),
)

export type CustomersCapabilityChangedEvent = typeof CustomersCapabilityChangedEventSchema.infer

export const CustomersCustomerDeletedEventSchema = type(CustomersEventBaseSchema).and(
  type({
    eventType: type("'customers.customer.deleted'").describe('The type of webhook event.'),
    data: type({
      customerId: CustomerIdSchema.describe('The ID of the deleted Customer.'),
    }).describe(
      'Payload body for the `customers.customer.deleted` event. Emitted when the Customer record is deleted; this transition is terminal.',
    ),
  }),
)

export type CustomersCustomerDeletedEvent = typeof CustomersCustomerDeletedEventSchema.infer

export const RequirementFieldNameSchema = type
  .enumerated(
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
  )
  .describe(
    'Flat camelCase field name of a customer data requirement\n(e.g., `ssnLast4`, `addressCity`).\n',
  )

export type RequirementFieldName = typeof RequirementFieldNameSchema.infer

export const CustomersRequirementChangedEventSchema = type(CustomersEventBaseSchema).and(
  type({
    eventType: type("'customers.requirement.changed'").describe('The type of webhook event.'),
    data: type({
      customerId: CustomerIdSchema.describe('The CDP Customer ID the event applies to.'),
      requirements: type(
        type(
          type({
            field: RequirementFieldNameSchema.describe(
              'The requirement that changed. Identical to the corresponding key of `requirements` on `GET /v2/customers/{customerId}`.',
            ),
            status: type("'due' | 'past_due' | 'pending' | 'rejected' | 'cleared'").describe(
              'The new status of the requirement after the change. `due`, `past_due`, `pending`, and `rejected` match `RequirementStatus`. `cleared` means verification passed and the requirement no longer appears on `GET /v2/customers/{customerId}`. When `status` is `rejected`, resubmit that field on the Customer.',
            ),
            'impact?': type(CapabilityNameSchema)
              .array()
              .describe(
                'Capability codes gated by this requirement, sorted alphabetically. Matches `impact` on the corresponding `GET /v2/customers/{customerId}` requirement entry. Omit when `status` is `cleared`.',
              ),
          }).describe(
            'A single requirement whose status changed. Carries `{field, status}` and, when the requirement still gates capabilities, `impact`.',
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('The set of requirements whose status changed in this event.'),
    }).describe(
      'Payload body for the `customers.requirement.changed` event. Emitted when the status of one or more requirements changes. Several requirements may change in a single event, with each change represented by a distinct entry in the `requirements` array.',
    ),
  }),
)

export type CustomersRequirementChangedEvent = typeof CustomersRequirementChangedEventSchema.infer

export const PageSizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PageTokenParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
export const XWalletAuthParamsSchema = type('string')
export const EndUserUserIdParamsSchema = type('string').and(/^[a-zA-Z0-9-]{1,100}$/)
export const ProjectIDOptionalParamsSchema = type('string').and(
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
)
export const XWalletAuthOptionalParamsSchema = type('string')
export const XDeveloperAuthParamsSchema = type('string')
export const PolicyGroupTypeParamsSchema = PolicyGroupTypeSchema
export const OnrampPartnerIdParamsSchema = type('string.uuid').and(
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
)
export const WebhookSignatureParamsSchema = type('string')
export const Hook0SignatureParamsSchema = type('string')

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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
      examples: { unauthorized: { $ref: '#/components/examples/Unauthorized' } },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'User forbidden from performing the action.',
  'x-error-types': ['forbidden'],
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: { forbidden: { $ref: '#/components/examples/Forbidden' } },
    },
  },
}
export const RateLimitExceededResponse = {
  description: 'Rate limit exceeded.',
  'x-error-types': ['rate_limit_exceeded'],
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: { rate_limit_exceeded: { $ref: '#/components/examples/RateLimitExceeded' } },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal server error.',
  'x-error-types': ['internal_server_error'],
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: { internal_server_error: { $ref: '#/components/examples/InternalServerError' } },
    },
  },
}
export const BadGatewayErrorResponse = {
  description: 'Bad gateway.',
  'x-error-types': ['bad_gateway'],
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: { bad_gateway: { $ref: '#/components/examples/BadGateway' } },
    },
  },
}
export const ServiceUnavailableErrorResponse = {
  description: 'Service unavailable.',
  'x-error-types': ['service_unavailable'],
  content: {
    'application/json': {
      schema: ErrorSchema,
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
      schema: type('string'),
      example:
        'eyJ4NDAyVmVyc2lvbiI6MiwiZXJyb3IiOiJQQVlNRU5ULVNJR05BVFVSRSBoZWFkZXIgaXMgcmVxdWlyZWQiLCJyZXNvdXJjZSI6eyJ1cmwiOiJodHRwczovL2FwaS5leGFtcGxlLmNvbS9wcmVtaXVtLWRhdGEiLCJkZXNjcmlwdGlvbiI6IkFjY2VzcyB0byBwcmVtaXVtIG1hcmtldCBkYXRhIiwibWltZVR5cGUiOiJhcHBsaWNhdGlvbi9qc29uIn0sImFjY2VwdHMiOlt7InNjaGVtZSI6ImV4YWN0IiwibmV0d29yayI6ImVpcDE1NTo4NDUzMiIsImFtb3VudCI6IjEwMDAwIiwiYXNzZXQiOiIweDAzNkNiRDUzODQyYzU0MjY2MzRlNzkyOTU0MWVDMjMxOGYzZENGN2UiLCJwYXlUbyI6IjB4MjA5NjkzQmM2YWZjMEM1MzI4YkEzNkZhRjAzQzUxNEVGMzEyMjg3QyIsIm1heFRpbWVvdXRTZWNvbmRzIjo2MCwiZXh0cmEiOnsibmFtZSI6IlVTREMiLCJ2ZXJzaW9uIjoiMiJ9fV19',
    },
  },
  'x-error-types': ['payment_required'],
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: { payment_required: { $ref: '#/components/examples/PaymentRequired' } },
    },
  },
}
export const AlreadyExistsErrorResponse = {
  description: 'The resource already exists.',
  'x-error-types': ['already_exists'],
  content: {
    'application/json': {
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
      examples: { timed_out: { $ref: '#/components/examples/TimedOut' } },
    },
  },
}
export const InvalidSQLQueryErrorResponse = {
  description: 'The underlying SQL string is invalid.',
  'x-error-types': ['invalid_sql_query'],
  content: {
    'application/json': {
      schema: ErrorSchema,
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
      schema: ErrorSchema,
      examples: { client_closed_request: { $ref: '#/components/examples/ClientClosedRequest' } },
    },
  },
}
export const X402VerifyResponseResponse = {
  description: 'Successfully verified payment on the x402 protocol.',
  content: {
    'application/json': {
      schema: type({
        isValid: type('boolean').describe('Indicates whether the payment is valid.'),
        'invalidReason?': X402VerifyInvalidReasonSchema,
        'invalidMessage?': type('string').describe('The message describing the invalid reason.'),
        payer: BlockchainAddressSchema.describe(
          'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
        ),
        'extra?': type('unknown').describe(
          'Optional scheme-specific verify metadata returned by the facilitator.',
        ),
      }),
    },
  },
}
export const X402VerifyInvalidErrorResponse = {
  description: 'Invalid payment verification on the x402 protocol.',
  content: {
    'application/json': {
      schema: X402VerifyPaymentRejectionSchema,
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
      schema: type({
        success: type('boolean').describe(
          'Indicates whether the payment settlement is successful.',
        ),
        'errorReason?': X402SettleErrorReasonSchema,
        'errorMessage?': type('string').describe('The message describing the error reason.'),
        payer: BlockchainAddressSchema.describe(
          'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
        ),
        transaction: type('string')
          .and(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
          .describe(
            'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
          ),
        network: type('string').describe('The network where the settlement occurred.'),
        'amount?': type('string').describe('The amount that was settled, in atomic units.'),
        'extra?': type('unknown').describe(
          'Optional scheme-specific success metadata returned by the facilitator.',
        ),
      }),
    },
  },
}
export const X402SettleErrorResponse = {
  description: 'Unsuccessful payment settlement on the x402 protocol.',
  content: {
    'application/json': {
      schema: X402SettlePaymentRejectionSchema,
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
      schema: type({
        kinds: type(X402SupportedPaymentKindSchema)
          .array()
          .describe('The list of supported payment kinds.'),
        extensions: type('string[]').describe('The list of supported x402 extensions.'),
        signers: type({ '[string]': 'string[]' }).describe(
          'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
        ),
      }),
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

export const getV2AccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'owner?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(
              /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
            )
            .describe(
              'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
            ),
        ).array(),
      ),
      'type?': AccountTypeSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ accounts: type(AccountSchema).array().describe('The list of accounts.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2AccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateAccountRequestSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV2AccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: AccountIdSchema })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV2AccountsAccountIdPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: AccountIdSchema })['~standard'] },
  response: { '~standard': AppliedAccountPolicySchema['~standard'] },
})

export const putV2AccountsAccountIdPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: AccountIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': UpdateAccountPolicyRequestSchema['~standard'] },
  response: { '~standard': AccountPolicySchema['~standard'] },
})

export const deleteV2AccountsAccountIdPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: AccountIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
})

export const getV2AccountsAccountIdBalancesHandler = defineHandler({
  param: { '~standard': type({ accountId: AccountIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(BalancesSchema).and(ListResponseSchema)['~standard'] },
})

export const getV2AccountsAccountIdBalancesAssetHandler = defineHandler({
  param: { '~standard': type({ accountId: AccountIdSchema, asset: AssetSchema })['~standard'] },
  response: { '~standard': BalanceSchema['~standard'] },
})

export const getV2CustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ customers: type(CustomerSchema).array().describe('The list of customers.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2CustomersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateCustomerRequestSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getV2CustomersRequirementsHandler = defineHandler({
  query: {
    '~standard': type({
      customerType: CustomerTypeSchema,
      capabilities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CapabilityNameSchema).array()).and(type('unknown[] >= 1')),
      ),
      'countryCode?': CountryCodeSchema,
      'citizenship?': CountryCodeSchema,
    })['~standard'],
  },
  response: { '~standard': RequirementsMapSchema['~standard'] },
})

export const getV2CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerIdSchema })['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const putV2CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': UpdateCustomerRequestSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const deleteV2CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
})

export const getV2DepositDestinationsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': AccountIdSchema,
      'address?': type('string').describe(
        'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
      ),
      'type?': DepositDestinationTypeSchema,
      'network?': type('string').describe(
        'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
      ),
      'status?': DepositDestinationStatusSchema,
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        depositDestinations: type(DepositDestinationSchema)
          .array()
          .describe('The list of deposit destinations.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2DepositDestinationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateDepositDestinationRequestSchema['~standard'] },
  response: { '~standard': DepositDestinationSchema['~standard'] },
})

export const getV2DepositDestinationsDepositDestinationIdHandler = defineHandler({
  param: { '~standard': type({ depositDestinationId: DepositDestinationIdSchema })['~standard'] },
  response: { '~standard': DepositDestinationSchema['~standard'] },
})

export const getV2TransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': TransferStatusSchema,
      'accountId?': AccountIdSchema,
      'sourceAccountId?': AccountIdSchema,
      'targetAccountId?': AccountIdSchema,
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sourceAsset?': 'string',
      'targetAsset?': 'string',
      'sourceAddress?': BlockchainAddressSchema,
      'targetAddress?': BlockchainAddressSchema,
      'targetEmail?': EmailSchema,
      'transferId?': type('string').and(/^transfer_[a-f0-9\-]{36}$/),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ transfers: type(TransferSchema).array().describe('The list of transfers.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2TransfersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': TransferRequestSchema['~standard'] },
  response: { '~standard': TransferSchema['~standard'] },
})

export const getV2TransfersTransferIdHandler = defineHandler({
  param: {
    '~standard': type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) })['~standard'],
  },
  response: { '~standard': TransferSchema['~standard'] },
})

export const postV2TransfersTransferIdExecuteHandler = defineHandler({
  param: {
    '~standard': type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  response: { '~standard': TransferSchema['~standard'] },
})

export const postV2TransfersTransferIdTravelRuleHandler = defineHandler({
  param: {
    '~standard': type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': DepositTravelRuleRequestSchema['~standard'] },
  response: { '~standard': DepositTravelRuleResponseSchema['~standard'] },
})

export const getV2PaymentSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        paymentSessions: type(PaymentSessionSchema)
          .array()
          .describe('The list of payment sessions.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2PaymentSessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreatePaymentSessionRequestSchema['~standard'] },
  response: { '~standard': PaymentSessionSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  response: { '~standard': PaymentSessionSchema['~standard'] },
})

export const postV2PaymentSessionsPaymentSessionIdCancelHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CancelPaymentSessionRequestSchema['~standard'] },
  response: { '~standard': PaymentSessionSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsHandler = defineHandler(
  {
    param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
    query: {
      '~standard': type({
        addresses: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(BlockchainAddressSchema).array())
            .and(type('1 <= unknown[] <= 5'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      })['~standard'],
    },
    response: { '~standard': WalletAuthorizationOptionsResponseSchema['~standard'] },
  },
)

export const postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': WalletAuthorizationRequestSchema['~standard'] },
  response: { '~standard': AuthorizationSchema['~standard'] },
})

export const postV2PaymentSessionsPaymentSessionIdAuthorizationsX402Handler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'payment-signature?': 'string',
      'x-external-reference-id?': ExternalReferenceIdSchema,
      'x-customer-display-reference-code?': CustomerReferenceCodeSchema,
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  response: { '~standard': AuthorizationSchema['~standard'] },
})

export const postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'cb-authz-id': type('string.uuid')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CoinbaseAuthorizationRequestSchema['~standard'] },
  response: { '~standard': AuthorizationSchema['~standard'] },
})

export const postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': MandateAuthorizationRequestSchema['~standard'] },
  response: { '~standard': AuthorizationSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        authorizations: type(AuthorizationSchema).array().describe('The list of authorizations.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        paymentSessionId: PaymentSessionIdSchema,
        authorizationId: AuthorizationIdSchema,
      })['~standard'],
    },
    response: { '~standard': AuthorizationSchema['~standard'] },
  })

export const getV2PaymentSessionsPaymentSessionIdCapturesHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ captures: type(CaptureSchema).array().describe('The list of captures.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2PaymentSessionsPaymentSessionIdCapturesHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateCaptureRequestSchema['~standard'] },
  response: { '~standard': CaptureSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': CaptureSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdVoidsHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ voids: type(VoidSchema).array().describe('The list of voids.') })).and(
      ListResponseSchema,
    )['~standard'],
  },
})

export const postV2PaymentSessionsPaymentSessionIdVoidsHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateVoidRequestSchema['~standard'] },
  response: { '~standard': VoidSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdVoidsVoidIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': VoidSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdRefundsHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ refunds: type(RefundSchema).array().describe('The list of refunds.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2PaymentSessionsPaymentSessionIdRefundsHandler = defineHandler({
  param: { '~standard': type({ paymentSessionId: PaymentSessionIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateRefundRequestSchema['~standard'] },
  response: { '~standard': RefundSchema['~standard'] },
})

export const getV2PaymentSessionsPaymentSessionIdRefundsRefundIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': RefundSchema['~standard'] },
})

export const getV2MandatesHandler = defineHandler({
  query: {
    '~standard': type({
      'address?': BlockchainAddressSchema,
      'network?': PaymentSourceNetworkSchema,
      'status?': MandateStatusSchema,
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ mandates: type(MandateSchema).array().describe('The list of mandates.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2MandatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateMandateRequestSchema['~standard'] },
  response: { '~standard': MandateSchema['~standard'] },
})

export const getV2MandatesMandateIdHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  response: { '~standard': MandateSchema['~standard'] },
})

export const postV2MandatesMandateIdCancelHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CancelMandateRequestSchema['~standard'] },
  response: { '~standard': MandateSchema['~standard'] },
})

export const getV2MandatesMandateIdRevocationsHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        revocations: type(RevocationSchema)
          .array()
          .describe('The list of revocations for the mandate, most recent first.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2MandatesMandateIdRevocationsRevocationIdHandler = defineHandler({
  param: {
    '~standard': type({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': RevocationSchema['~standard'] },
})

export const postV2MandatesMandateIdRevocationsWalletHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': WalletRevocationRequestSchema['~standard'] },
  response: { '~standard': RevocationSchema['~standard'] },
})

export const getV2MandatesMandateIdRevocationsWalletOptionsHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  response: { '~standard': WalletMandateRevocationOptionsResponseSchema['~standard'] },
})

export const getV2MandatesMandateIdApprovalsHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        approvals: type(ApprovalSchema)
          .array()
          .describe('The list of approvals for the mandate, most recent first.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2MandatesMandateIdApprovalsApprovalIdHandler = defineHandler({
  param: {
    '~standard': type({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema })['~standard'],
  },
  response: { '~standard': ApprovalSchema['~standard'] },
})

export const postV2MandatesMandateIdApprovalsWalletHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': WalletApprovalRequestSchema['~standard'] },
  response: { '~standard': ApprovalSchema['~standard'] },
})

export const getV2MandatesMandateIdApprovalsWalletOptionsHandler = defineHandler({
  param: { '~standard': type({ mandateId: MandateIdSchema })['~standard'] },
  query: {
    '~standard': type({
      addresses: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(BlockchainAddressSchema).array())
          .and(type('1 <= unknown[] <= 5'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'network?': PaymentSourceNetworkSchema,
      'asset?': AssetSchema,
    })['~standard'],
  },
  response: { '~standard': WalletMandateApprovalOptionsResponseSchema['~standard'] },
})

export const postV2AcceptanceTopUpLinksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateTopUpLinkRequestSchema['~standard'] },
  response: { '~standard': TopUpLinkSchema['~standard'] },
})

export const getV2DisbursementsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'status?': PaymentActionStatusSchema,
      'sourceAccountId?': 'string',
      'externalReferenceId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        disbursements: type(DisbursementSchema).array().describe('The list of disbursements.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2DisbursementsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateDisbursementRequestSchema['~standard'] },
  response: { '~standard': DisbursementSchema['~standard'] },
})

export const getV2DisbursementsDisbursementIdHandler = defineHandler({
  param: { '~standard': type({ disbursementId: DisbursementIdSchema })['~standard'] },
  response: { '~standard': DisbursementSchema['~standard'] },
})

export const getV2EndUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'createdAt=asc' | 'createdAt=desc'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ endUsers: type(EndUserSchema).array().describe('The list of end users.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EndUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'userId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
        ),
      authenticationMethods: AuthenticationMethodsSchema,
      'evmAccount?': type({
        'createSmartAccount?': type('boolean').describe(
          'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
        ),
        'enableSpendPermissions?': type('boolean').describe(
          'If true, enables spend permissions for the EVM smart account.',
        ),
      }).describe('Configuration for creating an EVM account for the end user.'),
      'solanaAccount?': type({
        'createSmartAccount?': type('boolean').describe(
          'Only false is a valid option since currently smart accounts on Solana are not supported.',
        ),
      }).describe('Configuration for creating a Solana account for the end user.'),
    })['~standard'],
  },
  response: { '~standard': EndUserSchema['~standard'] },
})

export const postV2EndUsersAuthValidateTokenHandler = defineHandler({
  json: {
    '~standard': type({
      accessToken: type('string').describe('The access token in JWT format to verify.'),
    }).describe("The request body for a developer to verify an end user's access token.")[
      '~standard'
    ],
  },
  response: { '~standard': EndUserSchema['~standard'] },
})

export const getV2EndUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  response: { '~standard': EndUserSchema['~standard'] },
})

export const getV2EndUsersLookupHandler = defineHandler({
  query: {
    '~standard': type({
      'email?': EmailSchema,
      'oauthProvider?': OAuth2ProviderTypeSchema,
      'oauthSubject?': 'string',
      'phoneNumber?': PhoneNumberSchema,
      'siweAddress?': BlockchainAddressSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      endUsers: type(EndUserSchema).array().describe('The list of end users matching the lookup.'),
    })['~standard'],
  },
})

export const postV2EndUsersUserIdEvmHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ evmAccount: EndUserEvmAccountSchema })['~standard'] },
})

export const postV2EndUsersUserIdEvmSmartAccountHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'enableSpendPermissions?': type('boolean').describe(
        'If true, enables spend permissions for the EVM smart account.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ evmSmartAccount: EndUserEvmSmartAccountSchema })['~standard'] },
})

export const postV2EndUsersUserIdSolanaHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ solanaAccount: EndUserSolanaAccountSchema })['~standard'] },
})

export const postV2EndUsersImportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      userId: type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
        ),
      authenticationMethods: AuthenticationMethodsSchema,
      encryptedPrivateKey: type('string').describe(
        "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
      ),
      keyType: type("'evm' | 'solana'").describe(
        'The type of key being imported. Determines what type of account will be associated for the end user.',
      ),
    })['~standard'],
  },
  response: { '~standard': EndUserSchema['~standard'] },
})

export const getV2EmbeddedWalletApiEvmBorrowProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
      'network?': BorrowProductNetworkSchema,
      'protocol?': BorrowProductProtocolSchema,
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        borrowProducts: type(BorrowProductSchema)
          .array()
          .describe(
            'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
          ),
      }).describe('Response containing a list of borrow products.'),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdHandler = defineHandler({
  param: { '~standard': type({ borrowProductId: BorrowProductIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  response: { '~standard': BorrowProductSchema['~standard'] },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
      transaction: type('string').describe(
        'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
      ),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signedTransaction: type('string').describe(
        'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
      network: type(
        "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
      ).describe('The network to send the transaction to.'),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
      transaction: type('string').describe(
        'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionHash: type('string').describe(
        'The hash of the transaction, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: BlockchainAddressSchema,
      asset: AssetSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      to: BlockchainAddressSchema.describe('The 0x-prefixed address of the recipient.'),
      amount: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
      network: type(
        "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
      ).describe('The EVM network to send USDC on.'),
      'useCdpPaymaster?': type('boolean').describe(
        'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
      ),
      'paymasterUrl?': UrlSchema.describe(
        "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
      ),
      'paymasterContext?': PaymasterContextSchema,
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'transactionHash?': type('string | null').describe(
        'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
      ),
      'userOpHash?': type('string | null').describe(
        'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
      ),
    })['~standard'],
  },
})

export const getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'vaultIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VaultIdSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        lendPositions: type(LendPositionSchema)
          .array()
          .describe('The lend positions on this page. Empty when no matching positions remain.'),
      }).describe("The account's non-zero lend positions in project-owned vaults."),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: BlockchainAddressSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
  json: { '~standard': EoaVaultDepositRequestSchema['~standard'] },
  response: { '~standard': EoaVaultDepositResponseSchema['~standard'] },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: BlockchainAddressSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
  json: { '~standard': EoaVaultWithdrawRequestSchema['~standard'] },
  response: { '~standard': EoaVaultWithdrawResponseSchema['~standard'] },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
      message: type('string').describe('The message to sign.'),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signature: type('string').describe(
        'The signature of the message, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
      typedData: EIP712MessageSchema,
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signature: type('string').describe(
        'The signature of the typed data, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const getV2EmbeddedWalletApiEndUsersUserIdDelegationHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      expiresAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date until which the delegation is valid.'),
    })['~standard'],
  },
})

export const deleteV2EmbeddedWalletApiEndUsersUserIdDelegationHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-developer-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': RevokeDelegationRequestSchema['~standard'] },
})

export const postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-developer-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': RevokeDelegationRequestSchema['~standard'] },
})

export const getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: BlockchainAddressSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      expiresAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date until which the delegation is valid.'),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: BlockchainAddressSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      expiresAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date until which the delegation is valid.'),
      walletSecretId: type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      expiresAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date until which the delegation is valid.'),
    })['~standard'],
  },
})

export const deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    json: { '~standard': RevokeDelegationRequestSchema['~standard'] },
  },
)

export const postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    json: { '~standard': RevokeDelegationRequestSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The 0x-prefixed address of the EVM account to delegate.'),
      network: EvmEip7702DelegationNetworkSchema,
      'enableSpendPermissions?': type('boolean').describe(
        'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
      ),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      delegationOperationId: type('string.uuid').describe(
        'The unique identifier for the delegation operation. Use this to poll the operation status.',
      ),
    })['~standard'],
  },
})

export const getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    response: { '~standard': EvmUserOperationSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        network: EvmUserOperationNetworkSchema,
        calls: type(EvmCallSchema)
          .array()
          .describe('The list of calls to make from the Smart Account.'),
        useCdpPaymaster: type('boolean').describe(
          'Whether to use the CDP Paymaster for the user operation.',
        ),
        'paymasterUrl?': UrlSchema.describe(
          'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
        ),
        'paymasterContext?': PaymasterContextSchema,
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
        'dataSuffix?': type('string')
          .and(/^0x[0-9a-fA-F]+$/)
          .describe(
            'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
          ),
      })['~standard'],
    },
    response: { '~standard': EvmUserOperationSchema['~standard'] },
  })

export const getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    response: {
      '~standard': type(
        type({
          borrowPositions: type(BorrowPositionSchema)
            .array()
            .describe('The borrow positions held by the smart account.'),
        }).describe('Response containing a list of borrow positions.'),
      ).and(ListResponseSchema)['~standard'],
    },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
    json: { '~standard': CreateBorrowPositionRequestSchema['~standard'] },
    response: { '~standard': EvmUserOperationSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
    json: { '~standard': AdjustBorrowPositionRequestSchema['~standard'] },
    response: { '~standard': EvmUserOperationSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
    json: { '~standard': CloseBorrowPositionRequestSchema['~standard'] },
    response: { '~standard': EvmUserOperationSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
    json: { '~standard': SmartAccountVaultDepositRequestSchema['~standard'] },
    response: { '~standard': SmartAccountVaultDepositResponseSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawHandler =
  defineHandler({
    param: {
      '~standard': type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      })['~standard'],
    },
    query: {
      '~standard': type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-wallet-auth': 'string' })['~standard'] },
    json: { '~standard': SmartAccountVaultWithdrawRequestSchema['~standard'] },
    response: { '~standard': SmartAccountVaultWithdrawResponseSchema['~standard'] },
  })

export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('The base58 encoded address of the Solana account belonging to the end user.'),
      message: type('string').describe('The base64 encoded arbitrary message to sign.'),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signature: type('string').describe(
        'The signature of the message, as a base58 encoded string.',
      ),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('The base58 encoded address of the Solana account belonging to the end user.'),
      'network?': type("'solana' | 'solana-devnet'").describe(
        'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
      ),
      transaction: type('string').describe('The base64 encoded transaction to sign.'),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signedTransaction: type('string').describe('The base64 encoded signed transaction.'),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      paymentRequired: X402PaymentRequiredSchema.describe(
        'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
      ),
      acceptsIndex: type('number.integer >= 0').describe(
        'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
      ),
      address: type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe("The base58 encoded address of the end user's Solana account to sign with."),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      paymentPayload: X402PaymentPayloadSchema.describe(
        'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
      ),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      address: type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('The base58 encoded address of the Solana account belonging to the end user.'),
      network: type("'solana' | 'solana-devnet'").describe(
        'The Solana network to send the transaction to.',
      ),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
      transaction: type('string').describe(
        'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
      ),
      'useCdpSponsor?': type('boolean').describe(
        'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
    })['~standard'],
  },
})

export const postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
      address: BlockchainAddressSchema,
      asset: AssetSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projectID?': type('string').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-wallet-auth?': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-developer-auth?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      to: BlockchainAddressSchema.describe('The base58 encoded address of the recipient.'),
      amount: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
      network: type("'solana' | 'solana-devnet'").describe('The Solana network to send USDC on.'),
      'createRecipientAta?': type('boolean').describe(
        "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
      ),
      'walletSecretId?': type('string')
        .and(/^[a-zA-Z0-9-]{1,100}$/)
        .describe(
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        ),
      'useCdpSponsor?': type('boolean').describe(
        'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
    })['~standard'],
  },
})

export const getV2EvmAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ accounts: type(EvmAccountSchema).array().describe('The list of EVM accounts.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EvmAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
        ),
      'accountPolicy?': type('string')
        .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .describe('The ID of the account-level policy to apply to the account.'),
    })['~standard'],
  },
  response: { '~standard': EvmAccountSchema['~standard'] },
})

export const getV2EvmAccountsAddressHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  response: { '~standard': EvmAccountSchema['~standard'] },
})

export const putV2EvmAccountsAddressHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
        ),
      'accountPolicy?': type('string')
        .and(/(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/)
        .describe(
          'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
        ),
    })['~standard'],
  },
  response: { '~standard': EvmAccountSchema['~standard'] },
})

export const getV2EvmAccountsByNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': EvmAccountSchema['~standard'] },
})

export const postV2EvmAccountsAddressSendTransactionHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      network: type(
        "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
      ).describe('The network to send the transaction to.'),
      transaction: type('string').describe(
        'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionHash: type('string').describe(
        'The hash of the transaction, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EvmAccountsAddressSignTransactionHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      transaction: type('string').describe(
        'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signedTransaction: type('string').describe(
        'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EvmAccountsAddressSignHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({ hash: type('string').describe('The arbitrary 32 byte hash to sign.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      signature: type('string').describe('The signature of the hash, as a 0x-prefixed hex string.'),
    })['~standard'],
  },
})

export const postV2EvmAccountsAddressSignMessageHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({ message: type('string').describe('The message to sign.') })['~standard'],
  },
  response: {
    '~standard': type({
      signature: type('string').describe(
        'The signature of the message, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EvmAccountsAddressSignTypedDataHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': EIP712MessageSchema['~standard'] },
  response: {
    '~standard': type({
      signature: type('string').describe(
        'The signature of the typed data, as a 0x-prefixed hex string.',
      ),
    })['~standard'],
  },
})

export const postV2EvmAccountsAddressEip7702DelegationHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      network: EvmEip7702DelegationNetworkSchema,
      'enableSpendPermissions?': type('boolean').describe(
        'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      delegationOperationId: type('string.uuid').describe(
        'The unique identifier for the delegation operation. Use this to poll the operation status.',
      ),
    })['~standard'],
  },
})

export const getV2EvmEip7702DelegationOperationsDelegationOperationIdHandler = defineHandler({
  param: {
    '~standard': type({ delegationOperationId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': EvmEip7702DelegationOperationSchema['~standard'] },
})

export const getV2EvmSmartAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        accounts: type(EvmSmartAccountSchema).array().describe('The list of Smart Accounts.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EvmSmartAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      owners: type(type('string').and(/^0x[0-9a-fA-F]{40}$/))
        .array()
        .describe(
          'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
        ),
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
        ),
    })['~standard'],
  },
  response: { '~standard': EvmSmartAccountSchema['~standard'] },
})

export const getV2EvmSmartAccountsByNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': EvmSmartAccountSchema['~standard'] },
})

export const postV2EvmAccountsImportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      encryptedPrivateKey: type('string').describe(
        "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
      ),
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
        ),
      'accountPolicy?': type('string')
        .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .describe('The ID of the account-level policy to apply to the account.'),
    })['~standard'],
  },
  response: { '~standard': EvmAccountSchema['~standard'] },
})

export const postV2EvmAccountsAddressExportHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      exportEncryptionKey: type('string').describe(
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      encryptedPrivateKey: type('string').describe(
        'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
      ),
    })['~standard'],
  },
})

export const postV2EvmAccountsExportByNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      exportEncryptionKey: type('string').describe(
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      encryptedPrivateKey: type('string').describe(
        'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
      ),
    })['~standard'],
  },
})

export const getV2EvmSmartAccountsAddressHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  response: { '~standard': EvmSmartAccountSchema['~standard'] },
})

export const putV2EvmSmartAccountsAddressHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
        ),
    })['~standard'],
  },
  response: { '~standard': EvmSmartAccountSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressUserOperationsHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  json: {
    '~standard': type({
      network: EvmUserOperationNetworkSchema,
      calls: type(EvmCallSchema)
        .array()
        .describe('The list of calls to make from the Smart Account.'),
      'paymasterUrl?': UrlSchema.describe(
        'The URL of the paymaster to use for the user operation.',
      ),
      'paymasterContext?': PaymasterContextSchema,
      'dataSuffix?': type('string')
        .and(/^0x[0-9a-fA-F]+$/)
        .describe(
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
        ),
    })['~standard'],
  },
  response: { '~standard': EvmUserOperationSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-wallet-auth': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      network: EvmUserOperationNetworkSchema,
      calls: type(EvmCallSchema)
        .array()
        .describe('The list of calls to make from the Smart Account.'),
      'paymasterUrl?': UrlSchema.describe(
        'The URL of the paymaster to use for the user operation.',
      ),
      'paymasterContext?': PaymasterContextSchema,
    })['~standard'],
  },
  response: { '~standard': EvmUserOperationSchema['~standard'] },
})

export const getV2EvmSmartAccountsAddressUserOperationsUserOpHashHandler = defineHandler({
  param: {
    '~standard': type({
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
    })['~standard'],
  },
  response: { '~standard': EvmUserOperationSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendHandler = defineHandler({
  param: {
    '~standard': type({
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
      signature: type('string').describe(
        'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
      ),
    })['~standard'],
  },
  response: { '~standard': EvmUserOperationSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressSpendPermissionsHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': CreateSpendPermissionRequestSchema['~standard'] },
  response: { '~standard': EvmUserOperationSchema['~standard'] },
})

export const getV2EvmSmartAccountsAddressSpendPermissionsListHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        spendPermissions: type(SpendPermissionResponseObjectSchema)
          .array()
          .describe('The spend permissions for the smart account.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EvmSmartAccountsAddressSpendPermissionsRevokeHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': RevokeSpendPermissionRequestSchema['~standard'] },
  response: { '~standard': EvmUserOperationSchema['~standard'] },
})

export const getV2LendVaultsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        vaults: type(VaultSchema).array().describe('The list of vaults created by the project.'),
      }).describe('Response containing a list of vaults.'),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2LendVaultsVaultIdHandler = defineHandler({
  param: { '~standard': type({ vaultId: VaultIdSchema })['~standard'] },
  response: { '~standard': VaultSchema['~standard'] },
})

export const getV2LendPositionsHandler = defineHandler({
  query: {
    '~standard': type({
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      'vaultIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VaultIdSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        lendPositions: type(LendPositionSchema)
          .array()
          .describe('The lend positions on this page. Empty when no matching positions remain.'),
      }).describe(
        'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
      ),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EvmAccountsAddressLendRedeemFeesHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': EoaVaultRedeemFeesRequestSchema['~standard'] },
  response: { '~standard': EoaVaultRedeemFeesResponseSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressLendRedeemFeesHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': SmartAccountVaultRedeemFeesRequestSchema['~standard'] },
  response: { '~standard': SmartAccountVaultRedeemFeesResponseSchema['~standard'] },
})

export const postV2EvmAccountsAddressLendDepositHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': DepositToVaultWithEvmAccountRequestSchema['~standard'] },
  response: { '~standard': EoaVaultDepositResponseSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressLendDepositHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': DepositToVaultWithEvmSmartAccountRequestSchema['~standard'] },
  response: { '~standard': SmartAccountVaultDepositResponseSchema['~standard'] },
})

export const postV2EvmAccountsAddressLendWithdrawHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': WithdrawFromVaultWithEvmAccountRequestSchema['~standard'] },
  response: { '~standard': EoaVaultWithdrawResponseSchema['~standard'] },
})

export const postV2EvmSmartAccountsAddressLendWithdrawHandler = defineHandler({
  param: { '~standard': type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': WithdrawFromVaultWithEvmSmartAccountRequestSchema['~standard'] },
  response: { '~standard': SmartAccountVaultWithdrawResponseSchema['~standard'] },
})

export const getV2EvmSwapsQuoteHandler = defineHandler({
  query: {
    '~standard': type({
      network: EvmSwapsNetworkSchema,
      toToken: ToTokenSchema,
      fromToken: FromTokenSchema,
      fromAmount: FromAmountSchema,
      taker: TakerSchema,
      'signerAddress?': SignerAddressSchema,
      'gasPrice?': GasPriceSchema,
      'slippageBps?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000')
        .describe(
          'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
        ),
    })['~standard'],
  },
  response: { '~standard': GetSwapPriceResponseWrapperSchema['~standard'] },
})

export const postV2EvmSwapsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      network: EvmSwapsNetworkSchema,
      toToken: type('string')
        .and(/^0x[a-fA-F0-9]{40}$/)
        .describe('The 0x-prefixed contract address of the token to receive.'),
      fromToken: type('string')
        .and(/^0x[a-fA-F0-9]{40}$/)
        .describe('The 0x-prefixed contract address of the token to send.'),
      fromAmount: type('string')
        .and(/^\d+$/)
        .describe(
          'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
        ),
      taker: type('string')
        .and(/^0x[a-fA-F0-9]{40}$/)
        .describe(
          'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
        ),
      'signerAddress?': type('string')
        .and(/^0x[a-fA-F0-9]{40}$/)
        .describe(
          'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
        ),
      'gasPrice?': type('string')
        .and(/^\d+$/)
        .describe(
          'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
        ),
      'slippageBps?': type('number.integer >= 0 & number.integer <= 10000').describe(
        'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSwapQuoteResponseWrapperSchema['~standard'] },
})

export const getV2EvmTokenBalancesNetworkAddressHandler = defineHandler({
  param: {
    '~standard': type({
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      network: ListEvmTokenBalancesNetworkSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        balances: type(TokenBalanceSchema).array().describe('The list of EVM token balances.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2EvmFaucetHandler = defineHandler({
  json: {
    '~standard': type({
      network: type("'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'").describe(
        'The network to request funds from.',
      ),
      address: type('string')
        .and(/^0x[0-9a-fA-F]{40}$/)
        .describe('The address to request funds to, which is a 0x-prefixed hexadecimal string.'),
      token: type("'eth' | 'usdc' | 'eurc' | 'cbbtc'").describe('The token to request funds for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionHash: type('string').describe(
        'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
      ),
    })['~standard'],
  },
})

export const getV2PolicyEnginePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'groupType?': PolicyGroupTypeSchema,
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'scope?': "'project' | 'account'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ policies: type(PolicySchema).array().describe('The list of policies.') }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2PolicyEnginePoliciesHandler = defineHandler({
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      scope: type("'project' | 'account'").describe('The scope of the policy.'),
      'description?': type('string')
        .and(/^[A-Za-z0-9 ,.]{1,50}$/)
        .describe(
          'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
        ),
      rules: PolicyRulesSchema,
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV2PolicyEngineSimulateHandler = defineHandler({
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  json: { '~standard': SimulatePoliciesRequestSchema['~standard'] },
  response: { '~standard': PolicySimulationResultSchema['~standard'] },
})

export const getV2PolicyEnginePoliciesPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string').and(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const putV2PolicyEnginePoliciesPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string').and(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/^[A-Za-z0-9 ,.]{1,50}$/)
        .describe(
          'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
        ),
      rules: PolicyRulesSchema,
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const deleteV2PolicyEnginePoliciesPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string').and(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
})

export const postV2PolicyEnginePoliciesPolicyIdPauseHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string').and(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': PausePolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV2PolicyEnginePoliciesPolicyIdResumeHandler = defineHandler({
  param: {
    '~standard': type({
      policyId: type('string').and(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'groupType?': PolicyGroupTypeSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const getV2SolanaAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        accounts: type(SolanaAccountSchema).array().describe('The list of Solana accounts.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2SolanaAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
        ),
      'accountPolicy?': type('string')
        .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .describe('The ID of the account-level policy to apply to the account.'),
    })['~standard'],
  },
  response: { '~standard': SolanaAccountSchema['~standard'] },
})

export const getV2SolanaAccountsAddressHandler = defineHandler({
  param: {
    '~standard': type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': SolanaAccountSchema['~standard'] },
})

export const putV2SolanaAccountsAddressHandler = defineHandler({
  param: {
    '~standard': type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
        ),
      'accountPolicy?': type('string')
        .and(/(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/)
        .describe(
          'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
        ),
    })['~standard'],
  },
  response: { '~standard': SolanaAccountSchema['~standard'] },
})

export const getV2SolanaAccountsByNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': SolanaAccountSchema['~standard'] },
})

export const postV2SolanaAccountsImportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      encryptedPrivateKey: type('string').describe(
        "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
      ),
      'name?': type('string')
        .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
        .describe(
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
        ),
    })['~standard'],
  },
  response: { '~standard': SolanaAccountSchema['~standard'] },
})

export const postV2SolanaAccountsAddressExportHandler = defineHandler({
  param: {
    '~standard': type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      exportEncryptionKey: type('string').describe(
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      encryptedPrivateKey: type('string').describe(
        'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
      ),
    })['~standard'],
  },
})

export const postV2SolanaAccountsExportByNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      exportEncryptionKey: type('string').describe(
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      encryptedPrivateKey: type('string').describe(
        'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
      ),
    })['~standard'],
  },
})

export const postV2SolanaAccountsAddressSignTransactionHandler = defineHandler({
  param: {
    '~standard': type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'network?': type("'solana' | 'solana-devnet'").describe(
        'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
      ),
      transaction: type('string').describe('The base64 encoded transaction to sign.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signedTransaction: type('string').describe('The base64 encoded signed transaction.'),
    })['~standard'],
  },
})

export const postV2SolanaAccountsAddressSignMessageHandler = defineHandler({
  param: {
    '~standard': type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      message: type('string').describe('The arbitrary message to sign.'),
      'encoding?': type("'utf8' | 'base64'").describe(
        'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      signature: type('string').describe(
        'The signature of the message, as a base58 encoded string.',
      ),
    })['~standard'],
  },
})

export const postV2SolanaAccountsSendTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-wallet-auth': 'string',
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      network: type("'solana' | 'solana-devnet'").describe(
        'The Solana network to send the transaction to.',
      ),
      transaction: type('string').describe(
        'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
      ),
      'useCdpSponsor?': type('boolean').describe(
        'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
    })['~standard'],
  },
})

export const postV2SolanaFaucetHandler = defineHandler({
  json: {
    '~standard': type({
      address: type('string')
        .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
        .describe('The address to request funds to, which is a base58-encoded string.'),
      token: type("'sol' | 'usdc' | 'cbtusd'").describe('The token to request funds for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      transactionSignature: type('string').describe(
        'The signature identifying the transaction that requested the funds.',
      ),
    })['~standard'],
  },
})

export const getV2SolanaTokenBalancesNetworkAddressHandler = defineHandler({
  param: {
    '~standard': type({
      address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
      network: ListSolanaTokenBalancesNetworkSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        balances: type(SolanaTokenBalanceSchema)
          .array()
          .describe('The list of Solana token balances.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const postV2DataQueryRunHandler = defineHandler({
  json: { '~standard': OnchainDataQuerySchema['~standard'] },
  response: { '~standard': OnchainDataResultSchema['~standard'] },
})

export const getV2DataQueryGrammarHandler = defineHandler({
  response: {
    '~standard': type('string').describe('The ANTLR4 grammar for the SQL API.')['~standard'],
  },
})

export const getV2DataQuerySchemaHandler = defineHandler({
  query: {
    '~standard': type({
      'database?': "'base' | 'base_sepolia' | 'solana' | 'hyperevm'",
      'table?': 'string',
    })['~standard'],
  },
  response: { '~standard': OnchainDataSchemaResponseSchema['~standard'] },
})

export const getV2DataEvmTokenOwnershipNetworkAddressHandler = defineHandler({
  param: {
    '~standard': type({
      network: "'base' | 'base-sepolia'",
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
    })['~standard'],
  },
  response: { '~standard': AccountTokenAddressesResponseSchema['~standard'] },
})

export const getV2DataEvmTokenBalancesNetworkAddressHandler = defineHandler({
  param: {
    '~standard': type({
      address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      network: ListEvmTokenBalancesNetworkSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        balances: type(TokenBalanceSchema).array().describe('The list of EVM token balances.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2DataWebhooksSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSubscriptionListResponseSchema['~standard'] },
})

export const postV2DataWebhooksSubscriptionsHandler = defineHandler({
  json: { '~standard': WebhookSubscriptionRequestSchema['~standard'] },
  response: { '~standard': WebhookSubscriptionResponseSchema['~standard'] },
})

export const getV2DataWebhooksSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })['~standard'],
  },
  response: { '~standard': WebhookSubscriptionResponseSchema['~standard'] },
})

export const putV2DataWebhooksSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })['~standard'],
  },
  json: { '~standard': WebhookSubscriptionUpdateRequestSchema['~standard'] },
  response: { '~standard': WebhookSubscriptionResponseSchema['~standard'] },
})

export const deleteV2DataWebhooksSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })['~standard'],
  },
})

export const getV2DataWebhooksSubscriptionsSubscriptionIdEventsHandler = defineHandler({
  param: {
    '~standard': type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'eventId?': 'string.uuid',
      'minCreatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxCreatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'eventTypeNames?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookEventListResponseSchema['~standard'] },
})

export const getV2DataWebhooksSubscriptionsSubscriptionIdMatchesHandler = defineHandler({
  param: {
    '~standard': type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
      'eventId?': type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      'minCreatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxCreatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'eventTypes?': 'string',
      'status?': WebhookMatchStatusSchema,
    })['~standard'],
  },
  response: { '~standard': WebhookMatchListResponseSchema['~standard'] },
})

export const getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      matchId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
    })['~standard'],
  },
  response: { '~standard': WebhookMatchResponseSchema['~standard'] },
})

export const getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesHandler = defineHandler({
  param: {
    '~standard': type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
      'matchId?': type('string.uuid').and(/^[a-f0-9\-]{36}$/),
    })['~standard'],
  },
  response: { '~standard': WebhookDeliveryListResponseSchema['~standard'] },
})

export const getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        deliveryId: 'string',
      })['~standard'],
    },
    response: { '~standard': WebhookDeliveryResponseSchema['~standard'] },
  })

export const postV2X402VerifyHandler = defineHandler({
  json: {
    '~standard': type({
      x402Version: X402VersionSchema,
      paymentPayload: X402PaymentPayloadSchema,
      paymentRequirements: X402PaymentRequirementsSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      isValid: type('boolean').describe('Indicates whether the payment is valid.'),
      'invalidReason?': X402VerifyInvalidReasonSchema,
      'invalidMessage?': type('string').describe('The message describing the invalid reason.'),
      payer: BlockchainAddressSchema.describe(
        'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
      ),
      'extra?': type('unknown').describe(
        'Optional scheme-specific verify metadata returned by the facilitator.',
      ),
    })['~standard'],
  },
})

export const postV2X402SettleHandler = defineHandler({
  json: {
    '~standard': type({
      x402Version: X402VersionSchema,
      paymentPayload: X402PaymentPayloadSchema,
      paymentRequirements: X402PaymentRequirementsSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: type('boolean').describe('Indicates whether the payment settlement is successful.'),
      'errorReason?': X402SettleErrorReasonSchema,
      'errorMessage?': type('string').describe('The message describing the error reason.'),
      payer: BlockchainAddressSchema.describe(
        'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
      ),
      transaction: type('string')
        .and(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
        .describe(
          'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
        ),
      network: type('string').describe('The network where the settlement occurred.'),
      'amount?': type('string').describe('The amount that was settled, in atomic units.'),
      'extra?': type('unknown').describe(
        'Optional scheme-specific success metadata returned by the facilitator.',
      ),
    })['~standard'],
  },
})

export const getV2X402SupportedHandler = defineHandler({
  response: {
    '~standard': type({
      kinds: type(X402SupportedPaymentKindSchema)
        .array()
        .describe('The list of supported payment kinds.'),
      extensions: type('string[]').describe('The list of supported x402 extensions.'),
      signers: type({ '[string]': 'string[]' }).describe(
        'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
      ),
    })['~standard'],
  },
})

export const getV2X402DiscoveryResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': X402DiscoveryResourcesResponseSchema['~standard'] },
})

export const getV2X402DiscoveryMerchantHandler = defineHandler({
  query: {
    '~standard': type({
      payTo: BlockchainAddressSchema,
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': X402DiscoveryMerchantResponseSchema['~standard'] },
})

export const getV2X402DiscoverySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type('string').narrow(
        (data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'),
      ),
      'network?': 'string',
      'asset?': 'string',
      'scheme?': 'string',
      'payTo?': BlockchainAddressSchema,
      'urlSubstring?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'maxUsdPrice?': 'string',
      'extensions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 5')),
      ),
      'bundleSlugs?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
          ).array(),
        ).and(type('unknown[] <= 5')),
      ),
      'curatedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
    })['~standard'],
  },
  response: { '~standard': X402SearchResourcesResponseSchema['~standard'] },
})

export const postV2X402DiscoveryMcpHandler = defineHandler({
  json: { '~standard': X402McpRequestSchema['~standard'] },
  response: { '~standard': X402McpResponseSchema['~standard'] },
})

export const getV2X402DiscoveryBundlesHandler = defineHandler({
  response: { '~standard': X402BundlesResponseSchema['~standard'] },
})

export const getV2X402DiscoveryBundlesBundleSlugHandler = defineHandler({
  param: {
    '~standard': type({
      bundleSlug: type('string')
        .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  response: { '~standard': X402BundleResponseSchema['~standard'] },
})

export const postV2X402ValidateHandler = defineHandler({
  json: { '~standard': X402ValidateRequestSchema['~standard'] },
  response: { '~standard': X402ValidateResponseSchema['~standard'] },
})

export const postV2OnrampVerificationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': InitiateOnrampVerificationRequestSchema['~standard'] },
  response: { '~standard': OnrampVerificationInitiationSchema['~standard'] },
})

export const postV2OnrampVerificationsVerificationIdSubmitHandler = defineHandler({
  param: { '~standard': type({ verificationId: OnrampVerificationIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-idempotency-key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': SubmitOnrampVerificationRequestSchema['~standard'] },
  response: { '~standard': OnrampVerificationConfirmationSchema['~standard'] },
})

export const postV2OnrampOrdersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-onramp-partner-id?': type('string.uuid').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'agreementAcceptedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
      ),
      destinationAddress: BlockchainAddressSchema.describe(
        'The address the purchased crypto will be sent to.',
      ),
      destinationNetwork: type('string').describe(
        "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
      ),
      'email?': type('string').describe(
        'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
      ),
      'isQuote?': type('boolean').describe(
        'If true, this API will return a quote without creating any transaction.',
      ),
      'partnerOrderRef?': type('string').describe('Optional partner order reference ID.'),
      partnerUserRef: type('string').describe(
        'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
      ),
      'paymentAmount?': type('string').describe(
        'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
      ),
      paymentCurrency: type('string').describe('The fiat currency to be converted to crypto.'),
      paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
      'phoneNumber?': type('string').describe(
        'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
      ),
      'phoneNumberVerifiedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
      ),
      'smsVerificationId?': OnrampVerificationIdSchema.describe(
        "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
      ),
      'emailVerificationId?': OnrampVerificationIdSchema.describe(
        "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
      ),
      'purchaseAmount?': type('string').describe(
        'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
      ),
      purchaseCurrency: type('string').describe(
        "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
      ),
      'clientIp?': type('string').describe(
        'The IP address of the end user requesting the onramp transaction.',
      ),
      'domain?': type('string').describe(
        'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
      ),
      'locale?': type('string')
        .and(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)
        .describe(
          "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
        ),
      'userAuthToken?': OnrampUserAuthTokenSchema.describe(
        'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      order: OnrampOrderSchema,
      'paymentLink?': OnrampPaymentLinkSchema,
      'userAuthToken?': OnrampUserAuthTokenSchema.describe(
        'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
      ),
    })['~standard'],
  },
})

export const getV2OnrampOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: type('string').and(/^[a-f0-9\-]{36}$/) })['~standard'] },
  response: { '~standard': type({ order: OnrampOrderSchema })['~standard'] },
})

export const postV2OnrampSessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-onramp-partner-id?': type('string.uuid').and(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
      ),
    })['~standard'],
  },
  json: { '~standard': OnrampSessionRequestSchema['~standard'] },
  response: {
    '~standard': type({ session: OnrampSessionSchema, 'quote?': OnrampQuoteSchema })['~standard'],
  },
})

export const postV2OnrampMobileSessionsChallengesHandler = defineHandler({
  json: {
    '~standard': type(OnrampSessionRequestSchema).and(type({ redirectUrl: 'unknown' }))[
      '~standard'
    ],
  },
  response: { '~standard': OnrampMobileChallengeSchema['~standard'] },
})

export const postV2OnrampMobileSessionsHandler = defineHandler({
  json: { '~standard': CreateOnrampMobileSessionRequestSchema['~standard'] },
  response: { '~standard': type({ session: OnrampSessionSchema })['~standard'] },
})

export const postV2OnrampMobileAttestationChallengesHandler = defineHandler({
  response: { '~standard': IosAttestationChallengeSchema['~standard'] },
})

export const postV2OnrampMobileAttestationRegistrationsHandler = defineHandler({
  json: { '~standard': IosAttestationRegistrationRequestSchema['~standard'] },
  response: { '~standard': IosAttestationRegistrationResponseSchema['~standard'] },
})

export const postV2OnrampLimitsHandler = defineHandler({
  json: {
    '~standard': type({
      paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
      userId: type('string').describe(
        'The user identifier value. For `phone_number` type, this must be in E.164 format.',
      ),
      userIdType: OnrampUserIdTypeSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      limits: type(OnrampUserLimitSchema)
        .array()
        .describe('The list of limits applicable to the user.'),
      'limitUpgradeOptions?': type(OnrampLimitUpgradeOptionSchema)
        .array()
        .describe(
          "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
        ),
    })['~standard'],
  },
})

export const postV2OnrampLimitsUpgradeHandler = defineHandler({
  json: { '~standard': OnrampLimitUpgradeRequestSchema['~standard'] },
  response: { '~standard': OnrampLimitUpgradeEmbeddedResponseSchema['~standard'] },
})

export const getV2PaymentMethodsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        paymentMethods: type(PaymentMethodsPaymentMethodSchema)
          .array()
          .describe('The list of payment methods.'),
      }),
    ).and(ListResponseSchema)['~standard'],
  },
})

export const getV2PaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ paymentMethodId: PaymentMethodIdSchema })['~standard'] },
  response: { '~standard': PaymentMethodsPaymentMethodSchema['~standard'] },
})
