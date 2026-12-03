import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountTypeSchema = z
  .enum(['prime', 'business', 'cdp'])
  .meta({
    description:
      'The type of the Account.\n\n- `prime`: a linked Coinbase Prime account.\n- `business`: a linked Coinbase Business account.\n- `cdp`: a CDP-native account created via this API. Used for accounts created on\n  behalf of an Entity and for Customer-owned accounts.',
    examples: ['prime'],
  })
  .meta({ ref: 'AccountType' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^account_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    examples: ['account_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
  })
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const OwnerSchema = z
  .string()
  .regex(/^(entity|customer)_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .meta({
    description:
      'The Owner ID of the Account.\n\nOwner IDs are UUIDs prefixed with the Owner Type as follows:\n\n* **Entity**: `entity_` - If the Owner is your Entity, e.g. `entity_af2937b0-9846-4fe7-bfe9-ccc22d935114`.\n\n* **Customer**: `customer_` - If the Owner is one of your Customers,\n  e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`. Customer ownership requires the\n  Customer to have the `custodyCrypto`, `custodyFiat`, and `custodyStablecoin`\n  capabilities enabled.',
    examples: ['entity_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
  })
  .meta({ ref: 'Owner' })

export type Owner = z.infer<typeof OwnerSchema>

export const AccountNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9 -]{1,64}$/)
  .max(64)
  .meta({
    description:
      'An optional name for the account. Must be 1-64 characters and can only contain alphanumeric characters, hyphens, and spaces.',
    examples: ['My Business Account'],
  })
  .meta({ ref: 'AccountName' })

export type AccountName = z.infer<typeof AccountNameSchema>

export const AccountSchema = z
  .object({
    accountId: AccountIdSchema,
    type: AccountTypeSchema,
    owner: OwnerSchema,
    name: AccountNameSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the account was created.',
        examples: ['2023-10-08T14:30:00Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the account was last updated.',
        examples: ['2023-10-08T14:30:00Z'],
      }),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const ListResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description: 'The token for the next page of items, if any.',
        examples: ['eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ=='],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse' })

export type ListResponse = z.infer<typeof ListResponseSchema>

export const ErrorTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The code that indicates the type of error that occurred. These error codes can be used to determine how to handle the error.',
    examples: ['invalid_request'],
  })
  .meta({ ref: 'ErrorType' })

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const UrlSchema = z
  .url()
  .regex(/^https?:\/\/.*$/)
  .min(11)
  .max(2048)
  .meta({ description: 'A valid HTTP or HTTPS URL.', examples: ['https://example.com'] })
  .meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const CapabilityNameSchema = z
  .enum([
    'custodyCrypto',
    'custodyFiat',
    'custodyStablecoin',
    'tradeCrypto',
    'tradeStablecoin',
    'transferCrypto',
    'transferFiat',
    'transferStablecoin',
  ])
  .meta({
    description:
      'The name of a capability. Capabilities represent granular functional permissions\nthat determine what actions a customer can perform. Each capability must be\nexplicitly requested before use.\n',
    examples: ['custodyCrypto'],
  })
  .meta({ ref: 'CapabilityName' })

export type CapabilityName = z.infer<typeof CapabilityNameSchema>

export const ErrorSchema = z
  .object({
    errorType: ErrorTypeSchema,
    errorMessage: z
      .string()
      .meta({ description: 'The error message.', examples: ['Unable to create EVM account'] }),
    correlationId: z
      .string()
      .meta({
        description:
          'A unique identifier for the request that generated the error. This can be used to help debug issues with the API.',
        examples: ['41deb8d59a9dc9a7-IAD'],
      })
      .exactOptional(),
    errorLink: UrlSchema.meta({
      description: 'A link to the corresponding error documentation.',
      examples: ['https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request'],
    }).exactOptional(),
    unauthorizedCapabilities: z
      .array(CapabilityNameSchema)
      .meta({
        description:
          "The capability code(s) that were not authorized for the customer on\nthis request. Present only when `errorType` is\n`customer_not_authorized`; absent for every other error type.\n\nUse this list to render onboarding UX for the listed capabilities, or\nfetch `GET /v2/customers/{customerId}` and inspect each entry's\n`status` / `requirements` to discover what (if anything) can be\nsubmitted to resolve the block.\n",
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ComplianceSchema = z
  .object({
    requesterIpAddress: z
      .string()
      .meta({
        description:
          'IPv4 or IPv6 address of the individual (i.e., end-customer) that\ninitiated this request. NOT the IP of the partner server making the\nAPI call.\n',
        examples: ['203.0.113.42'],
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Compliance context for a request. Carries per-request compliance signals,\nsuch as the IP address of the individual (i.e., end-customer) that\ninitiated the request.\n\nThis object is request-only — it is never echoed back in responses.\nInner fields are write-only.\n',
    examples: [{ requesterIpAddress: '203.0.113.42' }],
  })
  .meta({ ref: 'Compliance' })

export type Compliance = z.infer<typeof ComplianceSchema>

export const CreateAccountRequestSchema = z
  .object({
    owner: OwnerSchema.meta({
      description:
        'The Owner of the Account to create.\n* If omitted, the account will be owned by the Entity making the request.\n* If the account is for a customer, the value will be a Customer ID,\n  e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`.\n\n* Further, the corresponding Customer must have all of the following capabilities enabled:\n  - `custodyCrypto`\n  - `custodyFiat`\n  - `custodyStablecoin`.',
      examples: ['customer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }).exactOptional(),
    name: AccountNameSchema.exactOptional(),
    compliance: ComplianceSchema.meta({
      description: 'Required when `owner` is a Customer ID; omit for Entity-owned accounts.',
      writeOnly: true,
    }).exactOptional(),
  })
  .meta({ ref: 'CreateAccountRequest' })

export type CreateAccountRequest = z.infer<typeof CreateAccountRequestSchema>

export const AccountPolicyIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .meta({
    description: 'The ID of an account-scoped policy.',
    examples: ['123e4567-e89b-12d3-a456-426614174000'],
  })
  .meta({ ref: 'AccountPolicyId' })

export type AccountPolicyId = z.infer<typeof AccountPolicyIdSchema>

export const AppliedAccountPolicySchema = z
  .object({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema.exactOptional() })
  .meta({
    description:
      'The policy applied to an account, if any. `accountPolicyId` is omitted when no policy is applied.',
  })
  .meta({ ref: 'AppliedAccountPolicy' })

export type AppliedAccountPolicy = z.infer<typeof AppliedAccountPolicySchema>

export const UpdateAccountPolicyRequestSchema = z
  .object({ accountPolicyId: AccountPolicyIdSchema })
  .meta({ description: 'The request body to apply a policy to an account.' })
  .meta({ ref: 'UpdateAccountPolicyRequest' })

export type UpdateAccountPolicyRequest = z.infer<typeof UpdateAccountPolicyRequestSchema>

export const AccountPolicySchema = z
  .object({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema })
  .meta({ description: 'The policy applied to an account.' })
  .meta({ ref: 'AccountPolicy' })

export type AccountPolicy = z.infer<typeof AccountPolicySchema>

export const AssetSchema = z
  .string()
  .min(1)
  .max(42)
  .meta({ description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).', examples: ['usd'] })
  .meta({ ref: 'Asset' })

export type Asset = z.infer<typeof AssetSchema>

export const AssetTypeSchema = z
  .enum(['fiat', 'crypto'])
  .meta({ description: 'The type of the asset.', examples: ['crypto'] })
  .meta({ ref: 'AssetType' })

export type AssetType = z.infer<typeof AssetTypeSchema>

export const BalancesAssetSchema = z
  .object({
    symbol: AssetSchema,
    type: AssetTypeSchema,
    name: z.string().meta({ description: 'The name of the asset.' }),
    decimals: z
      .int()
      .meta({
        description:
          'The number of decimals (i.e. significant digits to the right of the decimal point) supported for the asset.',
      }),
  })
  .meta({
    description: 'An asset, e.g. fiat or crypto.',
    examples: [{ symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 }],
  })
  .meta({ ref: 'balances_Asset' })

export type BalancesAsset = z.infer<typeof BalancesAssetSchema>

export const AmountDetailSchema = z
  .object({
    available: z
      .string()
      .meta({
        description: 'The amount that is currently available to be used.',
        examples: ['2.5'],
      }),
    total: z
      .string()
      .meta({
        description: 'The total amount, including the amount that is currently on hold.',
        examples: ['3.0'],
      }),
  })
  .meta({ description: 'Available and total amounts for a specific currency.' })
  .meta({ ref: 'AmountDetail' })

export type AmountDetail = z.infer<typeof AmountDetailSchema>

export const BalanceSchema = z
  .object({
    asset: BalancesAssetSchema,
    amount: z
      .record(z.string(), AmountDetailSchema)
      .meta({
        description:
          'Amount details denominated in different assets. \n- The keys represent the asset symbols (e.g., "btc", "usd"), - Each value contains available and total amounts. - There will always be an entry for the asset specified in the `asset` field.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Balance' })

export type Balance = z.infer<typeof BalanceSchema>

export const BalancesSchema = z
  .object({
    balances: z
      .array(BalanceSchema)
      .meta({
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
  })
  .meta({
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
  })
  .meta({ ref: 'Balances' })

export type Balances = z.infer<typeof BalancesSchema>

export const CustomerIdSchema = z
  .string()
  .regex(/^customer_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the Customer, which is a UUID prefixed by `customer_`.',
    examples: ['customer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
  })
  .meta({ ref: 'CustomerId' })

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const CustomerTypeSchema = z
  .literal('individual')
  .meta({
    description: 'The type of the customer. Required on create; accepted but ignored on update.\n',
    examples: ['individual'],
  })
  .meta({ ref: 'CustomerType' })

export type CustomerType = z.infer<typeof CustomerTypeSchema>

export const CapabilityStatusSchema = z
  .enum(['unrequested', 'pending', 'active', 'inactive'])
  .meta({
    description:
      'The status of a capability. Based on recoverability:\n- `unrequested`: Capability has not been requested by the customer\n- `pending`: Customer can take action to resolve (requirements `due` or `rejected`)\n- `active`: Capability is enabled and can be used\n- `inactive`: Permanently blocked - no customer action possible\n',
    examples: ['active'],
  })
  .meta({ ref: 'CapabilityStatus' })

export type CapabilityStatus = z.infer<typeof CapabilityStatusSchema>

export const CapabilitySchema = z
  .object({
    requested: z
      .boolean()
      .meta({
        description: 'Whether the customer has explicitly requested this capability.',
        examples: [true],
      }),
    status: CapabilityStatusSchema.meta({
      description:
        'Current status of the capability. When `requested` is `false`, status is `unrequested`.\nWhen `requested` is `true`, status is one of `pending`, `active`, or `inactive`.\n',
      examples: ['active'],
    }),
  })
  .meta({
    description:
      'The current state of a capability for a customer. The `status` field is always\npresent. When `requested` is `false`, the status will be `unrequested`.\n',
  })
  .meta({ ref: 'Capability' })

export type Capability = z.infer<typeof CapabilitySchema>

export const CapabilitiesMapSchema = z
  .object({
    custodyCrypto: CapabilitySchema.meta({
      description: 'Hold cryptocurrency in a Coinbase custodial account.',
    }).exactOptional(),
    custodyFiat: CapabilitySchema.meta({
      description: 'Hold fiat currency in a Coinbase custodial account.',
    }).exactOptional(),
    custodyStablecoin: CapabilitySchema.meta({
      description: 'Hold stablecoin in a Coinbase custodial account.',
    }).exactOptional(),
    tradeCrypto: CapabilitySchema.meta({ description: 'Trade cryptocurrency.' }).exactOptional(),
    tradeStablecoin: CapabilitySchema.meta({ description: 'Trade stablecoin.' }).exactOptional(),
    transferCrypto: CapabilitySchema.meta({
      description: 'Transfer cryptocurrency to another party.',
    }).exactOptional(),
    transferFiat: CapabilitySchema.meta({
      description: 'Transfer fiat currency to another party.',
    }).exactOptional(),
    transferStablecoin: CapabilitySchema.meta({
      description: 'Transfer stablecoin to another party.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CapabilitiesMap' })

export type CapabilitiesMap = z.infer<typeof CapabilitiesMapSchema>

export const RequirementStatusSchema = z
  .enum(['due', 'past_due', 'pending', 'rejected'])
  .meta({
    description:
      'The current status of a requirement:\n- `due`: Must be submitted and no set deadline has passed\n- `past_due`: Must be submitted and a set deadline has passed\n- `pending`: Submitted, awaiting verification\n- `rejected`: Verification failed - customer must resubmit\n\nFor a Terms of Service requirement, `past_due` applies if any unaccepted\nversion has a deadline set in the past. Otherwise the status is `due`,\nincluding when a version has no deadline and requires immediate acceptance,\nor when every set deadline is in the future and acceptance is in grace.\n\nWhen verification passes, the requirement disappears from the response entirely.\n',
    examples: ['due'],
  })
  .meta({ ref: 'RequirementStatus' })

export type RequirementStatus = z.infer<typeof RequirementStatusSchema>

export const TosVersionIdSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({
    description:
      'Stable, opaque identifier for a specific Terms of Service version\n(for example, `us_individual_2026-05-29`). The same identifier is\nsurfaced on `Customer.requirements.tos.tosVersions[].versionId` (the\nversions a Customer still needs to accept) and on\n`Customer.tosAcceptances[].versionId` (the versions the Customer has\naccepted). Treat the value as opaque and submit it verbatim; the\nidentifier format is stable across API versions, but the set of\nvalid values grows over time as new Terms of Service versions are\npublished.\n',
    examples: ['us_individual_2026-05-29'],
  })
  .meta({ ref: 'TosVersionId' })

export type TosVersionId = z.infer<typeof TosVersionIdSchema>

export const TermsOfServiceSchema = z
  .object({
    versionId: TosVersionIdSchema.meta({
      description:
        'Stable identifier for this Terms of Service document. Submit this\nvalue as `versionId` on a `TosAcceptance` to record acceptance.\n',
    }),
    deadline: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional deadline by which the Customer must accept this Terms of\nService version, in ISO 8601 / RFC 3339 format. A future deadline is\nnon-blocking grace with requirement status `due`; an elapsed deadline\nproduces `past_due`. When omitted, acceptance is required immediately\nand the requirement status remains `due`.\n',
        examples: ['2026-06-30T23:59:59Z'],
      })
      .exactOptional(),
    languages: z
      .array(z.string().meta({ examples: ['en'] }))
      .min(1)
      .meta({
        description:
          'BCP 47 language tags this Terms of Service document can be viewed\nand accepted in. The list is non-empty (every published document\ncarries at least one language). Append the chosen tag to `url` as\n`?lang=<tag>` to fetch the localized document, and submit the same\ntag as `language` on the corresponding `TosAcceptance` to record\nwhich translation the Customer reviewed.\n',
        examples: [['en']],
      }),
    url: UrlSchema.meta({
      description:
        'Canonical, language-agnostic URL where the Terms of Service\ndocument is hosted (for example,\n`https://www.coinbase.com/legal/user-agreements-third-party-provider`).\nAppend `?lang=<tag>` (where `<tag>` is one of `languages`) to\nretrieve a specific translation; without the parameter, the\ndocumentation site renders a default translation.\n',
      examples: ['https://www.coinbase.com/legal/user-agreements-third-party-provider'],
    }),
  })
  .meta({
    description:
      'Metadata for one Terms of Service document a Customer may need to\naccept. Each entry represents one logical document (identified by\n`versionId`) that may be published in multiple languages —\n`languages` lists the BCP 47 language tags the document is available\nto view and accept in. An optional `deadline` records the end of a grace\nperiod: a future deadline is non-blocking `due`, an elapsed deadline is\n`past_due`, and no deadline means acceptance is required immediately with\nstatus `due`. `url` is the canonical, language-agnostic document URL;\npartners append `?lang=<tag>` (where `<tag>` is one of `languages`) to\nretrieve a specific translation, and omit the parameter to let the\ndocumentation site choose a default. This API does not serve Terms of\nService body content; this schema describes metadata only.\n',
    examples: [
      {
        versionId: 'us_individual_2026-05-29',
        languages: ['en'],
        url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
      },
    ],
  })
  .meta({ ref: 'TermsOfService' })

export type TermsOfService = z.infer<typeof TermsOfServiceSchema>

export const TaxFormSchema = z
  .literal('us_w9')
  .meta({
    description:
      'Identifier for a tax attestation form a Customer may need to\ncomplete. The same identifier is surfaced on\n`Customer.requirements.taxAttestation.taxForms[]` (the forms a\nCustomer still needs to attest to) and submitted back as `form` on\n`Customer.taxAttestations[]` to record the attestation.\n',
    examples: ['us_w9'],
  })
  .meta({ ref: 'TaxForm' })

export type TaxForm = z.infer<typeof TaxFormSchema>

export const RequirementSchema = z
  .object({
    status: RequirementStatusSchema,
    deadline: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Optional aggregate deadline by which this requirement must be satisfied.\n\nFor the `tos` requirement, this is the earliest set deadline among the\nunaccepted required Terms of Service versions listed in `tosVersions`.\nIt is omitted only when none of the unaccepted versions has a deadline.\nDo not infer `past_due` or whether the requirement blocks from this\naggregate field alone; inspect each version's deadline.\n",
      })
      .exactOptional(),
    impact: z
      .array(CapabilityNameSchema)
      .meta({
        description:
          'List of capabilities affected by this requirement, sorted alphabetically.\nOnly present for `due`, `past_due`, `pending`, or `rejected` statuses.\n',
        examples: [['custodyCrypto', 'transferCrypto']],
      })
      .exactOptional(),
    tosVersions: z
      .array(TermsOfServiceSchema)
      .meta({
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
      })
      .exactOptional(),
    taxForms: z
      .array(TaxFormSchema)
      .meta({
        description:
          'Required tax attestation forms the Customer has not yet completed.\nThis field appears only under the requirement key `taxAttestation`.\nSubmit each `form` back via `taxAttestations[].form` on\n`Update Customer` (or `Create Customer`) together with the other\nfields required for that form to clear the requirement.\n\nA recorded form stays valid while the name and taxpayer identification\nnumber it certified stay the same. Changing `firstName`, `lastName`,\nor `fullSsn` afterwards voids it: this requirement returns as `due`\nwith the form listed again and the capabilities in `impact[]` move\nback to `pending` until a new attestation for that form is recorded.\nSending the new attestation in the same update as the change keeps\nthe capabilities active.\n',
        examples: [['us_w9']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single requirement that a customer must submit to enable capabilities.\nRequirements are only shown for requested capabilities.\n',
    examples: [{ status: 'due', impact: ['custodyCrypto', 'transferCrypto'] }],
  })
  .meta({ ref: 'Requirement' })

export type Requirement = z.infer<typeof RequirementSchema>

export const RequirementsMapSchema = z
  .record(z.string(), RequirementSchema)
  .meta({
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
  .meta({ ref: 'RequirementsMap' })

export type RequirementsMap = z.infer<typeof RequirementsMapSchema>

export const EmailSchema = z
  .email()
  .regex(/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}\/-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/)
  .max(254)
  .meta({
    description:
      'An email address. Maximum length 254 characters per [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).',
    examples: ['user@example.com'],
  })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const IndividualSchema = z
  .object({
    firstName: z
      .string()
      .meta({ description: 'First name (given name).', examples: ['Jane'] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'Last name (family name/surname).', examples: ['Doe'] })
      .exactOptional(),
    email: EmailSchema.meta({
      description: 'Email address for the customer.',
      examples: ['jane.doe@example.com'],
    }).exactOptional(),
  })
  .meta({
    description:
      'Individual customer data returned on read — the `individual` object on\nGet / Create / Update Customer responses. Only contact-identity fields are\nechoed back; every other field accepted on the `IndividualInput` object\n(`address`, `ssnLast4`, `dateOfBirth`, `fullSsn`, `citizenship`,\n`phoneNumber`, and the CDD fields) is ingestion-only and never returned.\n',
    examples: [{ firstName: 'Jane', lastName: 'Doe', email: 'jane.doe@example.com' }],
  })
  .meta({ ref: 'Individual' })

export type Individual = z.infer<typeof IndividualSchema>

export const ProjectIdSchema = z
  .uuid()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({
    description: 'The ID of the Project, a UUID v4.',
    examples: ['af2937b0-9846-4fe7-bfe9-ccc22d935114'],
  })
  .meta({ ref: 'ProjectId' })

export type ProjectId = z.infer<typeof ProjectIdSchema>

export const TosAcceptanceSchema = z
  .strictObject({
    versionId: TosVersionIdSchema.meta({
      description:
        'The `versionId` of the Terms of Service document being accepted,\nas listed in `Customer.requirements.tos.tosVersions[]`.\n',
    }),
    language: z
      .string()
      .meta({
        description:
          'BCP 47 language tag of the Terms of Service translation the\nCustomer reviewed. At write time the server rejects values that\nare not listed under `languages` on the matching required\ndocument for this Customer (same `versionId` as listed in\n`Customer.requirements.tos.tosVersions[]`).\n',
        examples: ['en'],
      }),
    acceptedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp at which the Customer accepted the Terms of Service,\nin ISO 8601 / RFC 3339 format. The server may validate or reject\nobviously non-credible timestamps; when enforcement tightens,\nthe authoritative acceptance time may be recorded server-side\ninstead of trusting client-supplied values alone.\n',
        examples: ['2026-04-10T12:00:00Z'],
      }),
  })
  .meta({
    description:
      'A single Terms of Service acceptance recorded for a Customer. Submit\none entry per required document listed in\n`Customer.requirements.tos.tosVersions[]` (returned on `Get Customer`,\n`Create Customer`, and `Update Customer`). `language` records the\nsingle translation the Customer actually reviewed.\n\nWhen new required Terms of Service versions are published, only the\nnew `versionId`s appear in `Customer.requirements.tos.tosVersions[]`;\nsubmit acceptances for only those new version(s).\n',
    examples: [
      { versionId: 'us_individual_2026-05-29', language: 'en', acceptedAt: '2026-04-10T12:00:00Z' },
    ],
  })
  .meta({ ref: 'TosAcceptance' })

export type TosAcceptance = z.infer<typeof TosAcceptanceSchema>

export const CustomerSchema = z
  .object({
    customerId: CustomerIdSchema,
    type: CustomerTypeSchema,
    capabilities: CapabilitiesMapSchema.meta({
      description:
        'Current state of each capability for this customer. Each capability\nshows whether it has been requested and its current status.\n',
      examples: [{}],
      readOnly: true,
    }),
    requirements: RequirementsMapSchema.meta({
      description:
        'Map of requirements to be submitted. Each key is the field name, with\nvalues to describe its state. Requirements are only shown for requested\ncapabilities. When a requirement is fulfilled, it disappears from this map.\n',
      examples: [{}],
      readOnly: true,
    }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the customer was created.',
        examples: ['2026-01-10T14:25:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the customer was last updated.',
        examples: ['2026-01-10T14:30:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    individual: IndividualSchema.exactOptional(),
    projectIds: z
      .array(ProjectIdSchema)
      .meta({
        description: 'The project IDs that this customer is associated with.',
        examples: [[]],
      })
      .exactOptional(),
    tosAcceptances: z
      .array(TosAcceptanceSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'A customer record returned on read (Get / Create / Update Customer).' })
  .meta({ ref: 'Customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const CapabilityInputSchema = z
  .strictObject({
    requested: z
      .boolean()
      .meta({ description: 'Whether to request this capability.', examples: [true] }),
  })
  .meta({ description: 'Request to enable or disable a capability.' })
  .meta({ ref: 'CapabilityInput' })

export type CapabilityInput = z.infer<typeof CapabilityInputSchema>

export const CapabilitiesMapInputSchema = z
  .strictObject({
    custodyCrypto: CapabilityInputSchema.meta({
      description: 'Hold cryptocurrency in a Coinbase custodial account.',
    }).exactOptional(),
    custodyFiat: CapabilityInputSchema.meta({
      description: 'Hold fiat currency in a Coinbase custodial account.',
    }).exactOptional(),
    custodyStablecoin: CapabilityInputSchema.meta({
      description: 'Hold stablecoin in a Coinbase custodial account.',
    }).exactOptional(),
    tradeCrypto: CapabilityInputSchema.meta({
      description: 'Trade cryptocurrency.',
    }).exactOptional(),
    tradeStablecoin: CapabilityInputSchema.meta({
      description: 'Trade stablecoin.',
    }).exactOptional(),
    transferCrypto: CapabilityInputSchema.meta({
      description: 'Transfer cryptocurrency to another party.',
    }).exactOptional(),
    transferFiat: CapabilityInputSchema.meta({
      description: 'Transfer fiat currency to another party.',
    }).exactOptional(),
    transferStablecoin: CapabilityInputSchema.meta({
      description: 'Transfer stablecoin to another party.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The capabilities to request for a Customer. Each capability can be\nindividually requested. The requirements to enable each capability\nwill be returned in the response.\n',
    examples: [{ custodyCrypto: { requested: true }, transferCrypto: { requested: true } }],
  })
  .meta({ ref: 'CapabilitiesMapInput' })

export type CapabilitiesMapInput = z.infer<typeof CapabilitiesMapInputSchema>

export const PhysicalAddressSchema = z
  .object({
    line1: z
      .string()
      .meta({ description: 'Primary street address.', examples: ['123 Market St'] })
      .exactOptional(),
    line2: z
      .string()
      .meta({ description: 'Secondary address information.', examples: ['Suite 400'] })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: 'City or locality.', examples: ['San Francisco'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'State, province, or region.', examples: ['CA'] })
      .exactOptional(),
    postCode: z
      .string()
      .meta({ description: 'Postal or ZIP code.', examples: ['94105'] })
      .exactOptional(),
    countryCode: z
      .string()
      .length(2)
      .meta({
        description:
          'ISO 3166-1 alpha-2 country code (2 characters). See https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes.',
        examples: ['US'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A physical address with standard address components including street, city, state/province, postal code, and country.',
  })
  .meta({ ref: 'PhysicalAddress' })

export type PhysicalAddress = z.infer<typeof PhysicalAddressSchema>

export const CustomerAddressSchema = z
  .intersection(
    PhysicalAddressSchema,
    z.object({
      line1: z
        .any()
        .meta({
          description:
            'Number and street. At most 35 characters. Abbreviate a long\nstreet with a postal suffix (`St`, `Ave`, `Blvd`, `Rd`) and\ndrop periods so the unit number still fits.\n',
        })
        .exactOptional(),
      line2: z
        .any()
        .meta({
          description:
            'Apartment, suite, or other secondary line. At most 35\ncharacters. Abbreviate the same way as `line1`. Omit this\nfield when there is no second line.\n',
        })
        .exactOptional(),
      city: z
        .any()
        .meta({ description: 'City or locality. At most 40 characters.\n' })
        .exactOptional(),
      postCode: z
        .any()
        .meta({ description: 'Postal or ZIP code. At most 16 characters.\n' })
        .exactOptional(),
      countryCode: z
        .literal('US')
        .meta({
          description:
            'ISO 3166-1 alpha-2 country code. Only US addresses\nare currently supported.\n',
        })
        .exactOptional(),
      state: z
        .any()
        .meta({
          description:
            'Two-letter US state or territory code (`CA`, `DC`, `PR`),\nwithout a country prefix.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A US customer address. `line1` and `line2` are each at most 35\ncharacters, `city` is at most 40 characters, and `postCode` is at\nmost 16 characters. `state` is a two-letter US state or territory\ncode. Non-US `countryCode` values are rejected with a 400. A value\nover the maximum is rejected, not truncated.\nShorten a long street the way IRS Publication 4164 shortens\nelectronic `AddressLine1Txt` (35 characters). Use a postal suffix\n(`Street` as `St`, `Avenue` as `Ave`, `Boulevard` as `Blvd`, `Road`\nas `Rd`), write a half as `1/2` with no spaces, replace each period\nwith a single space, and do not use two spaces in a row. Do not\nprefix a house, apartment, route, or PO Box number with `No.`,\n`Num`, `#`, or `Number` (`859 Adams Avenue No 7` fits as\n`859 Adams Ave 7`). Keep the apartment, suite, or box number, and\nput it on `line2` when it does not fit on `line1`.\n',
  })
  .meta({ ref: 'CustomerAddress' })

export type CustomerAddress = z.infer<typeof CustomerAddressSchema>

export const DateOfBirthLenientSchema = z
  .strictObject({
    day: z
      .string()
      .regex(/^(?:0?[1-9]|[12][0-9]|3[01])$/)
      .min(1)
      .max(2)
      .meta({
        description:
          'Day of birth (1-31). Both single-digit ("7") and zero-padded ("07") formats are accepted.',
        examples: ['15'],
      })
      .exactOptional(),
    month: z
      .string()
      .regex(/^(?:0?[1-9]|1[0-2])$/)
      .min(1)
      .max(2)
      .meta({
        description:
          'Month of birth (1-12). Both single-digit ("4") and zero-padded ("04") formats are accepted.',
        examples: ['08'],
      })
      .exactOptional(),
    year: z
      .string()
      .regex(/^[0-9]{4}$/)
      .length(4)
      .meta({ description: 'Year of birth (four digits).', examples: ['1990'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Date of birth with lenient formatting. Accepts both zero-padded ("04", "07")\nand single-digit ("4", "7") values for day and month.\n',
    examples: [{ day: '15', month: '08', year: '1990' }],
  })
  .meta({ ref: 'DateOfBirthLenient' })

export type DateOfBirthLenient = z.infer<typeof DateOfBirthLenientSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .length(2)
  .meta({ description: 'An ISO 3166-1 alpha-2 country code.', examples: ['US'] })
  .meta({ ref: 'CountryCode' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const PhoneNumberSchema = z
  .string()
  .regex(/^\+[1-9]\d{1,14}$/)
  .meta({
    description: 'A phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
    examples: ['+12055555555'],
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const IndividualInputSchema = z
  .strictObject({
    firstName: z
      .string()
      .max(60)
      .meta({ description: 'First name (given name). At most 60 characters.', examples: ['Jane'] })
      .exactOptional(),
    lastName: z
      .string()
      .max(60)
      .meta({
        description: 'Last name (family name/surname). At most 60 characters.',
        examples: ['Doe'],
      })
      .exactOptional(),
    address: CustomerAddressSchema.meta({
      description:
        'Primary residential address. Only US addresses are currently\nsupported. Non-US `countryCode` values are rejected with a 400.\n`line1` and `line2` are each at most 35 characters, `city` at\nmost 40, and `postCode` at most 16. Abbreviate a long street\nas described on `CustomerAddress`.\n',
    }).exactOptional(),
    ssnLast4: z
      .string()
      .regex(/^[0-9]{4}$/)
      .length(4)
      .meta({
        description:
          'Last 4 digits of the Social Security Number (US only).\nUsed for identity verification.\n',
        examples: ['6789'],
      })
      .exactOptional(),
    dateOfBirth: DateOfBirthLenientSchema.meta({ description: 'Date of birth.' }).exactOptional(),
    fullSsn: z
      .string()
      .regex(/^([0-9]{3}-[0-9]{2}-[0-9]{4}|\*\*\*-\*\*-[0-9]{4})$/)
      .meta({ description: 'Full Social Security Number (US only).\n', examples: ['***-**-6789'] })
      .exactOptional(),
    citizenship: CountryCodeSchema.meta({
      description: "ISO 3166-1 alpha-2 country code representing the customer's citizenship.\n",
    }).exactOptional(),
    email: EmailSchema.meta({
      description: 'Email address for the customer.',
      examples: ['jane.doe@example.com'],
    }).exactOptional(),
    phoneNumber: PhoneNumberSchema.meta({
      description: 'Phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      examples: ['+15551234567'],
    }).exactOptional(),
    purposeOfAccount: z
      .enum([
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
      ])
      .meta({
        description: 'Primary purpose for using Coinbase services.\n',
        examples: ['investing'],
      })
      .exactOptional(),
    sourceOfFunds: z
      .enum([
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
      ])
      .meta({ description: 'Primary source of funds for the account.\n', examples: ['salary'] })
      .exactOptional(),
    employmentStatus: z
      .enum([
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
      ])
      .meta({ description: 'Current employment status.\n', examples: ['employed_fulltime'] })
      .exactOptional(),
    occupation: z
      .enum([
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
      ])
      .meta({ description: 'Industry or occupation.\n', examples: ['technology'] })
      .exactOptional(),
    expectedVolume: z
      .enum([
        'under_1k',
        '1k_to_10k',
        '10k_to_100k',
        '100k_to_250k',
        '250k_to_750k',
        '750k_to_1_5m',
        '1_5m_plus',
      ])
      .meta({
        description:
          'Expected annual volume of activity on the account, expressed as a\ndollar range. Use the dollar-honest ids below:\n\n- `under_1k`: $0 – $1,000\n- `1k_to_10k`: $1,000 – $10,000\n- `10k_to_100k`: $10,000 – $100,000\n- `100k_to_250k`: $100,000 – $250,000\n- `250k_to_750k`: $250,000 – $750,000\n- `750k_to_1_5m`: $750,000 – $1.5M\n- `1_5m_plus`: $1.5M+\n',
        examples: ['under_1k'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'IndividualInput' })

export type IndividualInput = z.infer<typeof IndividualInputSchema>

export const UsW9AttestationSchema = z
  .strictObject({
    form: z
      .literal('us_w9')
      .meta({
        description:
          'The tax form being attested to, as listed in\n`Customer.requirements.taxAttestation.taxForms[]`. Must be `us_w9`\nfor this variant.\n',
        examples: ['us_w9'],
      }),
    edeliveryConsent: z
      .boolean()
      .meta({
        description:
          'Whether the Customer consents to electronic delivery (e-delivery) of\ntax documents. Both `true` and `false` are recorded as submitted.\n',
        examples: [true],
      }),
    acceptedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp at which the Customer completed the tax attestation, in\nISO 8601 / RFC 3339 format. The server may reject obviously\nnon-credible timestamps.\n',
        examples: ['2026-04-17T20:00:00Z'],
      }),
    isExemptBackupWithholding: z
      .boolean()
      .meta({
        description:
          'Whether the Customer is exempt from backup withholding, as certified\non IRS Form W-9.\n',
        examples: [true],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'UsW9Attestation' })

export type UsW9Attestation = z.infer<typeof UsW9AttestationSchema>

export const TaxAttestationSchema = z
  .xor([z.intersection(UsW9AttestationSchema, z.object({ form: z.literal('us_w9') }))])
  .meta({
    description:
      "A single tax attestation recorded for a Customer. Submit one entry per\nrequired form listed in `Customer.requirements.taxAttestation.taxForms[]`\n(returned on `Get Customer`, `Create Customer`, and `Update Customer`\nwhenever a `taxAttestation` requirement is unsatisfied). The `form` field\nselects the variant and determines which additional fields are required.\n\nAn attestation certifies the customer's name and taxpayer identification\nnumber as they are at submission. If `firstName`, `lastName`, or `fullSsn`\nchanges later, the attestation is voided and the `taxAttestation`\nrequirement returns until a new one for the same `form` is submitted;\ninclude it in the same update as the change to avoid an interruption.\n",
  })
  .meta({ ref: 'TaxAttestation' })

export type TaxAttestation = z.infer<typeof TaxAttestationSchema>

export const CustomerWriteBaseSchema = z
  .strictObject({
    type: CustomerTypeSchema.meta({
      description:
        'The type of the customer. Required on create; accepted but ignored on\nupdate.\n',
      examples: ['individual'],
    }).exactOptional(),
    capabilities: CapabilitiesMapInputSchema.meta({
      description: 'Capabilities to request for the customer.',
      examples: [{}],
    }).exactOptional(),
    individual: IndividualInputSchema.meta({
      description:
        'Information about an Individual customer. Not all fields are required\nfor all customers; the requirements depend on which capabilities are\nrequested. Submit only fields that are required by the capabilities\nthat have been requested.\n',
      examples: [{ firstName: 'Jane', lastName: 'Doe' }],
    }).exactOptional(),
    projectIds: z
      .array(ProjectIdSchema)
      .meta({
        description: 'The project IDs that this customer is associated with.',
        examples: [[]],
      })
      .exactOptional(),
    tosAcceptances: z
      .array(TosAcceptanceSchema)
      .meta({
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
      })
      .exactOptional(),
    taxAttestations: z
      .array(TaxAttestationSchema)
      .meta({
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
      })
      .exactOptional(),
    compliance: ComplianceSchema.meta({ writeOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'Fields accepted on customer create and update requests. Shared by\n`CreateCustomerRequest` and `UpdateCustomerRequest`; excludes the\nserver-managed response-only fields that appear on `Customer`.\n',
  })
  .meta({ ref: 'CustomerWriteBase' })

export type CustomerWriteBase = z.infer<typeof CustomerWriteBaseSchema>

export const CreateCustomerRequestSchema = z
  .intersection(
    CustomerWriteBaseSchema,
    z.looseObject({}).refine((val) => ['type'].every((key) => key in val)),
  )
  .meta({ ref: 'CreateCustomerRequest' })

export type CreateCustomerRequest = z.infer<typeof CreateCustomerRequestSchema>

export const UpdateCustomerRequestSchema = CustomerWriteBaseSchema

export type UpdateCustomerRequest = z.infer<typeof UpdateCustomerRequestSchema>

export const DepositDestinationTypeSchema = z
  .xor([z.literal('crypto'), z.literal('fiat')])
  .meta({ description: 'The type of deposit destination.', examples: ['crypto'] })
  .meta({ ref: 'DepositDestinationType' })

export type DepositDestinationType = z.infer<typeof DepositDestinationTypeSchema>

export const DepositDestinationStatusSchema = z
  .enum(['active', 'inactive', 'pending'])
  .meta({ description: 'The status of the deposit destination.', examples: ['active'] })
  .meta({ ref: 'DepositDestinationStatus' })

export type DepositDestinationStatus = z.infer<typeof DepositDestinationStatusSchema>

export const DepositDestinationIdSchema = z
  .string()
  .regex(/^depositDestination_[a-f0-9\-]{36}$/)
  .meta({
    description:
      'The ID of the Deposit Destination, which is a UUID prefixed by the string `depositDestination_`.',
    examples: ['depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
  })
  .meta({ ref: 'DepositDestinationId' })

export type DepositDestinationId = z.infer<typeof DepositDestinationIdSchema>

export const PaymentNetworkSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The blockchain network for crypto payments, transfers, and deposit destinations.',
    examples: ['base'],
  })
  .meta({ ref: 'PaymentNetwork' })

export type PaymentNetwork = z.infer<typeof PaymentNetworkSchema>

export const BlockchainAddressSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
  })
  .meta({ ref: 'BlockchainAddress' })

export type BlockchainAddress = z.infer<typeof BlockchainAddressSchema>

export const DepositDestinationCryptoSchema = z
  .object({ network: PaymentNetworkSchema, address: BlockchainAddressSchema })
  .meta({
    description:
      'Crypto-specific deposit destination details. In responses, this object is always present. Contains the network and address for the deposit destination.',
    examples: [{ network: 'base', address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' }],
  })
  .meta({ ref: 'DepositDestinationCrypto' })

export type DepositDestinationCrypto = z.infer<typeof DepositDestinationCryptoSchema>

export const DepositDestinationTargetAccountSchema = z
  .strictObject({
    accountId: AccountIdSchema.meta({
      description: 'The ID of the CDP Account to which deposited funds should be transferred.',
    }).exactOptional(),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset that should land in the target account.',
      examples: ['usd'],
    }),
  })
  .meta({
    description: 'The account and asset where incoming deposits should be credited.',
    examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' }],
  })
  .meta({ ref: 'DepositDestinationTargetAccount' })

export type DepositDestinationTargetAccount = z.infer<typeof DepositDestinationTargetAccountSchema>

export const DestinationTagSchema = z
  .string()
  .meta({
    description:
      'The destination tag of the onchain address. Destination tags are used by certain networks\n(primarily XRP/Ripple) to identify specific recipients when multiple users share a single address.\nThe tag ensures funds are credited to the correct account within the shared address.\n\nExamples by network:\n- XRP/Ripple: Numeric values like "1234567890" or "123456"\n- Stellar (XLM): Memos which can be text, ID, or hash format\n\nNote: Most networks (Ethereum, Bitcoin, Solana) do not use destination tags.\n',
    examples: ['1234567890'],
  })
  .meta({ ref: 'DestinationTag' })

export type DestinationTag = z.infer<typeof DestinationTagSchema>

export const OnchainAddressSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description:
        'The onchain crypto address of the recipient.\n\nExamples:\n- EVM address: 0xabc1234567890abcdef1234567890abcdef123456\n- Solana address: HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT\n- XRP address: rhccc5p23aKiCGFcEqqnjEfLRZ6xEvfy3s\n',
    }),
    network: PaymentNetworkSchema,
    destinationTag: DestinationTagSchema.exactOptional(),
    asset: AssetSchema.meta({
      description:
        'Asset symbol of the payment received by the recipient.\n\n- Supported: `usdc`, `eurc`, `ousd`, `pyusd`, `rlusd`.\n',
      examples: ['usdc'],
    }),
  })
  .meta({
    description: 'The target of the payment is an onchain address.',
    examples: [
      { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base', asset: 'usdc' },
    ],
  })
  .meta({ ref: 'OnchainAddress' })

export type OnchainAddress = z.infer<typeof OnchainAddressSchema>

export const DepositDestinationTargetOnchainAddressSchema = OnchainAddressSchema.meta({
  description: 'Routes deposited funds to an external onchain address.',
  examples: [
    { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base', asset: 'usdc' },
  ],
}).meta({ ref: 'DepositDestinationTargetOnchainAddress' })

export type DepositDestinationTargetOnchainAddress = z.infer<
  typeof DepositDestinationTargetOnchainAddressSchema
>

export const DepositDestinationTargetSchema = z
  .xor([DepositDestinationTargetAccountSchema, DepositDestinationTargetOnchainAddressSchema])
  .meta({ description: 'The intended target for deposited funds.' })
  .meta({ ref: 'DepositDestinationTarget' })

export type DepositDestinationTarget = z.infer<typeof DepositDestinationTargetSchema>

export const MetadataSchema = z
  .record(z.string(), z.string().min(0).max(500))
  .meta({
    description:
      'Optional metadata as key-value pairs. Use this to store additional structured information on a resource, such as customer IDs, order references, or any application-specific data. Up to 10 key/value pairs may be provided. Keys and values are both strings. Keys must be ≤ 40 characters; values must be ≤ 500 characters.',
    examples: [{ customer_id: 'cust_12345', order_reference: 'order-67890' }],
  })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const CryptoDepositDestinationSchema = z
  .object({
    depositDestinationId: DepositDestinationIdSchema,
    accountId: AccountIdSchema,
    type: z
      .literal('crypto')
      .meta({ description: 'The type of deposit destination.', examples: ['crypto'] }),
    crypto: DepositDestinationCryptoSchema.meta({
      description:
        'Crypto-specific details for this deposit destination. Always populated in responses. Contains the network and address.',
    }),
    target: DepositDestinationTargetSchema.exactOptional(),
    status: DepositDestinationStatusSchema,
    metadata: MetadataSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the deposit destination was created.',
        examples: ['2023-10-08T14:30:00Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the deposit destination was last updated.',
        examples: ['2023-10-08T14:30:00Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'CryptoDepositDestination' })

export type CryptoDepositDestination = z.infer<typeof CryptoDepositDestinationSchema>

export const FiatAccountNumberSchema = z
  .string()
  .regex(/^[0-9]{4,17}$/)
  .meta({ description: 'The bank account number.', examples: ['123456789'] })
  .meta({ ref: 'FiatAccountNumber' })

export type FiatAccountNumber = z.infer<typeof FiatAccountNumberSchema>

export const DepositDestinationPaymentRailSchema = z
  .enum(['ach', 'fedwire'])
  .meta({
    description: 'A payment rail supported by a fiat deposit destination.',
    examples: ['ach'],
  })
  .meta({ ref: 'DepositDestinationPaymentRail' })

export type DepositDestinationPaymentRail = z.infer<typeof DepositDestinationPaymentRailSchema>

export const BankAccountUSSchema = z
  .object({
    accountType: z
      .literal('us_bank')
      .meta({
        description:
          'The type of bank account, based on the account identification scheme (e.g., `us_bank`).',
        examples: ['us_bank'],
      }),
    currency: z
      .literal('usd')
      .meta({ description: 'The fiat currency for the deposit destination.', examples: ['usd'] }),
    bankName: z
      .string()
      .meta({
        description: 'The name of the bank holding the account.',
        examples: ['Citibank N.A.'],
      }),
    beneficiaryName: z
      .string()
      .meta({ description: 'The name of the account beneficiary.', examples: ['John Smith'] }),
    routingNumber: z
      .string()
      .regex(/^[0-9]{9}$/)
      .meta({ description: 'The ABA routing number of the bank.', examples: ['987654321'] }),
    accountNumber: FiatAccountNumberSchema,
    bankAddress: z
      .string()
      .meta({
        description: 'The address of the bank. Present when required by the receiving institution.',
        examples: ['399 Park Avenue, New York, NY 10022'],
      })
      .exactOptional(),
    referenceCode: z
      .string()
      .meta({
        description:
          'A reference code that must be included in the payment memo or reference field so the receiving institution can route the deposit to the correct account. Only present when required by the receiving institution.',
        examples: ['CBAUSD1A2B3C4D'],
      })
      .exactOptional(),
    supportedRails: z
      .array(DepositDestinationPaymentRailSchema)
      .meta({
        description: 'The payment rails this account can receive deposits on.',
        examples: [['ach', 'fedwire']],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'BankAccountUS' })

export type BankAccountUS = z.infer<typeof BankAccountUSSchema>

export const DepositDestinationFiatSchema = z
  .xor([z.intersection(BankAccountUSSchema, z.object({ accountType: z.literal('us_bank') }))])
  .meta({
    description:
      'Fiat bank account details for a deposit destination. The `accountType` field indicates the account identification scheme and determines which fields are present.',
  })
  .meta({ ref: 'DepositDestinationFiat' })

export type DepositDestinationFiat = z.infer<typeof DepositDestinationFiatSchema>

export const FiatDepositDestinationSchema = z
  .object({
    depositDestinationId: DepositDestinationIdSchema,
    accountId: AccountIdSchema,
    type: z
      .literal('fiat')
      .meta({ description: 'The type of deposit destination.', examples: ['fiat'] }),
    fiat: DepositDestinationFiatSchema,
    target: DepositDestinationTargetSchema.exactOptional(),
    status: DepositDestinationStatusSchema,
    metadata: MetadataSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the deposit destination was created.',
        examples: ['2025-06-01T00:00:00Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the deposit destination was last updated.',
        examples: ['2025-06-01T00:00:00Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'FiatDepositDestination' })

export type FiatDepositDestination = z.infer<typeof FiatDepositDestinationSchema>

export const DepositDestinationSchema = z
  .xor([
    z.intersection(CryptoDepositDestinationSchema, z.object({ type: z.literal('crypto') })),
    z.intersection(FiatDepositDestinationSchema, z.object({ type: z.literal('fiat') })),
  ])
  .meta({ description: 'A deposit destination for receiving funds to an account.' })
  .meta({ ref: 'DepositDestination' })

export type DepositDestination = z.infer<typeof DepositDestinationSchema>

export const CreateDepositDestinationRequestBaseSchema = z
  .object({
    accountId: AccountIdSchema.meta({
      description:
        'The ID of the Account, which is a UUID prefixed by the string `account_`, that owns the deposit destination.',
    }),
    type: DepositDestinationTypeSchema,
    target: DepositDestinationTargetSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    compliance: ComplianceSchema.meta({ writeOnly: true }).exactOptional(),
  })
  .meta({
    description: 'Common fields for creating a deposit destination.',
    examples: [
      {
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'crypto',
        target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
      },
    ],
  })
  .meta({ ref: 'CreateDepositDestinationRequestBase' })

export type CreateDepositDestinationRequestBase = z.infer<
  typeof CreateDepositDestinationRequestBaseSchema
>

export const CreateDepositDestinationCryptoSchema = z
  .object({ network: PaymentNetworkSchema })
  .meta({
    description: 'Crypto-specific details for creating a deposit destination.',
    examples: [{ network: 'base' }],
  })
  .meta({ ref: 'CreateDepositDestinationCrypto' })

export type CreateDepositDestinationCrypto = z.infer<typeof CreateDepositDestinationCryptoSchema>

export const CreateCryptoDepositDestinationRequestSchema = z
  .intersection(
    CreateDepositDestinationRequestBaseSchema,
    z.object({
      type: z.literal('crypto').exactOptional(),
      crypto: CreateDepositDestinationCryptoSchema.meta({
        description: 'Crypto-specific details. Required when `type` is `crypto`.',
      }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'CreateCryptoDepositDestinationRequest' })

export type CreateCryptoDepositDestinationRequest = z.infer<
  typeof CreateCryptoDepositDestinationRequestSchema
>

export const CreateDepositDestinationFiatSchema = z
  .object({
    currency: z
      .literal('usd')
      .meta({ description: 'The fiat currency for the deposit destination.', examples: ['usd'] }),
    paymentRail: DepositDestinationPaymentRailSchema.meta({
      description:
        'Optional. The desired payment rail. When omitted, the server provisions the default banking partner and returns all rails the account supports. When specified, the server selects a banking partner that supports the requested rail.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Fiat-specific request fields for creating a deposit destination. The server determines the account type and provisioning method based on the account's eligibility. Optionally specify a `paymentRail` to target a specific payment rail, which may influence banking partner selection.",
    examples: [{ currency: 'usd' }],
  })
  .meta({ ref: 'CreateDepositDestinationFiat' })

export type CreateDepositDestinationFiat = z.infer<typeof CreateDepositDestinationFiatSchema>

export const CreateFiatDepositDestinationRequestSchema = z
  .intersection(
    CreateDepositDestinationRequestBaseSchema,
    z.object({
      type: z.literal('fiat').exactOptional(),
      fiat: CreateDepositDestinationFiatSchema.meta({
        description: 'Fiat-specific details. Required when `type` is `fiat`.',
      }),
    }),
  )
  .meta({
    examples: [
      {
        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        type: 'fiat',
        fiat: { currency: 'usd' },
        target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000', reference: 'order-12345' },
      },
    ],
  })
  .meta({ ref: 'CreateFiatDepositDestinationRequest' })

export type CreateFiatDepositDestinationRequest = z.infer<
  typeof CreateFiatDepositDestinationRequestSchema
>

export const CreateDepositDestinationRequestSchema = z
  .xor([
    z.intersection(
      CreateCryptoDepositDestinationRequestSchema,
      z.object({ type: z.literal('crypto') }),
    ),
    z.intersection(
      CreateFiatDepositDestinationRequestSchema,
      z.object({ type: z.literal('fiat') }),
    ),
  ])
  .meta({
    description:
      'Request to create a new deposit destination. Provide the type-specific details matching the chosen `type`.',
  })
  .meta({ ref: 'CreateDepositDestinationRequest' })

export type CreateDepositDestinationRequest = z.infer<typeof CreateDepositDestinationRequestSchema>

export const TransferStatusSchema = z
  .enum(['quoted', 'processing', 'completed', 'failed'])
  .meta({
    description:
      'The current status of the transfer, indicating what action you need to take next. Required when validateOnly is false.',
    examples: ['quoted'],
  })
  .meta({ ref: 'TransferStatus' })

export type TransferStatus = z.infer<typeof TransferStatusSchema>

export const TransfersAccountSchema = z
  .object({
    accountId: AccountIdSchema.meta({ description: 'The ID of the Account.' }),
    asset: AssetSchema.meta({
      description:
        'The asset symbol. Supported values are `usdc`, `eurc`, `ousd`, `pyusd`, `rlusd`, `usd`, and `eur`.',
      examples: ['usdc'],
    }),
  })
  .meta({
    description: 'The Account specific details for the transfer.',
    examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
  })
  .meta({ ref: 'transfers_Account' })

export type TransfersAccount = z.infer<typeof TransfersAccountSchema>

export const PaymentMethodIdSchema = z
  .string()
  .regex(/^paymentMethod_[a-f0-9\-]{36}$/)
  .meta({
    description:
      'The ID of the Payment Method, which is a UUID prefixed by the string `paymentMethod_`.',
    examples: ['paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324'],
  })
  .meta({ ref: 'PaymentMethodId' })

export type PaymentMethodId = z.infer<typeof PaymentMethodIdSchema>

export const PaymentMethodSchema = z
  .object({
    paymentMethodId: PaymentMethodIdSchema.meta({
      description: 'The ID of the Payment Method.',
      examples: ['paymentMethod_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
    }),
    asset: AssetSchema.meta({
      description: 'The asset symbol. Supported values are `usd` and `eur`.',
      examples: ['usd'],
    }),
  })
  .meta({
    description: 'The Payment Method specific details for the transfer.',
    examples: [
      { paymentMethodId: 'paymentMethod_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
    ],
  })
  .meta({ ref: 'PaymentMethod' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const AchDepositSourceSchema = z
  .object({
    currency: AssetSchema.meta({
      description: 'The fiat currency of the ACH deposit (e.g., `usd`).',
      examples: ['usd'],
    }),
    companyName: z
      .string()
      .max(16)
      .meta({
        description:
          'The company name from the ACH batch header record. Masked on webhook payloads.',
        examples: ['Acme Corp'],
      }),
    companyEntryDescription: z
      .string()
      .max(10)
      .meta({
        description: 'The company entry description from the ACH batch header record.',
        examples: ['PAYROLL'],
      }),
    individualIdentificationNumber: z
      .string()
      .max(15)
      .meta({
        description:
          'The individual identification number from the ACH entry detail record. For Person-to-Person WEB credit Entries, this field is required and contains the name of the consumer Originator. Masked on webhook payloads.',
        examples: ['JANE DOE'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'AchDepositSource' })

export type AchDepositSource = z.infer<typeof AchDepositSourceSchema>

export const FedwireDepositSourceSchema = z
  .object({
    currency: AssetSchema.meta({
      description: 'The fiat currency of the Fedwire deposit (e.g., `usd`).',
      examples: ['usd'],
    }),
    omad: z
      .string()
      .max(22)
      .meta({
        description:
          'The Output Message Accountability Data (OMAD), a unique identifier assigned by the Fedwire network to the wire transfer message. Returned empty for entity Fedwire deposits.',
        examples: ['20240101MMQFMP2P000001'],
      }),
    accountNumber: z
      .string()
      .min(4)
      .max(17)
      .meta({
        description:
          "The originator's bank account number. Masked on webhook payloads. Returned empty for entity Fedwire deposits.",
        examples: ['89770098'],
      }),
    originatorName: z
      .string()
      .max(35)
      .meta({
        description:
          'The name of the originator. Masked on webhook payloads. Returned empty for entity Fedwire deposits.',
        examples: ['Acme Corp'],
      }),
    originatorToBeneficiary: z
      .array(z.string().max(35))
      .max(4)
      .meta({
        description:
          'The Originator to Beneficiary Information (OBI) lines from the Fedwire message. Up to 4 lines, each up to 35 characters. Free-form and may contain identifying information about the originator. Masked on webhook payloads. May be absent for entity Fedwire deposits.',
        examples: [['Invoice 1234', 'Payment for services rendered']],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FedwireDepositSource' })

export type FedwireDepositSource = z.infer<typeof FedwireDepositSourceSchema>

export const TransferSourceSchema = z
  .xor([
    TransfersAccountSchema,
    PaymentMethodSchema,
    OnchainAddressSchema,
    AchDepositSourceSchema,
    FedwireDepositSourceSchema,
  ])
  .meta({ description: 'The source of the transfer.', examples: [{}] })
  .meta({ ref: 'TransferSource' })

export type TransferSource = z.infer<typeof TransferSourceSchema>

export const EmailAddressSchema = z
  .object({
    email: EmailSchema.meta({
      description:
        'The email address of the recipient. The recipient will need to have an account with Coinbase or onboard to Coinbase to receive the payment.',
      examples: ['recipient@example.com'],
    }),
  })
  .meta({
    description: 'The target of the payment is an email address.',
    examples: [{ email: 'recipient@example.com' }],
  })
  .meta({ ref: 'EmailAddress' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const EmailInstrumentSchema = z
  .intersection(
    EmailAddressSchema,
    z.object({
      asset: AssetSchema.meta({
        description: 'Asset symbol of the payment received by the recipient.',
      }),
    }),
  )
  .meta({
    description: 'The target of the payment is an email address.',
    examples: [{ email: 'recipient@example.com', asset: 'usd' }],
  })
  .meta({ ref: 'EmailInstrument' })

export type EmailInstrument = z.infer<typeof EmailInstrumentSchema>

export const TransferTargetSchema = z
  .xor([TransfersAccountSchema, PaymentMethodSchema, OnchainAddressSchema, EmailInstrumentSchema])
  .meta({ description: 'The target of the transfer.', examples: [{}] })
  .meta({ ref: 'TransferTarget' })

export type TransferTarget = z.infer<typeof TransferTargetSchema>

export const TransferExchangeRateSchema = z
  .object({
    sourceAsset: AssetSchema.meta({
      description: 'The asset being converted from.',
      examples: ['usd'],
    }),
    targetAsset: AssetSchema.meta({
      description: 'The asset being converted to.',
      examples: ['usdc'],
    }),
    rate: z
      .string()
      .meta({
        description:
          'The exchange rate value as a decimal string. Indicates how many units of the target asset equal one unit of the source asset.',
        examples: ['1'],
      }),
  })
  .meta({
    description:
      'Exchange rate information for currency conversion. The rate indicates how much of the target asset is equivalent to one unit of the source asset.',
    examples: [{ sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' }],
  })
  .meta({ ref: 'TransferExchangeRate' })

export type TransferExchangeRate = z.infer<typeof TransferExchangeRateSchema>

export const TransferFeeSchema = z
  .object({
    type: z
      .enum(['bank', 'conversion', 'network', 'other'])
      .meta({ description: 'The type of the fee, indicating its purpose.', examples: ['network'] }),
    amount: z
      .string()
      .meta({
        description: 'The amount of the fee in units of the asset specified by `asset`.',
        examples: ['1500000'],
      }),
    asset: AssetSchema.meta({ description: 'The asset symbol.', examples: ['usd'] }),
  })
  .meta({ description: 'A single fee for a transfer.' })
  .meta({ ref: 'TransferFee' })

export type TransferFee = z.infer<typeof TransferFeeSchema>

export const TransferFeesSchema = z
  .array(TransferFeeSchema)
  .meta({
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
  .meta({ ref: 'TransferFees' })

export type TransferFees = z.infer<typeof TransferFeesSchema>

export const TransferEstimateSchema = z
  .object({
    exchangeRate: TransferExchangeRateSchema.meta({
      description: 'The estimated exchange rate at the time this estimate was captured.',
    }).exactOptional(),
    targetAmount: z
      .string()
      .meta({
        description:
          'Estimated amount of the target asset that will be received, as a decimal string in standard unit denomination.',
        examples: ['85.00'],
      })
      .exactOptional(),
    targetAsset: AssetSchema.meta({
      description: 'The asset symbol of the estimated target amount.',
      examples: ['eur'],
    }).exactOptional(),
    fees: TransferFeesSchema.meta({
      description: 'The estimated fees at the time this estimate was captured.',
    }).exactOptional(),
    estimatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this estimate was captured.',
        examples: ['2023-10-08T14:30:00Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'TransferEstimate' })

export type TransferEstimate = z.infer<typeof TransferEstimateSchema>

export const TransferFailureCodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'A stable, machine-readable code indicating why the transfer reached the terminal `failed` state. New values may be added over time, so clients should tolerate an unrecognized value by falling back to `failureMessage`. See the [failures reference](https://docs.cdp.coinbase.com/api-reference/v2/failures#transfers) for per-code detail, including retry guidance.',
    examples: ['insufficient_balance'],
  })
  .meta({ ref: 'TransferFailureCode' })

export type TransferFailureCode = z.infer<typeof TransferFailureCodeSchema>

export const TransferFailureDetailsSchema = z
  .object({
    failureCode: TransferFailureCodeSchema,
    failureMessage: z
      .string()
      .meta({
        description: 'A human-readable description of why the transfer failed.',
        examples: ['Insufficient balance to complete this transfer.'],
      }),
    failureLink: UrlSchema.meta({
      description:
        'A link to documentation with detail on this `failureCode`, including cause, resolution steps, and retry guidance.',
      examples: ['https://docs.cdp.coinbase.com/api-reference/v2/failures#insufficient_balance'],
    }),
  })
  .meta({
    description:
      'Structured, machine-readable information about why a transfer failed. Always present when `status` is `failed` (a `generic_failure` code is used when no more specific code applies), and omitted otherwise.',
    examples: [
      {
        failureCode: 'insufficient_balance',
        failureMessage: 'Insufficient balance to complete this transfer.',
        failureLink: 'https://docs.cdp.coinbase.com/api-reference/v2/failures#insufficient_balance',
      },
    ],
  })
  .meta({ ref: 'TransferFailureDetails' })

export type TransferFailureDetails = z.infer<typeof TransferFailureDetailsSchema>

export const DepositDestinationReferenceSchema = z
  .object({ id: DepositDestinationIdSchema })
  .meta({
    description: 'A reference to the deposit destination associated with the transfer.',
    examples: [{ id: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' }],
  })
  .meta({ ref: 'DepositDestinationReference' })

export type DepositDestinationReference = z.infer<typeof DepositDestinationReferenceSchema>

export const TravelRuleStatusSchema = z
  .enum(['incomplete', 'completed'])
  .meta({ description: 'The status of a travel rule submission.', examples: ['incomplete'] })
  .meta({ ref: 'TravelRuleStatus' })

export type TravelRuleStatus = z.infer<typeof TravelRuleStatusSchema>

export const TransferDetailsSchema = z
  .object({
    depositDestination: DepositDestinationReferenceSchema.exactOptional(),
    onchainTransactions: z
      .array(
        z
          .object({
            transactionHash: z
              .string()
              .meta({
                description: 'The transaction hash.',
                examples: ['0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb'],
              }),
            network: PaymentNetworkSchema,
          })
          .meta({ description: 'An onchain transaction associated with the transfer.' }),
      )
      .meta({
        description: 'The onchain transactions associated with the transfer.',
        examples: [
          [
            {
              transactionHash: '0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb',
              network: 'base',
            },
          ],
        ],
      })
      .exactOptional(),
    travelRule: z
      .object({
        status: TravelRuleStatusSchema.exactOptional(),
        statusMessage: z
          .string()
          .meta({
            description:
              'Additional details about the current travel rule status. For example, when status is `incomplete`, this may indicate the specific missing information required to proceed.',
            examples: ['Originator date of birth is required.'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Travel rule compliance status for deposit transfers. Present when the transfer requires travel rule information.',
        examples: [
          { status: 'incomplete', statusMessage: 'Originator date of birth is required.' },
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TransferDetails' })

export type TransferDetails = z.infer<typeof TransferDetailsSchema>

export const TransferSchema = z
  .object({
    transferId: z
      .string()
      .meta({
        description: 'The ID of the transfer. Required when validateOnly is false.',
        examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      })
      .exactOptional(),
    status: TransferStatusSchema.exactOptional(),
    source: TransferSourceSchema,
    target: TransferTargetSchema,
    sourceAmount: z
      .string()
      .meta({
        description:
          'The amount of the source asset that will be transferred out, as a decimal string in standard unit denomination.',
        examples: ['103.50'],
      })
      .exactOptional(),
    sourceAsset: AssetSchema.meta({
      description: 'The asset symbol of the source amount.',
      examples: ['usd'],
    }).exactOptional(),
    targetAmount: z
      .string()
      .meta({
        description:
          'The amount of the target asset received, as a decimal string in standard unit denomination. May be omitted in the `quoted` state if the value cannot be guaranteed; see `estimate.targetAmount` for the expected value. Populated with the actual executed amount once the transfer completes.',
        examples: ['100.00'],
      })
      .exactOptional(),
    targetAsset: AssetSchema.meta({
      description: 'The asset symbol of the target amount.',
      examples: ['usdc'],
    }).exactOptional(),
    exchangeRate: TransferExchangeRateSchema.meta({
      description:
        'Exchange rate information for currency conversion. The rate indicates how much of the target asset is equivalent to one unit of the source asset. May be omitted in the `quoted` state if the rate cannot be guaranteed; see `estimate.exchangeRate` for the expected rate. Populated with the actual executed rate once the transfer completes.',
    }).exactOptional(),
    fees: TransferFeesSchema.meta({
      description:
        'The fees associated with this transfer. Different transfer types have different fee structures. May be omitted in the `quoted` state if the fees cannot be guaranteed; see `estimate.fees` for the expected fees. Populated with the actual fees once the transfer completes.',
    }).exactOptional(),
    estimate: TransferEstimateSchema.exactOptional(),
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the transfer was completed.',
        examples: ['2025-01-01T00:05:00Z'],
      })
      .exactOptional(),
    failureReason: z
      .string()
      .meta({
        description:
          'The reason for failure, if the transfer failed. Only present when status is `failed`.',
        examples: ['Insufficient balance to complete this transfer.'],
      })
      .exactOptional(),
    failureDetails: TransferFailureDetailsSchema.meta({
      description:
        'Structured, machine-readable failure information. Always present when status is `failed` (a `generic_failure` code is used when no more specific code applies), and omitted otherwise. Prefer this over the free-text `failureReason` for programmatic error handling.',
    }).exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this transfer will expire if not executed. Only present for `quoted` status. A new transfer must be created to obtain an updated quote after expiration. Required when validateOnly is false.',
        examples: ['2025-01-01T00:15:00Z'],
      })
      .exactOptional(),
    executedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the transfer was executed and moved to processing. Only present when status has progressed beyond `quoted`.',
        examples: ['2025-01-01T00:01:30Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the transfer was created. Required when validateOnly is false.',
        examples: ['2025-01-01T00:00:00Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the transfer was last updated. Required when validateOnly is false.',
        examples: ['2025-01-01T00:00:00Z'],
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    details: TransferDetailsSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Transfer' })

export type Transfer = z.infer<typeof TransferSchema>

export const CreateTransferSourceSchema = z
  .xor([TransfersAccountSchema])
  .meta({ description: 'The source of the transfer.', examples: [{}] })
  .meta({ ref: 'CreateTransferSource' })

export type CreateTransferSource = z.infer<typeof CreateTransferSourceSchema>

export const PositiveDecimalSchema = z
  .string()
  .regex(/^\+?(?:(?:0*[1-9]\d*)(?:\.\d*)?|0*\.\d*[1-9]\d*)$/)
  .meta({
    description: 'A positive decimal string without scientific notation or whitespace.',
    examples: ['100.00'],
  })
  .meta({ ref: 'PositiveDecimal' })

export type PositiveDecimal = z.infer<typeof PositiveDecimalSchema>

export const IsIntermediarySchema = z
  .boolean()
  .meta({
    description:
      "Indicates whether **Coinbase is acting as the intermediary Virtual Asset Service Provider (VASP)**, and your organization is acting as an originating VASP on behalf of your own end customer.\n\n**Background:**\n\nThe Travel Rule (FATF Recommendation 16) requires VASPs to collect and share certain information about virtual asset transfers. If your organization is a VASP, and you are acting on behalf of your end customer, you must provide additional Travel Rule data to satisfy compliance requirements.\n\n**Set to `true` when** your organization is itself a VASP acting on behalf of your own end customer (the true originator).\n\n**Set to `false` (or omit) when** your organization is not itself a VASP acting on behalf of an end customer — for example, if the virtual assets involved are your organization's own funds.\n\n**Impact on required fields:**\n\nWhen `isIntermediary` is `true`, you must provide the `originator` object with the following details:\n- The originator's (i.e. your end customer's) name\n- The originator's address\n- The originating institution (`financialServiceProvider` object with `name`, `address`, and `identifier`)\n- The originator's `accountNumber` at that institution when the originator is not directly custodied; omit otherwise\n\nIn certain jurisdictions, `personalId` and `dateOfBirth` must also reflect the **original sender's** identity — not your organization's. These fields will not be auto-populated from any internal KYC data when `isIntermediary` is `true`.\n",
    examples: [true],
  })
  .meta({ ref: 'IsIntermediary' })

export type IsIntermediary = z.infer<typeof IsIntermediarySchema>

export const FinancialServiceProviderIdentifierSchema = z
  .object({
    type: z
      .enum(['registry_id', 'lei'])
      .meta({
        description:
          'The identifier scheme used by `value`. Accepted schemes depend on the party; see the `financialServiceProvider` property on each party.',
      }),
    value: z
      .string()
      .meta({
        description:
          'The identifier value, in the scheme declared by `type`: a UUID for `registry_id`, or a 20-character ISO 17442 LEI for `lei`.',
        examples: ['5493001KJTIIGC8Y1R17'],
      }),
  })
  .meta({
    description:
      'Identifier for a financial service provider. The scheme in `type` determines how `value` is interpreted and validated.',
    examples: [{ type: 'lei', value: '5493001KJTIIGC8Y1R17' }],
  })
  .meta({ ref: 'FinancialServiceProviderIdentifier' })

export type FinancialServiceProviderIdentifier = z.infer<
  typeof FinancialServiceProviderIdentifierSchema
>

export const FinancialServiceProviderSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Display name of the financial service provider.',
        examples: ['Fidelity Digital Asset Services, LLC'],
      })
      .exactOptional(),
    identifier: FinancialServiceProviderIdentifierSchema.exactOptional(),
    address: PhysicalAddressSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FinancialServiceProvider' })

export type FinancialServiceProvider = z.infer<typeof FinancialServiceProviderSchema>

export const TravelRulePartySchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Full name of the party.', examples: ['John Doe'] })
      .exactOptional(),
    address: PhysicalAddressSchema.exactOptional(),
    financialInstitution: z
      .string()
      .meta({
        description:
          'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with a typed `identifier` — `registry_id` on\n> the beneficiary, `registry_id` or `lei` on the intermediary send originator.\n> Do not send both fields for the same party.',
        examples: ['PayPal, Inc.'],
        deprecated: true,
      })
      .exactOptional(),
    financialServiceProvider: FinancialServiceProviderSchema.meta({
      description:
        'Structured financial service provider for this party. On the beneficiary, `identifier.type` must be `registry_id`. On the originator, either `registry_id` or `lei` is accepted, and only when `isIntermediary` is true.',
      examples: [
        {
          name: 'Fidelity Digital Asset Services, LLC',
          identifier: { type: 'registry_id', value: '3f2504e0-4f89-41d3-9a0c-0305e82c3301' },
        },
      ],
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TravelRuleParty' })

export type TravelRuleParty = z.infer<typeof TravelRulePartySchema>

export const DateOfBirthSchema = z
  .object({
    day: z
      .string()
      .regex(/^[0-9]{2}$/)
      .length(2)
      .meta({ description: 'Day of birth (01-31).', examples: ['15'] })
      .exactOptional(),
    month: z
      .string()
      .regex(/^[0-9]{2}$/)
      .length(2)
      .meta({ description: 'Month of birth (01-12).', examples: ['08'] })
      .exactOptional(),
    year: z
      .string()
      .regex(/^[0-9]{4}$/)
      .length(4)
      .meta({ description: 'Year of birth (four digits).', examples: ['1990'] })
      .exactOptional(),
  })
  .meta({ description: 'Date of birth.', examples: [{ day: '15', month: '08', year: '1990' }] })
  .meta({ ref: 'DateOfBirth' })

export type DateOfBirth = z.infer<typeof DateOfBirthSchema>

export const TravelRuleOriginatorSchema = z
  .intersection(
    TravelRulePartySchema,
    z.object({
      accountNumber: z
        .string()
        .meta({
          description:
            "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
          examples: ['123456789'],
        })
        .exactOptional(),
      virtualAssetServiceProvider: z
        .object({
          identifier: z
            .string()
            .meta({
              description:
                'Identifier of the originating Virtual Asset Service Provider (VASP), passed through as provided.',
              examples: ['5493001KJTIIGC8Y1R17'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'The name of the originating Virtual Asset Service Provider (VASP).',
              examples: ['Fidelity Digital Asset Services, LLC'],
            })
            .exactOptional(),
          address: PhysicalAddressSchema.meta({
            description: 'The address of the originating Virtual Asset Service Provider (VASP).',
          }).exactOptional(),
        })
        .meta({
          description:
            'Information about the originating Virtual Asset Service Provider (VASP) that\nhandles cryptocurrency or other virtual assets on behalf of customers.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider` with the same `name` and `address` and a typed\n> `identifier`. This party, the intermediary send originator, accepts\n> `identifier.type` of `registry_id` (a UUID) or `lei`. The legacy `identifier`\n> string is passed through unchanged and is not converted into a typed\n> identifier. Do not send this field and `financialServiceProvider` for the\n> same party.',
          deprecated: true,
        })
        .exactOptional(),
      personalId: z
        .string()
        .meta({
          description:
            "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
          examples: ['123-45-6789'],
        })
        .exactOptional(),
      dateOfBirth: DateOfBirthSchema.meta({
        description:
          'Date of birth of the originator. Required by certain jurisdictions (such as Coinbase Luxembourg) to satisfy Travel Rule reporting obligations.',
        examples: [{ day: '15', month: '08', year: '1990' }],
      }).exactOptional(),
    }),
  )
  .meta({ description: 'Originator (sender) party.' })
  .meta({ ref: 'TravelRuleOriginator' })

export type TravelRuleOriginator = z.infer<typeof TravelRuleOriginatorSchema>

export const TravelRuleBeneficiarySchema = z
  .intersection(
    TravelRulePartySchema,
    z.object({
      walletType: z
        .enum(['custodial', 'self_custody'])
        .meta({ description: "The type of the beneficiary's wallet.", examples: ['custodial'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Beneficiary (receiver) party.' })
  .meta({ ref: 'TravelRuleBeneficiary' })

export type TravelRuleBeneficiary = z.infer<typeof TravelRuleBeneficiarySchema>

export const TravelRuleSchema = z
  .object({
    isSelf: z
      .boolean()
      .meta({
        description:
          'Indicates whether the user attests that the receiving wallet belongs to them.',
        examples: [true],
      })
      .exactOptional(),
    isIntermediary: IsIntermediarySchema.exactOptional(),
    attestVerifiedWalletOwnership: z
      .boolean()
      .meta({
        description:
          "When `true`, you attest that the beneficiary's wallet ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this transfer.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the beneficiary's wallet ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
        examples: [true],
      })
      .exactOptional(),
    originator: TravelRuleOriginatorSchema.exactOptional(),
    beneficiary: TravelRuleBeneficiarySchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TravelRule' })

export type TravelRule = z.infer<typeof TravelRuleSchema>

export const TransferRequestSchema = z
  .object({
    source: CreateTransferSourceSchema,
    target: TransferTargetSchema,
    amount: PositiveDecimalSchema.meta({
      description:
        'The amount of the transfer, as a decimal string in standard unit denomination of the asset specified by `asset` (e.g., "100.00" for 100 USD, "0.05" for 0.05 ETH).',
      examples: ['100.00'],
    }),
    asset: AssetSchema.meta({
      description:
        'The symbol of the asset for the amount. It must match the asset of the source when `amountType` is `source` (the default), or the asset of the target when `amountType` is `target`.',
      examples: ['usd'],
    }),
    amountType: z
      .enum(['target', 'source'])
      .default('source')
      .meta({
        description:
          'Specifies whether the given amount is to be received by the target or taken from the source.\n\n- `target`: The transfer `target` receives the exact value specified in `amount`. Fees are added to the amount taken from the transfer `source`.\n- `source`: The transfer `target` receives the value specified in `amount`, minus any fees.\n',
        examples: ['source'],
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, validates the transfer without initiating it.  If the request is valid, a 2xx will be returned. If the request is invalid, a 4xx error will be returned. The response will include an errorType, for e.g. invalid_target if the specified target cannot receive funds.',
        examples: [false],
      })
      .exactOptional(),
    execute: z
      .boolean()
      .meta({
        description:
          'Whether to immediately execute the transfer. If false, the transfer will be created in quoted status and must be executed manually via the /execute endpoint.',
        examples: [true],
      }),
    metadata: MetadataSchema.exactOptional(),
    travelRule: TravelRuleSchema.meta({
      description:
        'Travel Rule compliance information for this transfer. Required for transfers to external wallets above regulatory thresholds. Fields required differ by region and Coinbase contracting entity.',
      examples: [
        {
          isSelf: false,
          isIntermediary: false,
          originator: {
            name: 'John Doe',
            address: {
              line1: '123 Main St',
              city: 'San Francisco',
              state: 'CA',
              postCode: '94105',
              countryCode: 'US',
            },
          },
          beneficiary: { name: 'Jane Smith', walletType: 'custodial' },
        },
      ],
    }).exactOptional(),
  })
  .meta({ description: 'A request to create a transfer.' })
  .meta({ ref: 'TransferRequest' })

export type TransferRequest = z.infer<typeof TransferRequestSchema>

export const DepositTravelRuleVaspSchema = z
  .object({
    identifier: z
      .string()
      .meta({
        description:
          'Identifier of the Virtual Asset Service Provider (VASP), passed through as provided.',
        examples: ['5493001KJTIIGC8Y1R17'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the Virtual Asset Service Provider (VASP).',
        examples: ['Fidelity Digital Asset Services, LLC'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the Virtual Asset Service Provider (VASP) for a deposit\ntravel rule submission.\n\n> **Deprecation Notice:** Superseded by\n> `DepositTravelRuleOriginator.financialServiceProvider`. Accepted for backward\n> compatibility; no removal date has been announced. The deposit originator\n> accepts `identifier.type: registry_id` only, as a UUID; `lei` is rejected. The\n> legacy `identifier` string is passed through unchanged and is not a substitute\n> for a registry ID. Do not send this field and `financialServiceProvider` for the\n> same party.',
    examples: [
      { identifier: '5493001KJTIIGC8Y1R17', name: 'Fidelity Digital Asset Services, LLC' },
    ],
    deprecated: true,
  })
  .meta({ ref: 'DepositTravelRuleVasp' })

export type DepositTravelRuleVasp = z.infer<typeof DepositTravelRuleVaspSchema>

export const DepositTravelRuleOriginatorSchema = z
  .object({
    accountNumber: z
      .string()
      .meta({
        description:
          "The originator's account number at their originating financial institution. Required for intermediary transfers where the originator is not directly custodied; omit otherwise.",
        examples: ['123456789'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name of the originator.', examples: ['John Doe'] })
      .exactOptional(),
    address: PhysicalAddressSchema.exactOptional(),
    financialInstitution: z
      .string()
      .meta({
        description:
          'Name of the financial institution.\n\n> **Deprecation Notice:** Superseded by `financialServiceProvider`. Accepted\n> for backward compatibility; no removal date has been announced. Replacement:\n> `financialServiceProvider.name` with `identifier.type: registry_id`. Do not\n> send both fields for the same party.',
        examples: ['PayPal, Inc.'],
        deprecated: true,
      })
      .exactOptional(),
    virtualAssetServiceProvider: DepositTravelRuleVaspSchema.exactOptional(),
    financialServiceProvider: FinancialServiceProviderSchema.meta({
      description:
        'Structured financial service provider for the originator. `identifier.type` must be `registry_id`; `lei` is not accepted on deposit submissions.',
      examples: [
        {
          name: 'Fidelity Digital Asset Services, LLC',
          identifier: { type: 'registry_id', value: '3f2504e0-4f89-41d3-9a0c-0305e82c3301' },
        },
      ],
    }).exactOptional(),
    personalId: z
      .string()
      .meta({
        description:
          "Personal identifier for travel rule compliance. For individuals: passport number, national ID, or driver's license. For institutions: LEI (Legal Entity Identifier).",
        examples: ['123-45-6789'],
      })
      .exactOptional(),
    dateOfBirth: DateOfBirthSchema.meta({
      description: 'Date of birth of the originator.',
    }).exactOptional(),
    walletType: z
      .enum(['custodial', 'self_custody'])
      .meta({ description: "The type of the originator's wallet.", examples: ['custodial'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DepositTravelRuleOriginator' })

export type DepositTravelRuleOriginator = z.infer<typeof DepositTravelRuleOriginatorSchema>

export const DepositTravelRuleBeneficiarySchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Full name of the beneficiary.', examples: ['Jane Smith'] })
      .exactOptional(),
  })
  .meta({
    description: 'Beneficiary information for a deposit travel rule submission.',
    examples: [{ name: 'Jane Smith' }],
  })
  .meta({ ref: 'DepositTravelRuleBeneficiary' })

export type DepositTravelRuleBeneficiary = z.infer<typeof DepositTravelRuleBeneficiarySchema>

export const DepositTravelRuleRequestSchema = z
  .object({
    isSelf: z
      .boolean()
      .meta({
        description:
          'Indicates whether the user attests that the originating wallet belongs to them.',
        examples: [false],
      })
      .exactOptional(),
    isIntermediary: IsIntermediarySchema.exactOptional(),
    attestVerifiedWalletOwnership: z
      .boolean()
      .meta({
        description:
          "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
        examples: [true],
      })
      .exactOptional(),
    originator: DepositTravelRuleOriginatorSchema.meta({
      description: 'Originator information for the travel rule submission.',
    }).exactOptional(),
    beneficiary: DepositTravelRuleBeneficiarySchema.meta({
      description: 'Beneficiary information for the travel rule submission.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DepositTravelRuleRequest' })

export type DepositTravelRuleRequest = z.infer<typeof DepositTravelRuleRequestSchema>

export const DepositTravelRuleResponseSchema = z
  .object({
    status: TravelRuleStatusSchema,
    missingFields: z
      .array(z.string().meta({ examples: ['originator.name'] }))
      .meta({
        description:
          'List of field paths that are still required to complete travel rule compliance. Each entry is a dot-separated path (e.g., "originator.name", "originator.address.countryCode"). Empty when status is "completed".',
        examples: [['originator.address.countryCode']],
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'Additional context about the current status. Present when status is `incomplete` to explain what needs to be fixed before the transfer can proceed.',
        examples: ['Originator date of birth is required.'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response from submitting travel rule information for a deposit transfer.',
    examples: [{ status: 'incomplete', missingFields: ['originator.address.countryCode'] }],
  })
  .meta({ ref: 'DepositTravelRuleResponse' })

export type DepositTravelRuleResponse = z.infer<typeof DepositTravelRuleResponseSchema>

export const PaymentSessionIdSchema = z
  .string()
  .regex(/^paymentSession_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'PaymentSessionId' })

export type PaymentSessionId = z.infer<typeof PaymentSessionIdSchema>

export const PaymentTargetNetworkSchema = z
  .enum(['base', 'base-sepolia'])
  .meta({
    description:
      'The blockchain network supported for payment session targets. Testnet networks are only available in sandbox environments.',
    examples: ['base'],
  })
  .meta({ ref: 'PaymentTargetNetwork' })

export type PaymentTargetNetwork = z.infer<typeof PaymentTargetNetworkSchema>

export const PaymentTargetWalletSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The blockchain address of the recipient.',
      examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
    }),
    network: PaymentTargetNetworkSchema.meta({
      description: 'The blockchain network for the payment.',
      examples: ['base'],
    }).exactOptional(),
  })
  .meta({
    description: 'A blockchain wallet address used as a payment target (merchant recipient).',
    examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
  })
  .meta({ ref: 'PaymentTargetWallet' })

export type PaymentTargetWallet = z.infer<typeof PaymentTargetWalletSchema>

export const PaymentSessionTargetSchema = z
  .xor([PaymentTargetWalletSchema, TransfersAccountSchema])
  .meta({ description: 'The target of the payment.' })
  .meta({ ref: 'PaymentSessionTarget' })

export type PaymentSessionTarget = z.infer<typeof PaymentSessionTargetSchema>

export const PaymentExpiriesSchema = z
  .object({
    authorizationExpiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp after which authorization attempts are rejected. Defaults to now + 1 day if omitted. The session remains in its current pre-authorization status; the merchant must explicitly cancel the session.',
        examples: ['2025-12-31T23:59:59.000Z'],
      })
      .exactOptional(),
    captureExpiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp after which capture attempts are rejected. Defaults to now + 7 days if omitted. The session remains in its current status; the merchant must explicitly void to release uncaptured funds.',
        examples: ['2026-01-15T23:59:59.000Z'],
      })
      .exactOptional(),
    refundExpiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp after which refund attempts are rejected. Defaults to now + 30 days if omitted. The session remains in its current status; the refund window is simply closed.',
        examples: ['2026-02-15T23:59:59.000Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deadlines for each stage of the payment session lifecycle. All fields are optional; when omitted from a create request, the following defaults apply: `authorizationExpiresAt` = now + 1 day, `captureExpiresAt` = now + 7 days, `refundExpiresAt` = now + 30 days.\n\nExpiries must satisfy `authorizationExpiresAt` ≤ `captureExpiresAt` ≤ `refundExpiresAt`. The API returns a 400 error if this constraint is violated.\n\nEach deadline acts as a guard — after it passes, the corresponding action is rejected, but the session remains in its current status. No automatic state transitions occur; the merchant must take explicit action (e.g., cancel or void) to move the session to a terminal state.',
    examples: [
      {
        authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
        captureExpiresAt: '2026-01-15T23:59:59.000Z',
        refundExpiresAt: '2026-02-15T23:59:59.000Z',
      },
    ],
  })
  .meta({ ref: 'PaymentExpiries' })

export type PaymentExpiries = z.infer<typeof PaymentExpiriesSchema>

export const PaymentSourceNetworkSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The blockchain network supported for payment session sources. Testnet networks are only available in sandbox environments.',
    examples: ['base'],
  })
  .meta({ ref: 'PaymentSourceNetwork' })

export type PaymentSourceNetwork = z.infer<typeof PaymentSourceNetworkSchema>

export const PaymentSourceWalletSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The blockchain address of the payer.',
      examples: ['0xAbC1234567890aBcDeF1234567890AbCdEf123456'],
    }),
    network: PaymentSourceNetworkSchema.meta({
      description: 'The blockchain network for the payment.',
      examples: ['base'],
    }).exactOptional(),
    asset: AssetSchema.meta({
      description: 'The asset used for the payment.',
      examples: ['usdc'],
    }).exactOptional(),
  })
  .meta({
    description: 'A blockchain wallet address used as a payment source.',
    examples: [
      { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
    ],
  })
  .meta({ ref: 'PaymentSourceWallet' })

export type PaymentSourceWallet = z.infer<typeof PaymentSourceWalletSchema>

export const PaymentSourceCoinbaseSchema = z
  .object({
    coinbaseUserId: z
      .string()
      .meta({
        description: 'The unique identifier of the payer within Coinbase.',
        examples: ['coinbase_user_abc123'],
      }),
  })
  .meta({ description: 'A Coinbase account authenticated via OAuth, used as a payment source.' })
  .meta({ ref: 'PaymentSourceCoinbase' })

export type PaymentSourceCoinbase = z.infer<typeof PaymentSourceCoinbaseSchema>

export const PaymentSessionSourceSchema = z
  .xor([PaymentSourceWalletSchema, PaymentSourceCoinbaseSchema])
  .meta({
    description:
      'The source of the payment. Can be either an onchain wallet address or a Coinbase account authenticated via OAuth.',
    examples: [
      { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
    ],
  })
  .meta({ ref: 'PaymentSessionSource' })

export type PaymentSessionSource = z.infer<typeof PaymentSessionSourceSchema>

export const PaymentSessionStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The most recent meaningful event on the payment session.\nFor session-level milestones the value is one of `created` or `canceled`. For action outcomes the value follows the pattern `{action}_{result}` — e.g. `authorization_succeeded`, `capture_pending`, `refund_failed`.',
    examples: ['created'],
  })
  .meta({ ref: 'PaymentSessionStatus' })

export type PaymentSessionStatus = z.infer<typeof PaymentSessionStatusSchema>

export const PaymentSessionBalancesSchema = z
  .object({
    capturable: z
      .string()
      .meta({
        description:
          'Authorized funds not yet captured or voided. Decreases with each capture or void.',
        examples: ['1.00'],
      })
      .exactOptional(),
    captured: z
      .string()
      .meta({ description: 'Total funds captured across all captures.', examples: ['0'] })
      .exactOptional(),
    refundable: z
      .string()
      .meta({
        description: 'Captured funds not yet refunded. Equals `captured` minus `refunded`.',
        examples: ['0'],
      })
      .exactOptional(),
    refunded: z
      .string()
      .meta({ description: 'Total funds refunded across all refunds.', examples: ['0'] })
      .exactOptional(),
  })
  .meta({
    description:
      "Running totals tracking how funds move through the session. All amounts are decimal representations denominated in the session's `asset`.",
    examples: [{ capturable: '1.00', captured: '0', refundable: '0', refunded: '0' }],
  })
  .meta({ ref: 'PaymentSessionBalances' })

export type PaymentSessionBalances = z.infer<typeof PaymentSessionBalancesSchema>

export const AuthorizationIdSchema = z
  .string()
  .regex(/^authorization_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the authorization, a UUID prefixed by `authorization_`.',
    examples: ['authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'AuthorizationId' })

export type AuthorizationId = z.infer<typeof AuthorizationIdSchema>

export const PaymentActionStatusSchema = z
  .enum(['pending', 'succeeded', 'failed'])
  .meta({
    description:
      'The current status of a payment action (authorization, capture, void, or refund).',
    examples: ['pending'],
  })
  .meta({ ref: 'PaymentActionStatus' })

export type PaymentActionStatus = z.infer<typeof PaymentActionStatusSchema>

export const PaymentErrorSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'A machine-readable error code.', examples: ['insufficient_funds'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable description of the error.',
        examples: ['The payer does not have sufficient funds.'],
      })
      .exactOptional(),
    occurredAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the error occurred.',
        examples: ['2025-06-15T12:00:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An error that occurred during a payment operation.',
    examples: [
      {
        code: 'insufficient_funds',
        message: 'The payer does not have sufficient funds.',
        occurredAt: '2025-06-15T12:00:00.000Z',
      },
    ],
  })
  .meta({ ref: 'PaymentError' })

export type PaymentError = z.infer<typeof PaymentErrorSchema>

export const ExternalReferenceIdSchema = z
  .string()
  .max(256)
  .meta({
    description:
      "A merchant-provided internal identifier for a resource from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
    examples: ['merchant-reference-abc123'],
  })
  .meta({ ref: 'ExternalReferenceId' })

export type ExternalReferenceId = z.infer<typeof ExternalReferenceIdSchema>

export const CustomerReferenceCodeSchema = z
  .string()
  .max(128)
  .meta({
    description:
      'A short customer-facing reference for an operation. It must not contain personally identifiable information (PII) or payment credentials.',
    examples: ['REF-ABC123'],
  })
  .meta({ ref: 'CustomerReferenceCode' })

export type CustomerReferenceCode = z.infer<typeof CustomerReferenceCodeSchema>

export const OperationCustomerDisplaySchema = z
  .object({
    referenceCode: CustomerReferenceCodeSchema.meta({
      description: 'A short customer-facing reference code for this payment operation.',
      examples: ['REF-ABC123'],
    }).exactOptional(),
  })
  .meta({
    description: 'Customer-facing display information for a payment operation.',
    examples: [{ referenceCode: 'REF-ABC123' }],
  })
  .meta({ ref: 'OperationCustomerDisplay' })

export type OperationCustomerDisplay = z.infer<typeof OperationCustomerDisplaySchema>

export const OnchainTransactionSchema = z
  .object({
    transactionHash: z
      .string()
      .meta({
        description: 'The blockchain transaction hash.',
        examples: ['0xabc123def456789012345678901234567890abcdef1234567890abcdef123456'],
      }),
    network: PaymentSourceNetworkSchema.meta({
      description: 'The blockchain network the transaction occurred on.',
      examples: ['base'],
    }),
  })
  .meta({ description: 'An onchain transaction associated with a payment action.' })
  .meta({ ref: 'OnchainTransaction' })

export type OnchainTransaction = z.infer<typeof OnchainTransactionSchema>

export const AuthorizationSchema = z
  .object({
    authorizationId: AuthorizationIdSchema.meta({
      description: 'The unique identifier of the authorization.',
      examples: ['authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    paymentSessionId: PaymentSessionIdSchema.meta({
      description: 'The ID of the payment session this authorization belongs to.',
      examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    status: PaymentActionStatusSchema.meta({
      description: 'The current status of the authorization.',
      examples: ['pending'],
    }).exactOptional(),
    amount: z
      .string()
      .meta({
        description:
          "A decimal representation of the authorized amount, denominated in the session's `asset`.",
        examples: ['1.00'],
      })
      .exactOptional(),
    error: PaymentErrorSchema.exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human-readable message describing the outcome or status for display. Returned for x402 authorizations; omitted for other authorization flows unless documented otherwise.',
        examples: ['Your payment was successfully submitted'],
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "A merchant-provided internal identifier for this authorization, from the merchant's own system—not visible to the payer. Present only when supplied on the authorization request.",
      examples: ['merchant-authorization-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Customer-facing display data for this authorization, shown to the payer. Present when supplied on the authorization request or when the session's `orderCode` fallback applies; otherwise omitted.",
    }).exactOptional(),
    source: PaymentSessionSourceSchema.meta({
      description:
        "The payer for this authorization. For wallet authorizations, this is the blockchain address that signed the payloads. For Coinbase authorizations, this is the authenticated Coinbase account. This value is also reflected on the parent payment session's `source` field after a successful authorization.",
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }).exactOptional(),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
        description: 'The onchain transactions associated with this authorization.',
        examples: [
          [
            {
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the authorization was created.',
        examples: ['2025-06-15T12:00:00.000Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the authorization was last updated.',
        examples: ['2025-06-15T12:01:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Authorization' })

export type Authorization = z.infer<typeof AuthorizationSchema>

export const CaptureIdSchema = z
  .string()
  .regex(/^capture_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the capture, a UUID prefixed by `capture_`.',
    examples: ['capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'CaptureId' })

export type CaptureId = z.infer<typeof CaptureIdSchema>

export const CaptureSchema = z
  .object({
    captureId: CaptureIdSchema.meta({
      description: 'The unique identifier of the capture.',
      examples: ['capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    paymentSessionId: PaymentSessionIdSchema.meta({
      description: 'The ID of the payment session this capture belongs to.',
      examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    status: PaymentActionStatusSchema.meta({
      description: 'The current status of the capture.',
      examples: ['pending'],
    }).exactOptional(),
    amount: z
      .string()
      .meta({
        description:
          "A decimal representation of the captured amount, denominated in the session's `asset`.",
        examples: ['1.00'],
      })
      .exactOptional(),
    finalCapture: z
      .boolean()
      .meta({
        description:
          'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
        examples: [true],
      }),
    error: PaymentErrorSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "A merchant-provided internal identifier for this capture, from the merchant's own system—not visible to the payer. A manual capture uses the caller-provided value; an auto-capture reuses the authorization's value and omits it when the authorization omitted it. It never falls back to `PaymentSession.externalReferenceId`.",
      examples: ['merchant-capture-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Customer-facing display data for this capture, shown to the payer. A manual capture falls back to the session's `orderCode` when `referenceCode` is omitted; an auto-capture reuses the authorization's `referenceCode`.",
    }).exactOptional(),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
        description: 'The onchain transactions associated with this capture.',
        examples: [
          [
            {
              transactionHash: '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
              network: 'base',
            },
          ],
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the capture was created.',
        examples: ['2025-06-15T12:20:00.000Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the capture was last updated.',
        examples: ['2025-06-15T12:21:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Capture' })

export type Capture = z.infer<typeof CaptureSchema>

export const VoidIdSchema = z
  .string()
  .regex(/^void_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the void, a UUID prefixed by `void_`.',
    examples: ['void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'VoidId' })

export type VoidId = z.infer<typeof VoidIdSchema>

export const VoidSchema = z
  .object({
    voidId: VoidIdSchema.meta({
      description: 'The unique identifier of the void.',
      examples: ['void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    paymentSessionId: PaymentSessionIdSchema.meta({
      description: 'The ID of the payment session this void belongs to.',
      examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    status: PaymentActionStatusSchema.meta({
      description: 'The current status of the void.',
      examples: ['pending'],
    }).exactOptional(),
    amount: z
      .string()
      .meta({
        description:
          "A decimal representation of the voided amount, denominated in the session's `asset`.",
        examples: ['1.00'],
      })
      .exactOptional(),
    error: PaymentErrorSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "A merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer. Present only when supplied on the create void request.",
      examples: ['merchant-void-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Customer-facing display data for this void, shown to the payer. Present when supplied on the create void request or when the session's `orderCode` fallback applies; otherwise omitted.",
    }).exactOptional(),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
        description: 'The onchain transactions associated with this void.',
        examples: [
          [
            {
              transactionHash: '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
              network: 'base',
            },
          ],
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the void was created.',
        examples: ['2025-06-15T12:30:00.000Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the void was last updated.',
        examples: ['2025-06-15T12:31:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Void' })

export type Void = z.infer<typeof VoidSchema>

export const RefundIdSchema = z
  .string()
  .regex(/^refund_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the refund, a UUID prefixed by `refund_`.',
    examples: ['refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'RefundId' })

export type RefundId = z.infer<typeof RefundIdSchema>

export const RefundWalletSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The onchain crypto address from which to fund the refund.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
  })
  .meta({
    description:
      'An onchain address from which funds are pulled to fund the refund. Network and asset are inferred from the payment session.',
  })
  .meta({ ref: 'RefundWallet' })

export type RefundWallet = z.infer<typeof RefundWalletSchema>

export const RefundCoinbaseSchema = z
  .object({
    coinbaseUserId: z
      .string()
      .meta({
        description: 'The unique identifier of the Coinbase retail account.',
        examples: ['coinbase_user_abc123'],
      }),
    asset: AssetSchema.meta({
      description: 'The asset to refund. Currently only `usdc` is supported.',
      examples: ['usdc'],
    }),
  })
  .meta({
    description:
      "The merchant's Coinbase retail account the refund is paid from, identified by `coinbaseUserId`.",
    examples: [{ coinbaseUserId: 'coinbase_user_abc123', asset: 'usdc' }],
  })
  .meta({ ref: 'RefundCoinbase' })

export type RefundCoinbase = z.infer<typeof RefundCoinbaseSchema>

export const RefundSourceSchema = z
  .xor([TransfersAccountSchema, RefundWalletSchema, RefundCoinbaseSchema])
  .meta({
    description:
      'The source from which a refund is funded: a CDP account (`accountId`), an onchain address (`address`), or a Coinbase retail account (`coinbaseUserId`).',
  })
  .meta({ ref: 'RefundSource' })

export type RefundSource = z.infer<typeof RefundSourceSchema>

export const RefundSchema = z
  .object({
    refundId: RefundIdSchema.meta({
      description: 'The unique identifier of the refund.',
      examples: ['refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    paymentSessionId: PaymentSessionIdSchema.meta({
      description: 'The ID of the payment session this refund belongs to.',
      examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    source: RefundSourceSchema.meta({
      description:
        'The source from which the refund is funded. Can be a CDP account, an onchain address, or a Coinbase retail account.',
      examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
    }).exactOptional(),
    status: PaymentActionStatusSchema.meta({
      description: 'The current status of the refund.',
      examples: ['pending'],
    }).exactOptional(),
    amount: z
      .string()
      .meta({
        description:
          "A decimal representation of the refunded amount, denominated in the session's `asset`.",
        examples: ['0.50'],
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description: 'The reason for the refund.',
        examples: ['Customer returned the item.'],
      })
      .exactOptional(),
    error: PaymentErrorSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "A merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer. Present only when supplied on the create refund request.",
      examples: ['merchant-refund-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Customer-facing display data for this refund, shown to the payer. Present when supplied on the create refund request or when the session's `orderCode` fallback applies; otherwise omitted.",
    }).exactOptional(),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
        description: 'The onchain transactions associated with this refund.',
        examples: [
          [
            {
              transactionHash: '0x012345678901234567890abcdef1234567890abcdef1234567890abcdef1234',
              network: 'base',
            },
          ],
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the refund was created.',
        examples: ['2025-06-15T12:40:00.000Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the refund was last updated.',
        examples: ['2025-06-15T12:41:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Refund' })

export type Refund = z.infer<typeof RefundSchema>

export const PaymentRedirectSchema = z
  .object({
    failureUrl: UrlSchema.meta({
      description: 'The URL to redirect the payer to on payment failure.',
      examples: ['https://merchant.example.com/payment/failed'],
    }).exactOptional(),
    successUrl: UrlSchema.meta({
      description: 'The URL to redirect the payer to on payment success.',
      examples: ['https://merchant.example.com/payment/success'],
    }).exactOptional(),
  })
  .meta({
    description:
      'Redirect URLs used to direct the payer after a web-based payment flow completes or fails.',
    examples: [
      {
        failureUrl: 'https://merchant.example.com/payment/failed',
        successUrl: 'https://merchant.example.com/payment/success',
      },
    ],
  })
  .meta({ ref: 'PaymentRedirect' })

export type PaymentRedirect = z.infer<typeof PaymentRedirectSchema>

export const CustomerDisplaySchema = z
  .object({
    merchantName: z
      .string()
      .max(128)
      .meta({
        description:
          "The merchant name to display on the payment UI. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
        examples: ['Acme Store'],
      })
      .exactOptional(),
    displayAmount: z
      .object({
        amount: z
          .string()
          .meta({
            description: 'The display amount as a decimal string (e.g., `"1.37"`).',
            examples: ['1.37'],
          }),
        currency: z
          .string()
          .meta({
            description:
              'An ISO 4217 currency code in lowercase for the display amount (e.g., `cad`, `usd`).',
            examples: ['cad'],
          }),
      })
      .meta({
        description:
          "The amount to present to the payer, which may differ from the authoritative settlement amount and asset. Commonly used when the payer's local currency differs from the settlement currency (e.g., charging in USD but displaying the equivalent in CAD). Stored and returned as-is — no cross-validation is performed against the authoritative `amount` and `asset`. Both `amount` and `currency` must be provided together.",
        examples: [{ amount: '1.37', currency: 'cad' }],
      })
      .exactOptional(),
    orderCode: z
      .string()
      .max(128)
      .meta({
        description:
          'A customer-visible code for the overall order. When omitted, CDP generates one and returns it. It must not contain personally identifiable information (PII) or payment credentials.',
        examples: ['ORDER-ABC123'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Merchant-provided display data shown to the payer during checkout. All fields are informational only — stored and returned as-is, with no effect on payment processing, settlement, or validation.',
    examples: [{ merchantName: 'Acme Store', displayAmount: { amount: '1.37', currency: 'cad' } }],
  })
  .meta({ ref: 'CustomerDisplay' })

export type CustomerDisplay = z.infer<typeof CustomerDisplaySchema>

export const PaymentSessionSchema = z
  .object({
    paymentSessionId: PaymentSessionIdSchema.meta({
      description: 'The unique identifier of the payment session.',
      examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }).exactOptional(),
    entityId: z
      .string()
      .meta({
        description: 'The ID of the entity that owns the payment session.',
        examples: ['entity_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      })
      .exactOptional(),
    amount: z
      .string()
      .meta({
        description: 'A decimal representation of the payment amount, denominated in `asset`.',
        examples: ['1.00'],
      })
      .exactOptional(),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset for the payment amount.',
      examples: ['usdc'],
    }).exactOptional(),
    target: PaymentSessionTargetSchema.meta({
      description: 'The target of the payment session.',
      examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
    }).exactOptional(),
    autoCapture: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
        examples: [false],
      })
      .exactOptional(),
    expiries: PaymentExpiriesSchema.exactOptional(),
    source: PaymentSessionSourceSchema.meta({
      description:
        'The source of the payment session. Set after a successful authorization. Not present before authorization.',
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }).exactOptional(),
    status: PaymentSessionStatusSchema.meta({
      description: 'The most recent meaningful event on the payment session.',
      examples: ['created'],
    }).exactOptional(),
    balances: PaymentSessionBalancesSchema.exactOptional(),
    authorizations: z
      .array(AuthorizationSchema)
      .meta({ description: 'The authorizations for this payment session.' })
      .exactOptional(),
    captures: z
      .array(CaptureSchema)
      .meta({ description: 'The captures for this payment session.' })
      .exactOptional(),
    voids: z
      .array(VoidSchema)
      .meta({ description: 'The voids for this payment session.' })
      .exactOptional(),
    refunds: z
      .array(RefundSchema)
      .meta({ description: 'The refunds for this payment session.' })
      .exactOptional(),
    url: UrlSchema.meta({
      description:
        'A URL to the hosted payment page where the payer can complete this payment session.',
      examples: [
        'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      ],
      readOnly: true,
    }).exactOptional(),
    x402Url: UrlSchema.meta({
      description:
        'URL for the hosted x402 payment flow. This endpoint expects an HTTP **POST** request (for example, submitting the x402 payment via request headers); do not treat it as a page opened with GET alone. Only present when the payment target supports a wallet source.',
      examples: [
        'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
      ],
      readOnly: true,
    }).exactOptional(),
    redirect: PaymentRedirectSchema.exactOptional(),
    customerDisplay: CustomerDisplaySchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: z
      .string()
      .max(256)
      .meta({
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
        examples: ['merchant-order-abc123'],
      })
      .exactOptional(),
    cancellationReason: z
      .string()
      .meta({
        description:
          'The reason the payment session was canceled. Only present when the session has been canceled.',
        examples: ['Customer requested cancellation.'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the payment session was created.',
        examples: ['2025-06-15T12:00:00.000Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the payment session was last updated.',
        examples: ['2025-06-15T12:05:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PaymentSession' })

export type PaymentSession = z.infer<typeof PaymentSessionSchema>

export const PersonSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Full legal name of the person.', examples: ['John Doe'] })
      .exactOptional(),
    address: PhysicalAddressSchema.meta({
      description: 'Physical address of the person.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const PaymentSessionComplianceSchema = z
  .intersection(
    ComplianceSchema,
    z.object({
      buyer: PersonSchema.meta({
        description:
          'Information about the person paying. Required by some entity configurations to meet regulatory requirements for fund transfers. When required, omitting this field or leaving required sub-fields empty returns a 400 listing the specific fields needed.',
        writeOnly: true,
      }).exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PaymentSessionCompliance' })

export type PaymentSessionCompliance = z.infer<typeof PaymentSessionComplianceSchema>

export const CreatePaymentSessionRequestSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'A decimal representation of the payment amount, denominated in `asset`.',
        examples: ['1.00'],
      }),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset for the payment amount.',
      examples: ['usdc'],
    }),
    target: PaymentSessionTargetSchema.meta({
      description: 'The target of the payment session.',
      examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
    }),
    expiries: PaymentExpiriesSchema.exactOptional(),
    redirect: PaymentRedirectSchema.exactOptional(),
    autoCapture: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, a capture is automatically created after a successful authorization. When false or omitted, the merchant must create captures manually via the captures endpoint.',
        examples: [false],
      })
      .exactOptional(),
    externalReferenceId: z
      .string()
      .max(256)
      .meta({
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
        examples: ['merchant-order-abc123'],
      })
      .exactOptional(),
    customerDisplay: CustomerDisplaySchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    compliance: PaymentSessionComplianceSchema.meta({
      description:
        'Compliance context for this payment session. Carries buyer information required by some entity configurations to meet regulatory requirements.',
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
      writeOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A request to create a new payment session.' })
  .meta({ ref: 'CreatePaymentSessionRequest' })

export type CreatePaymentSessionRequest = z.infer<typeof CreatePaymentSessionRequestSchema>

export const CancelPaymentSessionRequestSchema = z
  .object({
    cancellationReason: z
      .string()
      .meta({
        description: 'The reason for cancelling the payment session.',
        examples: ['Customer requested cancellation.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to cancel a payment session.' })
  .meta({ ref: 'CancelPaymentSessionRequest' })

export type CancelPaymentSessionRequest = z.infer<typeof CancelPaymentSessionRequestSchema>

export const EIP712DomainSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the DApp or protocol.', examples: ['Permit2'] })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the DApp or protocol.', examples: ['1'] })
      .exactOptional(),
    chainId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The chain ID of the EVM network.', examples: [1] })
      .exactOptional(),
    verifyingContract: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: 'The 0x-prefixed EVM address of the verifying smart contract.',
        examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
      })
      .exactOptional(),
    salt: z
      .string()
      .regex(/^0x[a-fA-F0-9]{64}$/)
      .meta({
        description: 'The optional 32-byte 0x-prefixed hex salt for domain separation.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The domain of the EIP-712 typed data.',
    examples: [
      {
        name: 'Permit2',
        chainId: 1,
        verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
      },
    ],
  })
  .meta({ ref: 'EIP712Domain' })

export type EIP712Domain = z.infer<typeof EIP712DomainSchema>

export const EIP712TypesSchema = z
  .object({})
  .meta({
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
  })
  .meta({ ref: 'EIP712Types' })

export type EIP712Types = z.infer<typeof EIP712TypesSchema>

export const EIP712MessageSchema = z
  .object({
    domain: EIP712DomainSchema,
    types: EIP712TypesSchema,
    primaryType: z
      .string()
      .meta({
        description:
          'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
        examples: ['PermitTransferFrom'],
      }),
    message: z
      .object({})
      .meta({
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
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'EIP712Message' })

export type EIP712Message = z.infer<typeof EIP712MessageSchema>

export const EIP3009PayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    type: z.literal('eip3009').meta({ description: 'The payload type.', examples: ['eip3009'] }),
    data: EIP712MessageSchema.meta({
      description:
        'EIP-712 typed data for a TransferWithAuthorization. Pass to `eth_signTypedData_v4`.',
      examples: [
        {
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
      ],
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'EIP3009Payload' })

export type EIP3009Payload = z.infer<typeof EIP3009PayloadSchema>

export const Permit2PayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_cg4059d2-b068-6ih9-dha1-eee44f157336'],
      }),
    type: z.literal('permit2').meta({ description: 'The payload type.', examples: ['permit2'] }),
    data: EIP712MessageSchema.meta({
      description:
        'EIP-712 typed data for a Permit2 PermitTransferFrom. Pass to `eth_signTypedData_v4`.',
      examples: [
        {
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
      ],
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'Permit2Payload' })

export type Permit2Payload = z.infer<typeof Permit2PayloadSchema>

export const Erc20ApprovalPayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_bf3948c1-a957-5gh8-cgf0-ddd33e046225'],
      }),
    type: z
      .literal('erc20_approval')
      .meta({ description: 'The payload type.', examples: ['erc20_approval'] }),
    data: z
      .object({
        chainId: z
          .int()
          .meta({ description: 'The EVM chain ID for the transaction.', examples: [1] }),
        to: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the ERC-20 token contract to approve.',
            examples: ['0xdAC17F958D2ee523a2206206994597C13D831ec7'],
          }),
        data: z
          .string()
          .meta({
            description: 'The ABI-encoded `approve()` calldata.',
            examples: [
              '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3000000000000000000000000ffffffffffffffffffffffffffffffffffffffff',
            ],
          }),
        value: z
          .string()
          .meta({
            description: 'The native token value to send (always `"0"` for approvals).',
            examples: ['0'],
          }),
        gas: z
          .string()
          .meta({
            description: 'The estimated gas limit for the transaction.',
            examples: ['63804'],
          })
          .exactOptional(),
        maxFeePerGas: z
          .string()
          .meta({
            description: 'The maximum fee per gas unit (EIP-1559).',
            examples: ['1751588354'],
          })
          .exactOptional(),
        maxPriorityFeePerGas: z
          .string()
          .meta({
            description: 'The maximum priority fee per gas unit (EIP-1559).',
            examples: ['1000000000'],
          })
          .exactOptional(),
      })
      .meta({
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
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Erc20ApprovalPayload' })

export type Erc20ApprovalPayload = z.infer<typeof Erc20ApprovalPayloadSchema>

export const SpendPermissionPayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_dh5170e3-c179-7jk0-eib2-fff55g268447'],
      }),
    type: z
      .literal('spend_permission')
      .meta({ description: 'The payload type.', examples: ['spend_permission'] }),
    data: EIP712MessageSchema.meta({
      description:
        'EIP-712 typed data for a SpendPermission approval. Pass to `eth_signTypedData_v4`.',
      examples: [
        {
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
      ],
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'SpendPermissionPayload' })

export type SpendPermissionPayload = z.infer<typeof SpendPermissionPayloadSchema>

export const OnchainSignaturePayloadSchema = z
  .xor([
    EIP3009PayloadSchema,
    Permit2PayloadSchema,
    Erc20ApprovalPayloadSchema,
    SpendPermissionPayloadSchema,
  ])
  .meta({
    description:
      'A single onchain payload the payer must process to complete an onchain payment option. Inspect `type` to determine how to handle the `data` field:\n- `eip3009` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `permit2` — pass `data` to `eth_signTypedData_v4`, return the signature.\n- `erc20_approval` — send `data` via `eth_sendTransaction`, return the transaction hash.\n- `spend_permission` — pass `data` to `eth_signTypedData_v4`, return the signature.',
  })
  .meta({ ref: 'OnchainSignaturePayload' })

export type OnchainSignaturePayload = z.infer<typeof OnchainSignaturePayloadSchema>

export const WalletAuthorizationOptionSchema = z
  .object({
    optionId: z
      .string()
      .meta({
        description: 'The unique identifier of the authorization option.',
        examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    source: PaymentSourceWalletSchema.meta({
      description: 'The source address this authorization option applies to.',
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }),
    amount: z
      .string()
      .meta({
        description:
          'A decimal representation of the amount the payer would pay if they choose this option, denominated in `asset`. May differ from the session amount when paying in a different asset.',
        examples: ['1.00'],
      }),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset the payer would pay in for this option.',
      examples: ['usdc'],
    }),
    network: PaymentSourceNetworkSchema.meta({
      description: 'The blockchain network the transaction will occur on for this option.',
      examples: ['base'],
    }),
    payloads: z.array(OnchainSignaturePayloadSchema).meta({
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
  })
  .meta({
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
  })
  .meta({ ref: 'WalletAuthorizationOption' })

export type WalletAuthorizationOption = z.infer<typeof WalletAuthorizationOptionSchema>

export const WalletAuthorizationFundsRequirementSchema = z
  .object({
    asset: AssetSchema.meta({
      description: 'The symbol of the asset the payer would fund on this network.',
      examples: ['usdc'],
    }),
    network: PaymentSourceNetworkSchema.meta({
      description: 'The blockchain network this funding requirement applies to.',
      examples: ['base'],
    }),
    currentBalance: z
      .string()
      .meta({
        description:
          "A decimal representation of the address's current balance of `asset` on this `network`.",
        examples: ['0.40'],
      }),
    requiredBalance: z
      .string()
      .meta({
        description:
          'A decimal representation of the balance of `asset` the payer must hold on this `network` to become eligible to authorize the payment.',
        examples: ['1.00'],
      }),
  })
  .meta({
    description:
      'Describes, for one enabled (network, asset) combination, what the payer would need to fund a source address with so that it becomes eligible to authorize the payment. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings, formatted the same way as `WalletAuthorizationOption.amount`.',
    examples: [{ asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' }],
  })
  .meta({ ref: 'WalletAuthorizationFundsRequirement' })

export type WalletAuthorizationFundsRequirement = z.infer<
  typeof WalletAuthorizationFundsRequirementSchema
>

export const IneligibleWalletAuthorizationAddressSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The requested payer wallet address that has no eligible authorization option.',
      examples: ['0xDeF9876543210FeDcBa9876543210FedcBa987654'],
    }),
    code: z
      .enum(['insufficient_funds', 'superseded_by_preferred_option', 'option_unavailable'])
      .meta({
        description:
          'A machine-readable code indicating why this address has no eligible authorization option. The enum is closed — any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
        examples: ['insufficient_funds'],
      }),
    message: z
      .string()
      .meta({
        description:
          'A human-readable, English-language description of why this address has no eligible authorization option. Suitable for surfacing in product UIs — does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
        examples: ['The payer does not have sufficient funds.'],
      }),
    fundsRequired: z
      .array(WalletAuthorizationFundsRequirementSchema)
      .meta({
        description:
          "The funding options for this address, one entry per (network, asset) combination the payer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array. Absent for every other `code`. For `option_unavailable` the address already holds enough funds. For `superseded_by_preferred_option` another option was preferred.",
        examples: [
          [
            { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
            { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'IneligibleWalletAuthorizationAddress' })

export type IneligibleWalletAuthorizationAddress = z.infer<
  typeof IneligibleWalletAuthorizationAddressSchema
>

export const WalletAuthorizationOptionsResponseSchema = z
  .object({
    options: z.array(WalletAuthorizationOptionSchema).meta({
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
    ineligibleAddresses: z
      .array(IneligibleWalletAuthorizationAddressSchema)
      .meta({
        description:
          'Requested payer addresses that have no eligible authorization option, each with a `code` explaining why. Empty when every requested address can authorize the payment.',
        examples: [[]],
      }),
  })
  .meta({
    description:
      'The available wallet authorization options for a payment session. Each option describes one way the payer can authorize the payment from their wallet. Present the options to the payer and let them choose one. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why.',
  })
  .meta({ ref: 'WalletAuthorizationOptionsResponse' })

export type WalletAuthorizationOptionsResponse = z.infer<
  typeof WalletAuthorizationOptionsResponseSchema
>

export const OnchainSignedPayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the signed payload.',
        examples: ['payload_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          "The output from processing the payload. For `eip3009`, `permit2`, and `spend_permission` types, this is the cryptographic signature returned by `eth_signTypedData_v4`. For `erc20_approval` types, this is the transaction hash returned by `eth_sendTransaction`. For `solana_subscription`, this is the payer's 64-byte ed25519 signature extracted from the signed Solana transaction and base58-encoded, not the signed transaction bytes or `0x`-prefixed hex.",
        examples: [
          '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A processed onchain payload containing the payload ID and the payer's signature or transaction hash. The `signature` value depends on the original payload `type`:\n- `eip3009` / `permit2` / `spend_permission` — a hex-encoded signature from `eth_signTypedData_v4`.\n- `erc20_approval` — a hex-encoded transaction hash from `eth_sendTransaction`.\n- `solana_subscription` — the 64-byte ed25519 signature for the payer that\n  signed, extracted from the signed Solana transaction and base58-encoded.\n  Not the signed transaction bytes, and not `0x`-prefixed hex.",
    examples: [
      {
        payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        signature:
          '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
      },
    ],
  })
  .meta({ ref: 'OnchainSignedPayload' })

export type OnchainSignedPayload = z.infer<typeof OnchainSignedPayloadSchema>

export const WalletAuthorizationRequestSchema = z
  .object({
    optionId: z
      .string()
      .meta({
        description:
          'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
        examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    signedPayloads: z
      .array(OnchainSignedPayloadSchema)
      .meta({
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
    metadata: MetadataSchema.exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
      examples: [{ referenceCode: 'REF-ABC123' }],
    }).exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "An optional merchant-provided internal identifier for this wallet authorization, from the merchant's own system—not visible to the payer.",
      examples: ['merchant-authorization-abc123'],
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WalletAuthorizationRequest' })

export type WalletAuthorizationRequest = z.infer<typeof WalletAuthorizationRequestSchema>

export const CoinbaseAuthorizationRequestSchema = z
  .object({
    metadata: MetadataSchema.exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
      examples: [{ referenceCode: 'REF-ABC123' }],
    }).exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
      examples: ['merchant-authorization-abc123'],
    }).exactOptional(),
  })
  .meta({
    description:
      "A request to authorize a payment session using the payer's Coinbase account authenticated via OAuth.",
  })
  .meta({ ref: 'CoinbaseAuthorizationRequest' })

export type CoinbaseAuthorizationRequest = z.infer<typeof CoinbaseAuthorizationRequestSchema>

export const MandateIdSchema = z
  .string()
  .regex(/^mandate_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'MandateId' })

export type MandateId = z.infer<typeof MandateIdSchema>

export const MandateAuthorizationRequestSchema = z
  .object({
    mandateId: MandateIdSchema.meta({
      description:
        'The ID of the mandate to authorize against. Must be in `approval_succeeded` status.',
      examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }),
    metadata: MetadataSchema.exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
      examples: [{ referenceCode: 'REF-ABC123' }],
    }).exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "An optional merchant-provided internal identifier for this mandate authorization, from the merchant's own system—not visible to the payer.",
      examples: ['merchant-authorization-abc123'],
    }).exactOptional(),
  })
  .meta({
    description:
      "A request to authorize a payment session against a mandate in `approval_succeeded` status, using the mandate's existing approval. No fresh signature is required. The charge must fall within the mandate's `policy`.",
    examples: [{ mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad' }],
  })
  .meta({ ref: 'MandateAuthorizationRequest' })

export type MandateAuthorizationRequest = z.infer<typeof MandateAuthorizationRequestSchema>

export const CreateCaptureRequestSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description:
          "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
        examples: ['1.00'],
      })
      .exactOptional(),
    finalCapture: z
      .boolean()
      .meta({
        description:
          'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
        examples: [true],
      }),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "An optional merchant-provided internal identifier for this manual capture, from the merchant's own system—not visible to the payer.",
      examples: ['merchant-capture-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Optional customer-facing display data for this manual capture, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
      examples: [{ referenceCode: 'REF-ABC123' }],
    }).exactOptional(),
  })
  .meta({
    description: 'A request to create a capture for a payment session.',
    examples: [{ amount: '1.00', finalCapture: true }],
  })
  .meta({ ref: 'CreateCaptureRequest' })

export type CreateCaptureRequest = z.infer<typeof CreateCaptureRequestSchema>

export const CreateVoidRequestSchema = z
  .object({
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
      examples: ['merchant-void-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
      examples: [{ referenceCode: 'REF-ABC123' }],
    }).exactOptional(),
  })
  .meta({
    description:
      'A request to create a void for a payment session. A void releases all remaining capturable funds back to the payer, including after partial refunds as long as a capturableAmount remains.',
  })
  .meta({ ref: 'CreateVoidRequest' })

export type CreateVoidRequest = z.infer<typeof CreateVoidRequestSchema>

export const CreateRefundRequestSchema = z
  .object({
    source: RefundSourceSchema.meta({
      description:
        'The source from which to fund the refund. Can be a CDP account, an onchain address, or a Coinbase retail account.',
      examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
    }),
    amount: z
      .string()
      .meta({
        description:
          "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
        examples: ['0.50'],
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description: 'The reason for the refund.',
        examples: ['Customer returned the item.'],
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    externalReferenceId: ExternalReferenceIdSchema.meta({
      description:
        "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer.",
      examples: ['merchant-refund-abc123'],
    }).exactOptional(),
    customerDisplay: OperationCustomerDisplaySchema.meta({
      description:
        "Optional customer-facing display data for this refund, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
      examples: [{ referenceCode: 'REF-ABC123' }],
    }).exactOptional(),
  })
  .meta({
    description: 'A request to create a refund for a payment session.',
    examples: [
      {
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        amount: '0.50',
        reason: 'Customer returned the item.',
      },
    ],
  })
  .meta({ ref: 'CreateRefundRequest' })

export type CreateRefundRequest = z.infer<typeof CreateRefundRequestSchema>

export const MandateStatusSchema = z
  .enum([
    'created',
    'approval_pending',
    'approval_succeeded',
    'approval_failed',
    'revocation_pending',
    'revocation_succeeded',
    'revocation_failed',
    'canceled',
  ])
  .meta({
    description:
      'The most recent action on the mandate. `status` is an informational indicator of the latest transition; it is not the source of truth for what has durably happened. Read the timestamps for that: `approvedAt`, `canceledAt`, and `revokedAt` each record a durable milestone independently of `status`.\n\n- `created`: the mandate exists but no approval has been attempted. No\n  source attached. Not usable.\n\n\n- `approval_pending`: an approval is in flight. Not usable. Emits\n  `acceptance.mandate.approval_initiated`.\n\n\n- `approval_succeeded`: the mandate has a source and is usable.\n\n- `approval_failed`: the last approval attempt failed. Not usable. Submit\n  a new approval to retry.\n\n\n- `revocation_pending`: a wallet revocation is being confirmed on the\n  network. Emits `acceptance.mandate.revocation_initiated`. Resolves to\n  `revocation_succeeded` on success or `revocation_failed` on failure.\n\n\n- `revocation_succeeded`: a wallet revocation removed the spending allowance\n  on-chain (`revokedAt` is set). Terminal.\n\n\n- `revocation_failed`: the last wallet revocation attempt did not complete.\n  The spending allowance was not removed, so the mandate remains usable if it\n  was usable before. Submit a new revocation to retry.\n\n\n- `canceled`: the merchant ended the mandate off-chain (`canceledAt` is set).\n  The on-chain spending allowance may still be live; a later wallet\n  revocation can still move `status` through the `revocation_*` values and\n  set `revokedAt`.\n\n\n**Usable when** `approvedAt` is set, `canceledAt` is null, `revokedAt` is null, and `expiresAt` is null or in the future. Usability is derived from these timestamps, not from `status`: a failed revocation, for example, leaves `status` at `revocation_failed` but the mandate stays usable because the allowance was never removed. Authorization checks the durable conditions in order, and the first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`). Approve a mandate and get wallet approval options use that same order for the in-flight, revoked, canceled, and expired checks. Any other status except `created` or `approval_failed` returns `422` (`mandate_invalid_status`). Those rejections do not change the timestamps. Debit limits are enforced at authorization time.',
    examples: ['approval_succeeded'],
  })
  .meta({ ref: 'MandateStatus' })

export type MandateStatus = z.infer<typeof MandateStatusSchema>

export const MandateSourceWalletSchema = z
  .intersection(PaymentSourceWalletSchema, z.any())
  .meta({
    description:
      'A blockchain wallet the mandate draws funds from. Extends the shared payment source wallet, requiring `network` and `asset` alongside `address` (the `asset` is what debits against the mandate are drawn in).',
    examples: [
      { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
    ],
  })
  .meta({ ref: 'MandateSourceWallet' })

export type MandateSourceWallet = z.infer<typeof MandateSourceWalletSchema>

export const MandateSourceSchema = z
  .xor([MandateSourceWalletSchema])
  .meta({
    description:
      'The funding source the mandate draws against. A wallet is the only supported source type today.',
    examples: [
      { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
    ],
  })
  .meta({ ref: 'MandateSource' })

export type MandateSource = z.infer<typeof MandateSourceSchema>

export const MandatePolicyPeriodSchema = z
  .enum(['day', 'week', 'month', 'year'])
  .meta({
    description:
      'The rolling window that `maxPerPeriod.amount` applies over. It is a fixed duration measured back from now, not a calendar window. For example, `month` means the trailing 30 days, not the current calendar month.',
    examples: ['month'],
  })
  .meta({ ref: 'MandatePolicyPeriod' })

export type MandatePolicyPeriod = z.infer<typeof MandatePolicyPeriodSchema>

export const MandatePolicyPeriodCapSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description:
          'Max total authorizable in the rolling `period`. Capped at the Coinbase ceiling for `period`.',
        examples: ['500.00'],
      }),
    period: MandatePolicyPeriodSchema,
  })
  .meta({
    description:
      'One rolling cap over `period` (a trailing window, not a calendar period). Send both `amount` and `period`, or omit the object. The stored amount is capped at the Coinbase ceiling for that period. Enforced atomically at authorization so concurrent charges cannot exceed the cap.',
    examples: [{ amount: '500.00', period: 'month' }],
  })
  .meta({ ref: 'MandatePolicyPeriodCap' })

export type MandatePolicyPeriodCap = z.infer<typeof MandatePolicyPeriodCapSchema>

export const MandatePolicySchema = z
  .object({
    maxPerAuthorization: z
      .string()
      .meta({
        description:
          'Max amount for one authorization. Omit to use the Coinbase default. Capped at the Coinbase ceiling.',
        examples: ['50.00'],
      })
      .exactOptional(),
    maxPerPeriod: MandatePolicyPeriodCapSchema.meta({
      description:
        "One rolling cap. Omit to use a Coinbase-configured monthly max. If set, both `amount` and `period` are required. Amount is capped at that period's ceiling.",
      examples: [{ amount: '500.00', period: 'month' }],
    }).exactOptional(),
    minSetupBalance: z
      .string()
      .meta({
        description:
          "Optional minimum available balance the payer must have to set up the mandate, denominated in the mandate's `asset`. When set, the mandate can only be approved if the payer's available balance is at least this amount; an approval attempted while the balance is below it is rejected with a `422` (`mandate_policy_violation`). This does not dictate the amount debited: the payment session amount remains the source of truth for what is debited. Omit to use the Coinbase-configured default.",
        examples: ['10.00'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Debit caps in the mandate's `asset`. Omit `policy` or send `{}` to default to a Coinbase-configured monthly max. Supplied amounts are capped at Coinbase ceilings. If you set `maxPerPeriod`, include both `amount` and `period`.",
    examples: [
      { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
    ],
  })
  .meta({ ref: 'MandatePolicy' })

export type MandatePolicy = z.infer<typeof MandatePolicySchema>

export const MandateCustomerDisplaySchema = z
  .object({
    merchantName: z
      .string()
      .max(128)
      .meta({
        description:
          "The merchant name to display on the hosted mandate pages. When provided, this overrides the default name derived from the entity's profile. Useful when a merchant operates multiple storefronts or brands under a single entity.",
        examples: ['Acme Store'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Merchant-provided display data shown to the customer on the hosted mandate pages. All fields are informational only. They are stored and returned as-is and do not affect mandate approval, authorization, or policy enforcement.',
    examples: [{ merchantName: 'Acme Store' }],
  })
  .meta({ ref: 'MandateCustomerDisplay' })

export type MandateCustomerDisplay = z.infer<typeof MandateCustomerDisplaySchema>

export const MandateSchema = z
  .object({
    mandateId: MandateIdSchema.meta({
      description: 'The unique identifier of the mandate.',
      examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }),
    asset: AssetSchema.meta({
      description:
        "The unit of account the mandate's `policy` caps are denominated in (e.g., `500` means 500 of this asset). Fixed at creation. This is only the denomination for the limits; the funding `source` may hold a different asset (for example, limits in `usdc` against a `usdt` source). Each authorization's amount is converted into this asset at authorization time to evaluate the caps, so the caps are always enforced in a single denomination.",
      examples: ['usdc'],
    }),
    source: MandateSourceSchema.meta({
      description:
        'The funding source the mandate draws against. Set when an approval succeeds. Not present before the mandate is `approval_succeeded`.',
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }).exactOptional(),
    policy: MandatePolicySchema.meta({
      description:
        'Debit caps. Always present. If you omitted `policy` at create, this is a Coinbase-configured monthly max.',
      examples: [
        { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
      ],
    }),
    status: MandateStatusSchema.meta({
      description: 'The current status of the mandate.',
      examples: ['approval_succeeded'],
    }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp after which the mandate can no longer be authorized against. Authorization attempts after this time return `422`; `status` does not change. Omit for no expiry.',
        examples: ['2027-06-15T12:00:00.000Z'],
      })
      .exactOptional(),
    url: UrlSchema.meta({
      description:
        'Hosted page where the customer approves this mandate. Present only before the mandate reaches `approval_succeeded`; complemented by `revocationUrl` afterward.',
      examples: [
        'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      ],
      readOnly: true,
    }).exactOptional(),
    revocationUrl: UrlSchema.meta({
      description:
        'Hosted page where the customer can remove their spending allowance for this mandate. Present once the mandate has a `source` (from `approval_succeeded` onward); absent before approval, when there is nothing to revoke.',
      examples: [
        'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
      ],
      readOnly: true,
    }).exactOptional(),
    approvalRedirect: PaymentRedirectSchema.meta({
      description:
        'Optional merchant URLs used by the hosted mandate approval flow. The approval page redirects to `successUrl` when approval succeeds, or `failureUrl` when it fails. When omitted, the approval page keeps the customer on the Coinbase-hosted experience.',
      examples: [
        {
          failureUrl: 'https://merchant.example.com/mandate/approval/failed',
          successUrl: 'https://merchant.example.com/mandate/approval/success',
        },
      ],
    }).exactOptional(),
    revocationRedirect: PaymentRedirectSchema.meta({
      description:
        'Optional merchant URLs used by the hosted mandate revocation flow. The revocation page redirects to `successUrl` when revocation succeeds, or `failureUrl` when it fails. When omitted, the revocation page keeps the customer on the Coinbase-hosted experience.',
      examples: [
        {
          failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
          successUrl: 'https://merchant.example.com/mandate/revocation/success',
        },
      ],
    }).exactOptional(),
    customerDisplay: MandateCustomerDisplaySchema.exactOptional(),
    approvedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp at which an approval succeeded and the mandate became usable. Present only once the mandate has been approved; set once, on the successful approval, and unchanged by later transitions. Its presence is the durable signal that the mandate was approved, independent of `status`.',
        examples: ['2026-08-21T13:55:00.000Z'],
      })
      .exactOptional(),
    canceledAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp at which the merchant canceled the mandate off-chain. Present only once the mandate has been canceled. Canceling does not touch the on-chain spending allowance; check `revokedAt` for that.',
        examples: ['2026-08-21T14:02:00.000Z'],
      })
      .exactOptional(),
    revokedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp at which the spending allowance was removed on-chain by a wallet revocation. Present only once that has happened. Its presence is the single signal that the allowance is gone, independent of `status` (for example, it can be set on a `canceled` mandate whose allowance was later cleaned up).',
        examples: ['2026-08-21T14:12:00.000Z'],
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the mandate was created.',
        examples: ['2025-06-15T12:00:00.000Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the mandate was last updated.',
        examples: ['2025-06-15T12:00:00.000Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Mandate' })

export type Mandate = z.infer<typeof MandateSchema>

export const CreateMandateRequestSchema = z
  .object({
    asset: AssetSchema.meta({
      description:
        "The unit of account the mandate's `policy` caps are denominated in (e.g., `500` means 500 of this asset). Fixed at creation. This is only the denomination for the limits; the funding `source` may hold a different asset (for example, limits in `usdc` against a `usdt` source). Each authorization's amount is converted into this asset at authorization time to evaluate the caps, so the caps are always enforced in a single denomination.",
      examples: ['usdc'],
    }),
    policy: MandatePolicySchema.meta({
      description:
        'Optional. Omit or send `{}` to default to a Coinbase-configured monthly max. If you set `maxPerPeriod`, include both `amount` and `period`.',
      examples: [
        { maxPerAuthorization: '50.00', maxPerPeriod: { amount: '500.00', period: 'month' } },
      ],
    }).exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp after which this mandate can no longer be authorized against. Omit for a mandate with no expiry.',
        examples: ['2027-06-15T12:00:00.000Z'],
      })
      .exactOptional(),
    approvalRedirect: PaymentRedirectSchema.meta({
      description:
        'Optional merchant URLs used by the hosted mandate approval flow. The approval page redirects to `successUrl` when approval succeeds, or `failureUrl` when it fails. Omit to keep the customer on the Coinbase-hosted experience.',
      examples: [
        {
          failureUrl: 'https://merchant.example.com/mandate/approval/failed',
          successUrl: 'https://merchant.example.com/mandate/approval/success',
        },
      ],
    }).exactOptional(),
    revocationRedirect: PaymentRedirectSchema.meta({
      description:
        'Optional merchant URLs used by the hosted mandate revocation flow. The revocation page redirects to `successUrl` when revocation succeeds, or `failureUrl` when it fails. Omit to keep the customer on the Coinbase-hosted experience.',
      examples: [
        {
          failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
          successUrl: 'https://merchant.example.com/mandate/revocation/success',
        },
      ],
    }).exactOptional(),
    customerDisplay: MandateCustomerDisplaySchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateMandateRequest' })

export type CreateMandateRequest = z.infer<typeof CreateMandateRequestSchema>

export const CancelMandateRequestSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description: 'An optional human-readable reason for canceling the mandate.',
        examples: ['Customer canceled their subscription.'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A request to cancel a mandate. The merchant is inferred from the API key.',
    examples: [{ reason: 'Customer canceled their subscription.' }],
  })
  .meta({ ref: 'CancelMandateRequest' })

export type CancelMandateRequest = z.infer<typeof CancelMandateRequestSchema>

export const RevocationIdSchema = z
  .string()
  .regex(/^revocation_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of a revocation, a UUID prefixed by `revocation_`.',
    examples: ['revocation_9d2e7c14-3b8a-4f21-9c66-2a1e5d7b8f03'],
  })
  .meta({ ref: 'RevocationId' })

export type RevocationId = z.infer<typeof RevocationIdSchema>

export const RevocationStatusSchema = z
  .enum(['pending', 'succeeded', 'failed'])
  .meta({
    description:
      'The status of a wallet revocation attempt:\n\n- `pending`: awaiting network confirmation.\n\n- `succeeded`: the spending allowance has been removed on-chain.\n\n- `failed`: the revocation did not complete (see `error`).',
    examples: ['succeeded'],
  })
  .meta({ ref: 'RevocationStatus' })

export type RevocationStatus = z.infer<typeof RevocationStatusSchema>

export const RevocationSchema = z
  .object({
    revocationId: RevocationIdSchema.meta({
      description: 'The unique identifier of the revocation.',
      examples: ['revocation_9d2e7c14-3b8a-4f21-9c66-2a1e5d7b8f03'],
    }),
    mandateId: MandateIdSchema.meta({
      description: 'The unique identifier of the mandate this revocation applies to.',
      examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }),
    status: RevocationStatusSchema.meta({
      description: 'The current status of the revocation attempt.',
      examples: ['succeeded'],
    }),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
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
      })
      .exactOptional(),
    error: PaymentErrorSchema.meta({
      description: 'Details of why the revocation failed. Only present when `status` is `failed`.',
      examples: [
        {
          code: 'transaction_reverted',
          message: 'The revocation transaction reverted on-chain.',
          occurredAt: '2026-08-21T14:12:00.000Z',
        },
      ],
    }).exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the revocation was created.',
        examples: ['2026-08-21T14:10:00.000Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the revocation was last updated.',
        examples: ['2026-08-21T14:12:00.000Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Revocation' })

export type Revocation = z.infer<typeof RevocationSchema>

export const WalletRevocationRequestSchema = z
  .object({
    optionId: z
      .string()
      .meta({
        description:
          'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
        examples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'],
      }),
    signedPayloads: z
      .array(OnchainSignedPayloadSchema)
      .meta({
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
    reason: z
      .string()
      .meta({
        description: 'An optional human-readable reason for revoking the spending allowance.',
        examples: ['Customer requested that the allowance be removed.'],
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WalletRevocationRequest' })

export type WalletRevocationRequest = z.infer<typeof WalletRevocationRequestSchema>

export const EIP2612PayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    type: z.literal('eip2612').meta({ description: 'The payload type.', examples: ['eip2612'] }),
    data: EIP712MessageSchema.meta({
      description: 'EIP-712 typed data for an EIP-2612 Permit. Pass to `eth_signTypedData_v4`.',
      examples: [
        {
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
      ],
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'EIP2612Payload' })

export type EIP2612Payload = z.infer<typeof EIP2612PayloadSchema>

export const Permit2AllowancePayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_cg4059d2-b068-6ih9-dha1-eee44f157336'],
      }),
    type: z.literal('permit2').meta({ description: 'The payload type.', examples: ['permit2'] }),
    data: EIP712MessageSchema.meta({
      description:
        'EIP-712 typed data for a Permit2 `PermitSingle`. Pass to `eth_signTypedData_v4`.',
      examples: [
        {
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
      ],
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'Permit2AllowancePayload' })

export type Permit2AllowancePayload = z.infer<typeof Permit2AllowancePayloadSchema>

export const SolanaSubscriptionPayloadDataSchema = z
  .object({
    transaction: z
      .string()
      .meta({
        description:
          'The unsigned Solana transaction, serialized to bytes and encoded as base64. Pass the decoded bytes to the Solana Wallet Standard `signTransaction` method. Do not POST this field (or the signed transaction bytes) as `OnchainSignedPayload.signature`.',
        examples: [
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
        ],
      }),
  })
  .meta({
    description:
      'The unsigned Solana transaction the payer signs to approve or revoke a mandate on a Solana wallet source. Decode `transaction` and pass it to the Solana Wallet Standard `signTransaction` method. Submit only the extracted per-signer signature, not the signed transaction.',
    examples: [
      {
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  })
  .meta({ ref: 'SolanaSubscriptionPayloadData' })

export type SolanaSubscriptionPayloadData = z.infer<typeof SolanaSubscriptionPayloadDataSchema>

export const SolanaSubscriptionPayloadSchema = z
  .object({
    payloadId: z
      .string()
      .meta({
        description: 'The unique identifier of the payload.',
        examples: ['payload_7c18e4a2-9d53-4b61-8f20-1a6e9c0d4b87'],
      }),
    type: z
      .literal('solana_subscription')
      .meta({ description: 'The payload type.', examples: ['solana_subscription'] }),
    data: SolanaSubscriptionPayloadDataSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'SolanaSubscriptionPayload' })

export type SolanaSubscriptionPayload = z.infer<typeof SolanaSubscriptionPayloadSchema>

export const RevocationPayloadSchema = z
  .xor([
    z.intersection(EIP2612PayloadSchema, z.object({ type: z.literal('eip2612') })),
    z.intersection(Permit2AllowancePayloadSchema, z.object({ type: z.literal('permit2') })),
    z.intersection(Erc20ApprovalPayloadSchema, z.object({ type: z.literal('erc20_approval') })),
    z.intersection(
      SolanaSubscriptionPayloadSchema,
      z.object({ type: z.literal('solana_subscription') }),
    ),
  ])
  .meta({
    description:
      "A single payload the customer signs to remove the mandate's spending allowance on-chain. Each payload sets the allowance to zero using the same credential type that granted it. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: an EIP-2612 `Permit` with `value` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `permit2`: a Permit2 `PermitSingle` with `amount` of `0`; pass `data` to\n  `eth_signTypedData_v4`, return the signature.\n\n\n- `erc20_approval`: an ERC-20 `approve` of `0`; send `data` via\n  `eth_sendTransaction`, return the transaction hash.\n\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). The transaction is `revokeDelegation`.\n  From the signed transaction, extract the 64-byte ed25519 signature for\n  the payer that signed, base58-encode it, and return that string as\n  `OnchainSignedPayload.signature`.",
  })
  .meta({ ref: 'RevocationPayload' })

export type RevocationPayload = z.infer<typeof RevocationPayloadSchema>

export const WalletMandateRevocationOptionSchema = z
  .object({
    optionId: z
      .string()
      .meta({
        description: 'The unique identifier of the wallet mandate revocation option.',
        examples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'],
      }),
    source: MandateSourceWalletSchema.meta({
      description: 'The funding source whose spending allowance this option removes.',
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }),
    payloads: z.array(RevocationPayloadSchema).meta({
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
  })
  .meta({
    description:
      "One way the customer can remove the mandate's spending allowance on-chain: a source and the payloads to sign for it.",
  })
  .meta({ ref: 'WalletMandateRevocationOption' })

export type WalletMandateRevocationOption = z.infer<typeof WalletMandateRevocationOptionSchema>

export const WalletMandateRevocationOptionsResponseSchema = z
  .object({
    options: z.array(WalletMandateRevocationOptionSchema).meta({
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
  })
  .meta({
    description: "The ways the customer can remove this mandate's spending allowance on-chain.",
  })
  .meta({ ref: 'WalletMandateRevocationOptionsResponse' })

export type WalletMandateRevocationOptionsResponse = z.infer<
  typeof WalletMandateRevocationOptionsResponseSchema
>

export const ApprovalIdSchema = z
  .string()
  .regex(/^approval_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of an approval, a UUID prefixed by `approval_`.',
    examples: ['approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321'],
  })
  .meta({ ref: 'ApprovalId' })

export type ApprovalId = z.infer<typeof ApprovalIdSchema>

export const ApprovalStatusSchema = z
  .enum(['pending', 'succeeded', 'failed'])
  .meta({
    description:
      "The status of an approval attempt:\n\n- `pending`: the submitted source is being bound and verified.\n\n- `succeeded`: the mandate's `source` is attached and its status becomes\n  `approval_succeeded`.\n\n\n- `failed`: the attempt could not be completed (see `error`). The mandate's\n  status becomes `approval_failed`; submit a new approval to retry (which\n  moves it back to `approval_pending`).",
    examples: ['succeeded'],
  })
  .meta({ ref: 'ApprovalStatus' })

export type ApprovalStatus = z.infer<typeof ApprovalStatusSchema>

export const ApprovalSchema = z
  .object({
    approvalId: ApprovalIdSchema.meta({
      description: 'The unique identifier of the approval.',
      examples: ['approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321'],
    }),
    status: ApprovalStatusSchema.meta({
      description: 'The current status of the approval attempt.',
      examples: ['succeeded'],
    }),
    source: MandateSourceSchema.meta({
      description:
        "The funding source this approval binds to the mandate. Present once the source has been determined from the customer's submission.",
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }).exactOptional(),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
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
      })
      .exactOptional(),
    error: PaymentErrorSchema.meta({
      description: 'Details of why the approval failed. Only present when `status` is `failed`.',
      examples: [
        {
          code: 'invalid_signature',
          message: 'The submitted signature was invalid.',
          occurredAt: '2025-06-15T12:04:00.000Z',
        },
      ],
    }).exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the approval was created.',
        examples: ['2025-06-15T12:04:00.000Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the approval was last updated.',
        examples: ['2025-06-15T12:05:00.000Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Approval' })

export type Approval = z.infer<typeof ApprovalSchema>

export const WalletApprovalRequestSchema = z
  .object({
    optionId: z
      .string()
      .meta({
        description:
          'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
        examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    signedPayloads: z
      .array(OnchainSignedPayloadSchema)
      .meta({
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
    metadata: MetadataSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WalletApprovalRequest' })

export type WalletApprovalRequest = z.infer<typeof WalletApprovalRequestSchema>

export const ApprovalPayloadSchema = z
  .xor([
    z.intersection(EIP2612PayloadSchema, z.object({ type: z.literal('eip2612') })),
    z.intersection(Permit2AllowancePayloadSchema, z.object({ type: z.literal('permit2') })),
    z.intersection(Erc20ApprovalPayloadSchema, z.object({ type: z.literal('erc20_approval') })),
    z.intersection(
      SolanaSubscriptionPayloadSchema,
      z.object({ type: z.literal('solana_subscription') }),
    ),
  ])
  .meta({
    description:
      'A single payload the customer signs to approve a mandate on a wallet source. Mandates support allowance-style credentials only, since a mandate must be reusable for later debits when the customer is not present. Inspect `type` to determine how to handle `data`:\n\n- `eip2612`: pass `data` to `eth_signTypedData_v4`, return the signature.\n\n- `permit2`: a Permit2 `PermitSingle` (AllowanceTransfer) granting a\n  reusable allowance; pass `data` to `eth_signTypedData_v4`, return the\n  signature. Preceded by a one-time `erc20_approval` of the Permit2 contract\n  when the wallet has not yet approved Permit2 for this asset.\n\n\n- `erc20_approval`: send `data` via `eth_sendTransaction`, return the transaction hash.\n- `solana_subscription`: decode `data.transaction` from base64 and pass the\n  bytes to the Solana Wallet Standard `signTransaction` method (never\n  `signAndSendTransaction`). From the signed transaction, extract the\n  64-byte ed25519 signature for the payer that signed, base58-encode it,\n  and return that string as `OnchainSignedPayload.signature`. Do not\n  submit the signed transaction bytes.',
  })
  .meta({ ref: 'ApprovalPayload' })

export type ApprovalPayload = z.infer<typeof ApprovalPayloadSchema>

export const WalletMandateApprovalOptionSchema = z
  .object({
    optionId: z
      .string()
      .meta({
        description: 'The unique identifier of the wallet mandate approval option.',
        examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    source: MandateSourceWalletSchema.meta({
      description: 'The source this option would attach to the mandate.',
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }),
    payloads: z.array(ApprovalPayloadSchema).meta({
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
  })
  .meta({
    description:
      'An option for approving a mandate on a wallet source. Specifies the source (address, network, asset) and the payloads the customer must sign to approve the mandate on that source.',
  })
  .meta({ ref: 'WalletMandateApprovalOption' })

export type WalletMandateApprovalOption = z.infer<typeof WalletMandateApprovalOptionSchema>

export const WalletMandateApprovalFundsRequirementSchema = z
  .object({
    asset: AssetSchema.meta({
      description: 'The symbol of the asset the customer would fund on this network.',
      examples: ['usdc'],
    }),
    network: PaymentSourceNetworkSchema.meta({
      description: 'The blockchain network this funding requirement applies to.',
      examples: ['base'],
    }),
    currentBalance: z
      .string()
      .meta({
        description:
          "A decimal representation of the address's current balance of `asset` on this `network`.",
        examples: ['0.40'],
      }),
    requiredBalance: z
      .string()
      .meta({
        description:
          'A decimal representation of the balance of `asset` the customer must hold on this `network` to become eligible to approve the mandate.',
        examples: ['1.00'],
      }),
  })
  .meta({
    description:
      'Describes, for one enabled (network, asset) combination, what the customer would need to fund a source address with so that it becomes eligible to approve the mandate. Appears in the `fundsRequired` list of an ineligible address whose `code` is `insufficient_funds`. All amounts are human-readable decimal strings.',
    examples: [{ asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' }],
  })
  .meta({ ref: 'WalletMandateApprovalFundsRequirement' })

export type WalletMandateApprovalFundsRequirement = z.infer<
  typeof WalletMandateApprovalFundsRequirementSchema
>

export const IneligibleWalletMandateApprovalAddressesSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description:
        'The requested customer wallet address that has no eligible mandate approval option.',
      examples: ['0xDeF9876543210FeDcBa9876543210FedcBa987654'],
    }),
    code: z
      .enum(['insufficient_funds', 'superseded_by_preferred_option'])
      .meta({
        description:
          'A machine-readable code indicating why this address has no eligible mandate approval option. The enum is closed; any value the server returns must be listed below. Adding a new code is a deliberate, coordinated API change; clients receiving an undocumented value should treat it as a server violating the spec.',
        examples: ['insufficient_funds'],
      }),
    message: z
      .string()
      .meta({
        description:
          'A human-readable, English-language description of why this address has no eligible mandate approval option. Suitable for surfacing in product UIs; does not contain personally identifiable information or internal infrastructure details. Clients that need localized strings should dispatch on `code` and provide their own translations.',
        examples: ['The customer does not have sufficient funds.'],
      }),
    fundsRequired: z
      .array(WalletMandateApprovalFundsRequirementSchema)
      .meta({
        description:
          "The funding options for this address, one entry per (network, asset) combination the customer could fund to become eligible. Only present when `code` is `insufficient_funds`, and honors the request's `network` and `asset` filters. May be an empty array.",
        examples: [
          [
            { asset: 'usdc', network: 'base', currentBalance: '0.40', requiredBalance: '1.00' },
            { asset: 'usdc', network: 'ethereum', currentBalance: '0.00', requiredBalance: '1.00' },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'IneligibleWalletMandateApprovalAddresses' })

export type IneligibleWalletMandateApprovalAddresses = z.infer<
  typeof IneligibleWalletMandateApprovalAddressesSchema
>

export const WalletMandateApprovalOptionsResponseSchema = z
  .object({
    options: z.array(WalletMandateApprovalOptionSchema).meta({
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
    ineligibleAddresses: z
      .array(IneligibleWalletMandateApprovalAddressesSchema)
      .meta({
        description:
          'Requested customer addresses that have no eligible mandate approval option, each with a `code` explaining why. Empty when every requested address can approve the mandate.',
        examples: [[]],
      }),
  })
  .meta({
    description:
      "The available options for approving this mandate on a wallet source, one per eligible asset the address can back. Present them to the customer, have them sign the chosen option's payloads, then call **Approve a mandate with a wallet**. Requested addresses with no eligible option appear in `ineligibleAddresses` with a `code` explaining why. This is a stateless read operation and does not modify the mandate.",
  })
  .meta({ ref: 'WalletMandateApprovalOptionsResponse' })

export type WalletMandateApprovalOptionsResponse = z.infer<
  typeof WalletMandateApprovalOptionsResponseSchema
>

export const TopUpLinkAmountSchema = z
  .intersection(PositiveDecimalSchema, z.string().regex(/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/))
  .meta({
    description:
      'A positive, nonzero decimal string with at most two fractional digits. The integer part must be `0` or start with a nonzero digit, and a decimal point must be followed by one or two digits. Leading plus signs, redundant leading zeros, scientific notation, whitespace, zero, and negative values are rejected.',
    examples: ['100.00'],
  })
  .meta({ ref: 'TopUpLinkAmount' })

export type TopUpLinkAmount = z.infer<typeof TopUpLinkAmountSchema>

export const TopUpLinkAssetSchema = z
  .intersection(AssetSchema, z.literal('usdc'))
  .meta({
    description:
      'The asset credited by the Top-Up Link. Narrows the shared `Asset` type to the single currently supported value. Currently, only `usdc` is supported.',
    examples: ['usdc'],
  })
  .meta({ ref: 'TopUpLinkAsset' })

export type TopUpLinkAsset = z.infer<typeof TopUpLinkAssetSchema>

export const HttpsUrlSchema = z
  .url()
  .regex(/^https:\/\/.*$/)
  .min(12)
  .max(2048)
  .meta({ description: 'A valid HTTPS URL.', examples: ['https://example.com'] })
  .meta({ ref: 'HttpsUrl' })

export type HttpsUrl = z.infer<typeof HttpsUrlSchema>

export const TopUpCustomerDisplayInputSchema = z
  .object({
    merchantName: z
      .string()
      .max(128)
      .meta({
        description:
          "The merchant name to display on the hosted Top-Up page. The limit counts Unicode code points in the supplied value, including surrounding whitespace. Surrounding whitespace is removed before storage. When omitted or empty after trimming, the entity's profile name is used.",
        examples: ['Example Merchant'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Display details supplied for the hosted Top-Up page. Only the merchant name is supported. Unrecognized fields are allowed and ignored.',
    examples: [{ merchantName: 'Example Merchant' }],
  })
  .meta({ ref: 'TopUpCustomerDisplayInput' })

export type TopUpCustomerDisplayInput = z.infer<typeof TopUpCustomerDisplayInputSchema>

export const CreateTopUpLinkRequestSchema = z
  .object({
    topUpAmount: TopUpLinkAmountSchema.meta({
      description:
        "The merchant-provided initial suggested net amount to add, denominated in `asset`. The suggestion remains fixed on the created link and is not recomputed from `orderTotalAmount` or the payer's current available balance. The payer can adjust the amount they add in the hosted flow. Fiat fees are outside this value. Positive and nonzero, with at most two fractional digits.",
      examples: ['100.00'],
    }),
    orderTotalAmount: TopUpLinkAmountSchema.meta({
      description:
        "The total balance, denominated in `asset`, that the merchant expects the payer to need to complete the order. When supplied, the hosted Top-Up page shows the order total and the payer's current available balance, and computes the remaining shortfall from those values. This live shortfall is presentation context: it is separate from `topUpAmount` and does not replace, change, or limit that fixed suggestion.",
      examples: ['130.45'],
    }).exactOptional(),
    asset: TopUpLinkAssetSchema.meta({
      description: 'The asset credited by the Top-Up Link. Currently, only `usdc` is supported.',
      examples: ['usdc'],
    }),
    redirectUrl: HttpsUrlSchema.meta({
      description:
        "Optional absolute HTTPS URL to which the payer is redirected after the top-up completes. The URL's origin must exactly match one of the entity's configured allowed origins: the HTTPS scheme, hostname (case-insensitive), and effective port (with the default HTTPS port normalized to `443`) are compared, while the path, query, and fragment are ignored. Wildcard or suffix/subdomain matching is not supported. Existing query parameters and the fragment are preserved. The URL must not contain a percent-decoded query key exactly equal to `toppedUpAmount`; every occurrence is rejected, including duplicates, while other casing is allowed. This value can contain sensitive merchant parameters; treat it as secret and do not log it.",
      examples: [
        'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
      ],
    }).exactOptional(),
    customerDisplay: TopUpCustomerDisplayInputSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateTopUpLinkRequest' })

export type CreateTopUpLinkRequest = z.infer<typeof CreateTopUpLinkRequestSchema>

export const TopUpLinkIdSchema = z
  .string()
  .regex(/^topUpLink_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the Top-Up Link, a UUID prefixed by `topUpLink_`.',
    examples: ['topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24'],
  })
  .meta({ ref: 'TopUpLinkId' })

export type TopUpLinkId = z.infer<typeof TopUpLinkIdSchema>

export const TopUpCustomerDisplaySchema = z
  .object({
    merchantName: z
      .string()
      .meta({
        description:
          "The stored merchant name displayed on the hosted Top-Up page. This is the supplied name with surrounding whitespace removed, or the entity's profile name when no nonempty override was supplied. The stored name does not change when the entity's profile changes. The supplied-name length limit does not constrain the profile-name fallback.",
        examples: ['Example Merchant'],
      }),
  })
  .meta({
    description:
      'Display details resolved at creation and stored on the immutable Top-Up Link. These details are returned in the create response and creation webhook.',
    examples: [{ merchantName: 'Example Merchant' }],
  })
  .meta({ ref: 'TopUpCustomerDisplay' })

export type TopUpCustomerDisplay = z.infer<typeof TopUpCustomerDisplaySchema>

export const TopUpLinkSchema = z
  .object({
    topUpLinkId: TopUpLinkIdSchema,
    topUpAmount: TopUpLinkAmountSchema.meta({
      description:
        "The merchant-provided initial suggested net amount to add for the link's single purchase, denominated in `asset`. The suggestion remains fixed on the link and is not recomputed from `orderTotalAmount` or the payer's current available balance. The payer can adjust the amount they add in the hosted flow. Fiat fees are outside this value.",
      examples: ['100.00'],
    }),
    asset: TopUpLinkAssetSchema.meta({
      description: 'The asset credited by the Top-Up Link. Currently, only `usdc` is supported.',
      examples: ['usdc'],
    }),
    orderTotalAmount: TopUpLinkAmountSchema.meta({
      description:
        "The total balance, denominated in `asset`, that the merchant expects the payer to need to complete the order, as supplied at creation. When present, the hosted Top-Up page shows the order total and the payer's current available balance, and computes the remaining shortfall from those values. This live shortfall is separate from `topUpAmount` and does not replace or change that fixed suggestion. It does not limit the amount the payer can add. Omitted when not supplied at creation.",
      examples: ['130.45'],
    }).exactOptional(),
    redirectUrl: HttpsUrlSchema.meta({
      description:
        'The absolute HTTPS URL to which the payer is redirected after the top-up completes, as supplied at creation. Omitted when not supplied at creation. This value can contain sensitive merchant parameters; treat it as secret and do not log it.',
      examples: [
        'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
      ],
    }).exactOptional(),
    customerDisplay: TopUpCustomerDisplaySchema,
    topUpUrl: HttpsUrlSchema.meta({
      description:
        'The hosted Top-Up page URL. Share this URL only with the intended payer. The URL identifies the Top-Up Link but does not authorize a purchase; the payer must authenticate and approve the purchase.',
      examples: ['https://pay.coinbase.com/top-up/topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24'],
    }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp after which the link can no longer be used, 24 hours after creation. A link that has already funded a purchase is spent before this time.',
        examples: ['2026-09-12T20:00:00Z'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the Top-Up Link was created.',
        examples: ['2026-09-11T20:00:00Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'TopUpLink' })

export type TopUpLink = z.infer<typeof TopUpLinkSchema>

export const DisbursementIdSchema = z
  .string()
  .regex(/^disbursement_[a-f0-9\-]{36}$/)
  .meta({
    description: 'The ID of the disbursement, a UUID prefixed by `disbursement_`.',
    examples: ['disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
  })
  .meta({ ref: 'DisbursementId' })

export type DisbursementId = z.infer<typeof DisbursementIdSchema>

export const DisbursementSourceSchema = z
  .xor([TransfersAccountSchema])
  .meta({
    description:
      'The CDP account used to fund the disbursement. The account must be owned by your entity.',
    examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
  })
  .meta({ ref: 'DisbursementSource' })

export type DisbursementSource = z.infer<typeof DisbursementSourceSchema>

export const DisbursementCoinbaseTargetSchema = z
  .object({
    coinbaseUserId: z
      .string()
      .meta({
        description: 'The unique identifier of the recipient within Coinbase.',
        examples: ['coinbase_user_abc123'],
      }),
  })
  .meta({
    description: 'A Coinbase user account that receives the disbursement.',
    examples: [{ coinbaseUserId: 'coinbase_user_abc123' }],
  })
  .meta({ ref: 'DisbursementCoinbaseTarget' })

export type DisbursementCoinbaseTarget = z.infer<typeof DisbursementCoinbaseTargetSchema>

export const NetworkSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The blockchain network for the payment. Supported networks depend on the account type.',
    examples: ['base'],
  })
  .meta({ ref: 'Network' })

export type Network = z.infer<typeof NetworkSchema>

export const DisbursementWalletTargetSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The onchain crypto address of the recipient.',
      examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network on which the target receives funds.',
      examples: ['base'],
    }),
  })
  .meta({
    description: 'An onchain address that receives the disbursement.',
    examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
  })
  .meta({ ref: 'DisbursementWalletTarget' })

export type DisbursementWalletTarget = z.infer<typeof DisbursementWalletTargetSchema>

export const DisbursementTargetSchema = z
  .xor([DisbursementCoinbaseTargetSchema, DisbursementWalletTargetSchema])
  .meta({
    description:
      'The recipient of the disbursement: a Coinbase user account or an onchain address.',
    examples: [{ coinbaseUserId: 'coinbase_user_abc123' }],
  })
  .meta({ ref: 'DisbursementTarget' })

export type DisbursementTarget = z.infer<typeof DisbursementTargetSchema>

export const DisbursementSchema = z
  .object({
    disbursementId: DisbursementIdSchema.meta({
      description: 'The unique identifier of the disbursement.',
      examples: ['disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }),
    source: DisbursementSourceSchema.meta({
      description: 'The source from which the disbursement is funded.',
      examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
    }),
    target: DisbursementTargetSchema.meta({
      description: 'The target receiving the disbursement.',
      examples: [{ coinbaseUserId: 'coinbase_user_abc123' }],
    }),
    amount: z
      .string()
      .meta({
        description: 'A decimal representation of the disbursed amount, denominated in `asset`.',
        examples: ['25.00'],
      }),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset for the disbursement amount.',
      examples: ['usdc'],
    }),
    status: PaymentActionStatusSchema.meta({
      description: 'The current status of the disbursement.',
      examples: ['pending'],
    }),
    reason: z
      .string()
      .meta({
        description: 'Human-readable reason for the disbursement.',
        examples: ['Goodwill disbursement for delayed shipment.'],
      })
      .exactOptional(),
    externalReferenceId: z
      .string()
      .max(256)
      .meta({
        description:
          'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
        examples: ['disbursement-2026-04-1234'],
      })
      .exactOptional(),
    customerDisplay: z
      .intersection(
        OperationCustomerDisplaySchema,
        z.object({
          merchantName: z
            .string()
            .max(128)
            .meta({
              description:
                'The merchant name displayed to the recipient. Reflects the supplied `merchantName` or the default merchant name configured for your entity.',
              examples: ['Acme Store'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Display information shown to the recipient for this disbursement. If `referenceCode` was omitted when creating the disbursement, a generated code is returned.',
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    error: PaymentErrorSchema.meta({
      description: 'Error details, present only when the disbursement failed.',
      examples: [
        {
          code: 'insufficient_funds',
          message: 'The source account does not have sufficient funds.',
          occurredAt: '2026-04-17T17:01:00.000Z',
        },
      ],
    }).exactOptional(),
    onchainTransactions: z
      .array(OnchainTransactionSchema)
      .meta({
        description: 'The onchain transactions associated with this disbursement.',
        examples: [
          [
            {
              transactionHash: '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
              network: 'base',
            },
          ],
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the disbursement was created.',
        examples: ['2026-04-17T17:00:00.000Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the disbursement was last updated.',
        examples: ['2026-04-17T17:00:00.000Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Disbursement' })

export type Disbursement = z.infer<typeof DisbursementSchema>

export const DisbursementComplianceSchema = z
  .intersection(
    ComplianceSchema,
    z.object({
      recipient: PersonSchema.meta({
        description:
          'Information about the person receiving this disbursement. Required by some entity configurations to meet regulatory requirements for fund transfers. When required, omitting this field or leaving required sub-fields empty returns a 400 listing the specific fields needed.',
        writeOnly: true,
      }).exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'DisbursementCompliance' })

export type DisbursementCompliance = z.infer<typeof DisbursementComplianceSchema>

export const CreateDisbursementRequestSchema = z
  .object({
    source: DisbursementSourceSchema.meta({
      description: 'The source from which to fund the disbursement.',
      examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
    }),
    target: DisbursementTargetSchema.meta({
      description: 'The target receiving the disbursement.',
      examples: [{ coinbaseUserId: 'coinbase_user_abc123' }],
    }),
    amount: z
      .string()
      .meta({
        description: 'A decimal representation of the amount to disburse, denominated in `asset`.',
        examples: ['25.00'],
      }),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset for the disbursement amount.',
      examples: ['usdc'],
    }),
    reason: z
      .string()
      .meta({
        description: 'Human-readable reason for the disbursement.',
        examples: ['Goodwill disbursement for delayed shipment.'],
      })
      .exactOptional(),
    externalReferenceId: z
      .string()
      .max(256)
      .meta({
        description:
          'An identifier from your system for tracking this disbursement. Not shown to the recipient. Must not contain personally identifiable information (PII) or payment credentials.',
        examples: ['disbursement-2026-04-1234'],
      })
      .exactOptional(),
    customerDisplay: z
      .intersection(
        OperationCustomerDisplaySchema,
        z.object({
          merchantName: z
            .string()
            .max(128)
            .meta({
              description:
                'The merchant name to display to the recipient. When provided, this overrides the default merchant name configured for your entity. If omitted or empty, the default name is used. Useful when a merchant operates multiple storefronts or brands under a single entity.',
              examples: ['Acme Store'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Display information shown to the recipient for this disbursement. If `referenceCode` is omitted, one is generated.',
      })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    compliance: DisbursementComplianceSchema.meta({
      description:
        'Compliance context for this disbursement. Carries recipient information required by some entity configurations to meet regulatory requirements.',
      writeOnly: true,
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateDisbursementRequest' })

export type CreateDisbursementRequest = z.infer<typeof CreateDisbursementRequestSchema>

export const EmailAuthenticationSchema = z
  .object({
    type: z
      .literal('email')
      .meta({ description: 'The type of authentication information.', examples: ['email'] }),
    email: EmailSchema.meta({
      description: 'The email address of the end user.',
      examples: ['user@example.com'],
    }),
  })
  .meta({
    description:
      'Information about an end user who authenticates using a one-time password sent to their email address.',
  })
  .meta({ ref: 'EmailAuthentication' })

export type EmailAuthentication = z.infer<typeof EmailAuthenticationSchema>

export const SmsAuthenticationSchema = z
  .object({
    type: z
      .literal('sms')
      .meta({ description: 'The type of authentication information.', examples: ['sms'] }),
    phoneNumber: PhoneNumberSchema.meta({
      description: 'Phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      examples: ['+12055555555'],
    }),
  })
  .meta({
    description:
      'Information about an end user who authenticates using a one-time password sent to their phone number via SMS.',
  })
  .meta({ ref: 'SmsAuthentication' })

export type SmsAuthentication = z.infer<typeof SmsAuthenticationSchema>

export const DeveloperJWTAuthenticationSchema = z
  .object({
    type: z
      .literal('jwt')
      .meta({ description: 'The type of authentication information.', examples: ['jwt'] }),
    kid: z
      .string()
      .meta({
        description: 'The key ID of the JWK used to sign the JWT.',
        examples: ['NjVBRjY5MDlCMUIwNzU4RTA2QzZFMDQ4QzQ2MDAyQjVDNjk1RTM2Qg'],
      }),
    sub: z
      .string()
      .meta({
        description:
          'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
  })
  .meta({
    description:
      'Information about an end user who authenticates using a JWT issued by the developer.',
  })
  .meta({ ref: 'DeveloperJWTAuthentication' })

export type DeveloperJWTAuthentication = z.infer<typeof DeveloperJWTAuthenticationSchema>

export const OAuth2ProviderTypeSchema = z
  .enum(['google', 'apple', 'x', 'telegram', 'github'])
  .meta({ description: 'The type of OAuth2 provider.', examples: ['google'] })
  .meta({ ref: 'OAuth2ProviderType' })

export type OAuth2ProviderType = z.infer<typeof OAuth2ProviderTypeSchema>

export const OAuth2AuthenticationSchema = z
  .object({
    type: OAuth2ProviderTypeSchema,
    sub: z
      .string()
      .meta({
        description:
          'The unique identifier for the end user that is captured in the `sub` claim of the JWT.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    email: z
      .string()
      .meta({
        description:
          "The email address of the end user contained within the user's ID token, if available from third-party OAuth2 provider's token exchange.",
        examples: ['test.user@gmail.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The full name of the end user if available from third-party OAuth2 provider's token exchange.",
        examples: ['Test User'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          "The username of the end user if available from third-party OAuth2 provider's token exchange.",
        examples: ['test.user'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information about an end user who authenticates using a third-party provider.',
  })
  .meta({ ref: 'OAuth2Authentication' })

export type OAuth2Authentication = z.infer<typeof OAuth2AuthenticationSchema>

export const TelegramAuthenticationSchema = z
  .object({
    type: OAuth2ProviderTypeSchema,
    id: z.int().meta({ description: 'The Telegram ID for the end user.', examples: [123456] }),
    firstName: z
      .string()
      .meta({ description: "The Telegram user's first name.", examples: ['Satoshi'] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: "The Telegram user's last name.", examples: ['Nakamoto'] })
      .exactOptional(),
    photoUrl: z
      .string()
      .meta({
        description: "The Telegram user's profile picture.",
        examples: ['https://image.url/profile.png'],
      })
      .exactOptional(),
    authDate: z
      .int()
      .meta({
        description: "The Telegram user's last login as a Unix timestamp.",
        examples: [1770681412],
      }),
    username: z
      .string()
      .meta({ description: "The Telegram user's username.", examples: ['satoshinakamoto'] })
      .exactOptional(),
  })
  .meta({ description: 'Information about an end user who authenticates using Telegram.' })
  .meta({ ref: 'TelegramAuthentication' })

export type TelegramAuthentication = z.infer<typeof TelegramAuthenticationSchema>

export const SiweAuthenticationSchema = z
  .object({
    type: z
      .literal('siwe')
      .meta({ description: 'The type of authentication information.', examples: ['siwe'] }),
    address: BlockchainAddressSchema.meta({
      description: 'The ERC-55 checksummed Ethereum address of the end user.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
  })
  .meta({
    description:
      'Information about an end user who authenticates using Sign In With Ethereum (EIP-4361).',
  })
  .meta({ ref: 'SiweAuthentication' })

export type SiweAuthentication = z.infer<typeof SiweAuthenticationSchema>

export const AuthenticationMethodSchema = z
  .xor([
    EmailAuthenticationSchema,
    SmsAuthenticationSchema,
    DeveloperJWTAuthenticationSchema,
    OAuth2AuthenticationSchema,
    TelegramAuthenticationSchema,
    SiweAuthenticationSchema,
  ])
  .meta({ description: 'Information about how the end user is authenticated.' })
  .meta({ ref: 'AuthenticationMethod' })

export type AuthenticationMethod = z.infer<typeof AuthenticationMethodSchema>

export const AuthenticationMethodsSchema = z
  .array(AuthenticationMethodSchema)
  .meta({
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
  .meta({ ref: 'AuthenticationMethods' })

export type AuthenticationMethods = z.infer<typeof AuthenticationMethodsSchema>

export const MFAMethodsSchema = z
  .object({
    enrollmentPromptedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the end user was prompted for MFA enrollment, in ISO 8601 format. If the this field exists, and the user has no other enrolled MFA methods, then the user skipped MFA enrollment.',
        examples: ['2025-01-15T10:30:00Z'],
      })
      .exactOptional(),
    totp: z
      .object({
        enrolledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the method was enrolled, in ISO 8601 format.',
            examples: ['2025-01-15T10:30:00Z'],
          }),
      })
      .meta({
        description: "An object containing information about the end user's TOTP enrollment.",
      })
      .exactOptional(),
    sms: z
      .object({
        enrolledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the method was enrolled, in ISO 8601 format.',
            examples: ['2025-01-15T10:30:00Z'],
          }),
      })
      .meta({
        description: "An object containing information about the end user's SMS MFA enrollment.",
      })
      .exactOptional(),
  })
  .meta({
    description: "Information about the end user's MFA enrollments.\n",
    examples: [
      {
        enrollmentPromptedAt: '2025-01-15T10:30:00Z',
        totp: { enrolledAt: '2025-01-15T10:30:00Z' },
        sms: { enrolledAt: '2025-01-15T10:30:00Z' },
      },
    ],
  })
  .meta({ ref: 'MFAMethods' })

export type MFAMethods = z.infer<typeof MFAMethodsSchema>

export const EndUserEvmAccountSchema = z
  .object({
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The address of the EVM account.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the account was created, in ISO 8601 format.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    exportedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
        examples: [null],
      })
      .exactOptional(),
    ejectedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about an EVM account associated with an end user.' })
  .meta({ ref: 'EndUserEvmAccount' })

export type EndUserEvmAccount = z.infer<typeof EndUserEvmAccountSchema>

export const EndUserEvmSmartAccountSchema = z
  .object({
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The address of the EVM smart account.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    ownerAddresses: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The address of an EVM EOA account that owns this smart account.',
            examples: ['0x1234567890abcdef1234567890abcdef12345678'],
          }),
      )
      .meta({
        description:
          'The addresses of the EVM EOA accounts that own this smart account. Smart accounts can have multiple owners, such as when spend permissions are enabled.',
        examples: [
          [
            '0x1234567890abcdef1234567890abcdef12345678',
            '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
          ],
        ],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the account was created, in ISO 8601 format.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
  })
  .meta({ description: 'Information about an EVM smart account associated with an end user.' })
  .meta({ ref: 'EndUserEvmSmartAccount' })

export type EndUserEvmSmartAccount = z.infer<typeof EndUserEvmSmartAccountSchema>

export const EndUserSolanaAccountSchema = z
  .object({
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The base58 encoded address of the Solana account.',
        examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the account was created, in ISO 8601 format.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    exportedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The date and time when the account's private key was first exported, in ISO 8601 format. This is set on the first export and preserved on subsequent exports; it is not updated on re-export.",
        examples: [null],
      })
      .exactOptional(),
    ejectedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The date and time when the account's key was ejected (marked for deletion), in ISO 8601 format. Populated when the account has been ejected. The account record remains queryable after this timestamp is set; it reflects when ejection was requested, not when the key material is purged.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a Solana account associated with an end user.' })
  .meta({ ref: 'EndUserSolanaAccount' })

export type EndUserSolanaAccount = z.infer<typeof EndUserSolanaAccountSchema>

export const EndUserSchema = z
  .object({
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    authenticationMethods: AuthenticationMethodsSchema,
    mfaMethods: MFAMethodsSchema.exactOptional(),
    evmAccounts: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The address of the EVM account associated with the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
      )
      .meta({
        description:
          '**DEPRECATED**: Use `evmAccountObjects` instead for richer account information. The list of EVM account addresses associated with the end user. End users can have up to 10 EVM accounts.',
        examples: [['0x742d35Cc6634C0532925a3b844Bc454e4438f44e']],
        deprecated: true,
      }),
    evmAccountObjects: z.array(EndUserEvmAccountSchema).meta({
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
    evmSmartAccounts: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The address of the EVM smart account associated with the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
      )
      .meta({
        description:
          '**DEPRECATED**: Use `evmSmartAccountObjects` instead for richer account information including owner relationships. The list of EVM smart account addresses associated with the end user. Each EVM EOA can own one smart account.',
        examples: [['0x742d35Cc6634C0532925a3b844Bc454e4438f44e']],
        deprecated: true,
      }),
    evmSmartAccountObjects: z
      .array(EndUserEvmSmartAccountSchema)
      .meta({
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
    solanaAccounts: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account associated with the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
      )
      .meta({
        description:
          '**DEPRECATED**: Use `solanaAccountObjects` instead for richer account information. The list of Solana account addresses associated with the end user. End users can have up to 10 Solana accounts.',
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
        deprecated: true,
      }),
    solanaAccountObjects: z.array(EndUserSolanaAccountSchema).meta({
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
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the end user was created, in ISO 8601 format.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
  })
  .meta({ description: 'Information about the end user.' })
  .meta({ ref: 'EndUser' })

export type EndUser = z.infer<typeof EndUserSchema>

export const BorrowProductNetworkSchema = z
  .literal('base')
  .meta({
    description: 'The name of the EVM network that a borrow product is deployed on.',
    examples: ['base'],
  })
  .meta({ ref: 'BorrowProductNetwork' })

export type BorrowProductNetwork = z.infer<typeof BorrowProductNetworkSchema>

export const BorrowProductProtocolSchema = z
  .literal('morpho_blue')
  .meta({
    description: 'The lending protocol that operates the borrow product.',
    examples: ['morpho_blue'],
  })
  .meta({ ref: 'BorrowProductProtocol' })

export type BorrowProductProtocol = z.infer<typeof BorrowProductProtocolSchema>

export const BorrowProductIdSchema = z
  .string()
  .regex(/^bp_[a-f0-9-]{36}$/)
  .meta({
    description:
      'The globally unique ID of the borrow product, which is a UUID prefixed with the string `bp_`.',
    examples: ['bp_07fb56c0-9afe-5440-8ff2-5b0e115458df'],
  })
  .meta({ ref: 'BorrowProductId' })

export type BorrowProductId = z.infer<typeof BorrowProductIdSchema>

export const BorrowProductVenueSchema = z
  .object({
    venueId: z
      .string()
      .regex(/^bp_venue_[a-f0-9-]{36}$/)
      .meta({
        description:
          'A stable identifier for the venue, which is a UUID prefixed with the string `bp_venue_`.',
        examples: ['bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e'],
      }),
    entrypointAddress: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: "The contract address of the venue's entrypoint.",
        examples: ['0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb'],
      }),
    name: z
      .string()
      .meta({
        description: 'A human-readable name for the venue.',
        examples: ['Morpho Blue base-mainnet'],
      }),
  })
  .meta({
    description:
      'The onchain venue that hosts a borrow product. The venue comprises the protocol and  network the product is deployed on. An example of a venue would be Morpho Blue on  Base Mainnet.',
    examples: [
      {
        venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
        entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
        name: 'Morpho Blue base-mainnet',
      },
    ],
  })
  .meta({ ref: 'BorrowProductVenue' })

export type BorrowProductVenue = z.infer<typeof BorrowProductVenueSchema>

export const BorrowProductTokenSchema = z
  .object({
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The contract address of the token.',
        examples: ['0x833589fcd6edb6e08f4c7c32d4f71b54bda02913'],
      }),
    symbol: z
      .string()
      .meta({ description: 'The symbol of the token (e.g. USDC, WETH).', examples: ['USDC'] }),
    decimals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of decimal places used by the token.', examples: [6] }),
  })
  .meta({
    description: 'A token on an EVM borrow product network.',
    examples: [
      { address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', symbol: 'USDC', decimals: 6 },
    ],
  })
  .meta({ ref: 'BorrowProductToken' })

export type BorrowProductToken = z.infer<typeof BorrowProductTokenSchema>

export const BorrowProductAssetCapabilitySchema = z
  .object({
    type: z
      .enum(['collateral', 'debt'])
      .meta({
        description:
          'The role the asset plays within the product. `collateral` indicates the asset can be posted as collateral, and `debt` indicates the asset can be borrowed.',
        examples: ['collateral'],
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          "Whether this capability is currently active. For example, an asset with a `collateral` capability and `enabled: false` cannot currently be borrowed against.\nSome venues may temporarily disable an asset's capability, which will be  reflected in the `enabled` field. This would not affect any user's existing  borrow positions.",
        examples: [true],
      }),
  })
  .meta({
    description:
      'A capability an asset provides within a borrow product, describing the role the asset plays, either as collateral or debt, and whether that capability is currently active.',
    examples: [{ type: 'collateral', enabled: true }],
  })
  .meta({ ref: 'BorrowProductAssetCapability' })

export type BorrowProductAssetCapability = z.infer<typeof BorrowProductAssetCapabilitySchema>

export const BorrowProductAssetSchema = z
  .object({
    assetId: z
      .string()
      .regex(/^bp_asset_[a-f0-9-]{36}$/)
      .meta({
        description:
          'A stable identifier for the asset within the product, which is a UUID prefixed with the string `bp_asset_`.',
        examples: ['bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79'],
      }),
    token: BorrowProductTokenSchema.meta({
      description: 'The onchain token that can be used as collateral or debt.',
    }),
    capabilities: z
      .array(BorrowProductAssetCapabilitySchema)
      .min(1)
      .meta({
        description:
          'The capabilities this asset provides within the borrow product. An asset may be used as collateral and/or debt.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'BorrowProductAsset' })

export type BorrowProductAsset = z.infer<typeof BorrowProductAssetSchema>

export const BorrowProductSnapshotSchema = z
  .object({
    blockNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The block number at which the state was observed.',
        examples: [49573788],
      }),
    blockHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description: 'The hash of the block at which the state was observed.',
        examples: ['0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c'],
      }),
    blockTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The onchain block timestamp at which the state was observed in Unix seconds.',
        examples: [1785936923],
      }),
    observedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp at which the state was observed.',
        examples: ['2026-08-10T20:37:34Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'BorrowProductSnapshot' })

export type BorrowProductSnapshot = z.infer<typeof BorrowProductSnapshotSchema>

export const MorphoBlueMarketParamsSchema = z
  .object({
    onchainMarketId: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The Morpho Blue native bytes32 market ID that uniquely identifies  the underlying market onchain.',
        examples: ['0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b'],
      }),
    loanToken: BorrowProductTokenSchema.meta({
      description: 'The token that is borrowed in the product.',
    }),
    collateralToken: BorrowProductTokenSchema.meta({
      description: 'The token posted as collateral in the product.',
    }),
    oracleAddress: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The contract address of the oracle used to price the collateral token against the loan token.',
        examples: ['0x182e072f2c9c58c6f19f144c97986f7496c6a109'],
      }),
    interestRateModelAddress: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          "The contract address of the interest rate model that governs the product's borrow rate.",
        examples: ['0x46415998764c29ab2a25cbea6254146d50d22687'],
      }),
    lltvBps: z
      .int()
      .min(0)
      .max(10000)
      .meta({
        description:
          'The liquidation loan-to-value of the product, expressed in basis points. For example, `9150` represents an LLTV of 91.5%.',
        examples: [9150],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'MorphoBlueMarketParams' })

export type MorphoBlueMarketParams = z.infer<typeof MorphoBlueMarketParamsSchema>

export const MorphoBlueProtocolDetailsSchema = z
  .object({
    type: z
      .literal('morpho_blue')
      .meta({
        description: 'The protocol type, used to discriminate the protocol details schema.',
        examples: ['morpho_blue'],
      }),
    marketParams: MorphoBlueMarketParamsSchema.meta({
      description: 'The Morpho Blue market parameters that uniquely define the product onchain.',
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'MorphoBlueProtocolDetails' })

export type MorphoBlueProtocolDetails = z.infer<typeof MorphoBlueProtocolDetailsSchema>

export const BorrowProductProtocolDetailsSchema = z
  .xor([
    z.intersection(MorphoBlueProtocolDetailsSchema, z.object({ type: z.literal('morpho_blue') })),
  ])
  .meta({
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
  })
  .meta({ ref: 'BorrowProductProtocolDetails' })

export type BorrowProductProtocolDetails = z.infer<typeof BorrowProductProtocolDetailsSchema>

export const BorrowProductSchema = z
  .object({
    borrowProductId: BorrowProductIdSchema,
    network: BorrowProductNetworkSchema,
    name: z
      .string()
      .meta({
        description:
          'A human-readable name for the product, typically derived from its loan and collateral tokens.',
        examples: ['mGLO / USDC'],
      }),
    venue: BorrowProductVenueSchema,
    assets: z
      .array(BorrowProductAssetSchema)
      .meta({
        description: 'The assets available to be borrowed or borrowed against in this market.',
      }),
    snapshot: BorrowProductSnapshotSchema,
    protocolDetails: BorrowProductProtocolDetailsSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'BorrowProduct' })

export type BorrowProduct = z.infer<typeof BorrowProductSchema>

export const PaymasterContextSchema = z
  .any()
  .meta({
    description:
      'The ERC-7677 `context` object forwarded to the paymaster service as part of the `paymasterService` capability. The fields in this object are defined by the paymaster service provider; CDP forwards them to the paymaster unchanged. This field is only valid when a paymaster is configured for the request. Providing `paymasterContext` without a paymaster configured results in an `invalid_request` error.',
    examples: [{ policyId: '962b252c-a726-4a37-8d86-333ce0a07299' }],
  })
  .meta({ ref: 'PaymasterContext' })

export type PaymasterContext = z.infer<typeof PaymasterContextSchema>

export const VaultIdSchema = z
  .string()
  .regex(/^vault_[a-f0-9-]{36}$/)
  .meta({
    description:
      'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
    examples: ['vault_019f5f10-096a-7a23-86df-f479650d813f'],
  })
  .meta({ ref: 'VaultId' })

export type VaultId = z.infer<typeof VaultIdSchema>

export const LendNetworkSchema = z
  .literal('base')
  .meta({
    description: 'The network on which the lend resource (catalog vault or vault) is deployed.',
    examples: ['base'],
  })
  .meta({ ref: 'LendNetwork' })

export type LendNetwork = z.infer<typeof LendNetworkSchema>

export const NonNegativeDecimalSchema = z
  .string()
  .regex(/^(0|[1-9][0-9]*)([.][0-9]+)?$/)
  .meta({
    description:
      'A non-negative decimal string without scientific notation, whitespace, leading zeros, or a trailing dot. Zero is allowed.',
    examples: ['100.00'],
  })
  .meta({ ref: 'NonNegativeDecimal' })

export type NonNegativeDecimal = z.infer<typeof NonNegativeDecimalSchema>

export const LendPositionSchema = z
  .object({
    vaultId: VaultIdSchema,
    network: LendNetworkSchema,
    underlyingAsset: AssetSchema.meta({
      description: "The symbol of the vault's underlying asset.",
      examples: ['usdc'],
    }),
    vaultShares: NonNegativeDecimalSchema.meta({
      description: "The account's vault share balance in standard units of the share token.",
      examples: ['1'],
    }),
    assetBalance: NonNegativeDecimalSchema.meta({
      description:
        'The current underlying asset value of the shares, in standard units of underlyingAsset.',
      examples: ['1.025'],
    }),
  })
  .meta({
    description: "An account's current share balance and underlying asset value in a lend vault.",
  })
  .meta({ ref: 'LendPosition' })

export type LendPosition = z.infer<typeof LendPositionSchema>

export const VaultDepositAmountSchema = PositiveDecimalSchema.meta({
  description:
    'The amount of the vault\'s underlying asset to deposit, as a decimal string in standard unit denomination of the asset (i.e. "25.50" for 25.50 USDC).',
  examples: ['25.50'],
}).meta({ ref: 'VaultDepositAmount' })

export type VaultDepositAmount = z.infer<typeof VaultDepositAmountSchema>

export const VaultDepositReceiverSchema = BlockchainAddressSchema.meta({
  description:
    'The 0x-prefixed address that receives the minted vault shares. Defaults to the depositing account given in the path.',
  examples: ['0x1234567890123456789012345678901234567890'],
}).meta({ ref: 'VaultDepositReceiver' })

export type VaultDepositReceiver = z.infer<typeof VaultDepositReceiverSchema>

export const VaultDepositRequestSchema = z
  .object({
    vaultId: VaultIdSchema.exactOptional(),
    amount: VaultDepositAmountSchema.exactOptional(),
    receiver: VaultDepositReceiverSchema.exactOptional(),
    walletSecretId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fields shared by vault deposit requests. Composed into `EoaVaultDepositRequest` and `SmartAccountVaultDepositRequest`,  which add their account-specific fields on top.',
  })
  .meta({ ref: 'VaultDepositRequest' })

export type VaultDepositRequest = z.infer<typeof VaultDepositRequestSchema>

export const VaultDepositMaxSlippageBpsSchema = z
  .int()
  .min(0)
  .max(9999)
  .meta({
    description:
      "The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. The deposit reverts if the vault's share price moves beyond this bound. A guard of 100 bps (i.e. 1%) is applied when omitted.",
    examples: [100],
  })
  .meta({ ref: 'VaultDepositMaxSlippageBps' })

export type VaultDepositMaxSlippageBps = z.infer<typeof VaultDepositMaxSlippageBpsSchema>

export const EoaVaultDepositRequestSchema = z
  .intersection(
    VaultDepositRequestSchema,
    z
      .object({ maxSlippageBps: VaultDepositMaxSlippageBpsSchema.exactOptional() })
      .meta({
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an end user's EVM account (EOA). The end user signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            amount: '25.50',
            walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
          },
        ],
      }),
  )
  .meta({ ref: 'EoaVaultDepositRequest' })

export type EoaVaultDepositRequest = z.infer<typeof EoaVaultDepositRequestSchema>

export const EoaVaultDepositResponseSchema = z
  .object({
    transactionHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description: 'The hash of the broadcast deposit transaction, as a 0x-prefixed hex string.',
        examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
      }),
  })
  .meta({ description: 'The result of a vault deposit from an EOA after broadcast.' })
  .meta({ ref: 'EoaVaultDepositResponse' })

export type EoaVaultDepositResponse = z.infer<typeof EoaVaultDepositResponseSchema>

export const VaultWithdrawAmountSchema = PositiveDecimalSchema.meta({
  description:
    'The amount of the vault\'s underlying asset to withdraw, as a decimal string in standard unit denomination of the asset (i.e. "25.50" for 25.50 USDC). Cannot be used when `withdrawAll` is `true`.',
  examples: ['25.50'],
}).meta({ ref: 'VaultWithdrawAmount' })

export type VaultWithdrawAmount = z.infer<typeof VaultWithdrawAmountSchema>

export const VaultWithdrawAllSchema = z
  .boolean()
  .meta({
    description:
      "Whether to withdraw the account's entire position in the vault. When true, every vault share held by the account is redeemed for the underlying asset (e.g. USDC). Cannot be `true` when `amount` is set.",
    examples: [true],
  })
  .meta({ ref: 'VaultWithdrawAll' })

export type VaultWithdrawAll = z.infer<typeof VaultWithdrawAllSchema>

export const VaultWithdrawReceiverSchema = BlockchainAddressSchema.meta({
  description:
    'The 0x-prefixed address that receives the withdrawn underlying asset. Defaults to the withdrawing account given in the path.',
  examples: ['0x1234567890123456789012345678901234567890'],
}).meta({ ref: 'VaultWithdrawReceiver' })

export type VaultWithdrawReceiver = z.infer<typeof VaultWithdrawReceiverSchema>

export const VaultWithdrawMaxSlippageBpsSchema = z
  .int()
  .min(0)
  .max(9999)
  .meta({
    description:
      'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
    examples: [100],
  })
  .meta({ ref: 'VaultWithdrawMaxSlippageBps' })

export type VaultWithdrawMaxSlippageBps = z.infer<typeof VaultWithdrawMaxSlippageBpsSchema>

export const VaultWithdrawRequestSchema = z
  .object({
    vaultId: VaultIdSchema,
    amount: VaultWithdrawAmountSchema.exactOptional(),
    withdrawAll: VaultWithdrawAllSchema.exactOptional(),
    receiver: VaultWithdrawReceiverSchema.exactOptional(),
    maxSlippageBps: VaultWithdrawMaxSlippageBpsSchema.exactOptional(),
    walletSecretId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fields shared by vault withdrawal requests. Composed into `EoaVaultWithdrawRequest` and `SmartAccountVaultWithdrawRequest`, which add their account-specific fields on top.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
  })
  .meta({ ref: 'VaultWithdrawRequest' })

export type VaultWithdrawRequest = z.infer<typeof VaultWithdrawRequestSchema>

export const EoaVaultWithdrawRequestSchema = z
  .intersection(
    VaultWithdrawRequestSchema,
    z
      .any()
      .meta({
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
  )
  .meta({ ref: 'EoaVaultWithdrawRequest' })

export type EoaVaultWithdrawRequest = z.infer<typeof EoaVaultWithdrawRequestSchema>

export const EoaVaultWithdrawResponseSchema = z
  .object({
    transactionHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The hash of the broadcast withdrawal transaction, as a 0x-prefixed hex string.',
        examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
      }),
  })
  .meta({ description: 'The result of a vault withdrawal from an EOA after broadcast.' })
  .meta({ ref: 'EoaVaultWithdrawResponse' })

export type EoaVaultWithdrawResponse = z.infer<typeof EoaVaultWithdrawResponseSchema>

export const RevokeDelegationRequestSchema = z
  .object({
    walletSecretId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The request body for revoking a user-scoped or account-scoped delegation.',
    examples: [{ walletSecretId: 'e051beeb-7163-4527-a5b6-35e301529ff2' }],
  })
  .meta({ ref: 'RevokeDelegationRequest' })

export type RevokeDelegationRequest = z.infer<typeof RevokeDelegationRequestSchema>

export const EvmEip7702DelegationNetworkSchema = z
  .enum(['base-sepolia', 'base', 'arbitrum', 'optimism', 'polygon', 'ethereum', 'ethereum-sepolia'])
  .meta({ description: 'The network for the EIP-7702 delegation.', examples: ['base'] })
  .meta({ ref: 'EvmEip7702DelegationNetwork' })

export type EvmEip7702DelegationNetwork = z.infer<typeof EvmEip7702DelegationNetworkSchema>

export const EvmUserOperationNetworkSchema = z
  .enum([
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
  ])
  .meta({ description: 'The network the user operation is for.', examples: ['base'] })
  .meta({ ref: 'EvmUserOperationNetwork' })

export type EvmUserOperationNetwork = z.infer<typeof EvmUserOperationNetworkSchema>

export const EvmCallSchema = z
  .object({
    to: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The address the call is directed to.',
        examples: ['0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'],
      }),
    value: z
      .string()
      .meta({ description: 'The amount of ETH to send with the call, in wei.', examples: ['0'] }),
    data: z
      .string()
      .regex(/^0x[0-9a-fA-F]*$/)
      .meta({
        description:
          'The call data to send. This is the hex-encoded data of the function call consisting of the method selector and the function arguments.',
        examples: [
          '0xa9059cbb000000000000000000000000fc807d1be4997e5c7b33e4d8d57e60c5b0f02b1a0000000000000000000000000000000000000000000000000000000000000064',
        ],
      }),
    overrideGasLimit: z
      .string()
      .meta({
        description:
          "The override gas limit to use for the call instead of the bundler's estimated gas limit.",
        examples: ['100000'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EvmCall' })

export type EvmCall = z.infer<typeof EvmCallSchema>

export const UserOperationReceiptRevertSchema = z
  .object({
    data: z
      .string()
      .regex(/^0x[0-9a-fA-F]*$/)
      .meta({ description: 'The 0x-prefixed raw hex string.', examples: ['0x123'] }),
    message: z
      .string()
      .meta({
        description: 'Human-readable revert reason if able to decode.',
        examples: ['reason for failure'],
      }),
  })
  .meta({
    description: 'The revert data if the user operation has reverted.',
    examples: [{ data: '0x123', message: 'reason for failure' }],
  })
  .meta({ ref: 'UserOperationReceiptRevert' })

export type UserOperationReceiptRevert = z.infer<typeof UserOperationReceiptRevertSchema>

export const UserOperationReceiptSchema = z
  .object({
    revert: UserOperationReceiptRevertSchema.exactOptional(),
    transactionHash: z
      .string()
      .regex(/^0x[a-fA-F0-9]{64}$/)
      .meta({
        description: 'The hash of this transaction as 0x-prefixed string.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      })
      .exactOptional(),
    blockHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$|^$/)
      .meta({
        description: 'The block hash of the block including the transaction as 0x-prefixed string.',
        examples: ['0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65'],
      })
      .exactOptional(),
    blockNumber: z
      .int()
      .meta({
        description: 'The block height (number) of the block including the transaction.',
        examples: [29338819],
      })
      .exactOptional(),
    gasUsed: z
      .string()
      .meta({ description: 'The gas used for landing this user operation.', examples: ['100000'] })
      .exactOptional(),
  })
  .meta({
    description: 'The receipt that contains information about the execution of user operation.',
    examples: [
      {
        revert: { data: '0x123', message: 'reason for failure' },
        blockHash: '0x386544b58930c0ec9e8f3ed09fb4cdb76b9ae0a1a37ddcacebe3925b57978e65',
        blockNumber: 29338819,
        gasUsed: '100000',
      },
    ],
  })
  .meta({ ref: 'UserOperationReceipt' })

export type UserOperationReceipt = z.infer<typeof UserOperationReceiptSchema>

export const EvmUserOperationSchema = z
  .object({
    network: EvmUserOperationNetworkSchema,
    userOpHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The hash of the user operation. This is not the transaction hash, as a transaction consists of multiple user operations. The user operation hash is the hash of this particular user operation which gets signed by the owner of the Smart Account.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    calls: z.array(EvmCallSchema).meta({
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
    status: z
      .enum(['pending', 'signed', 'broadcast', 'complete', 'dropped', 'failed'])
      .meta({ description: 'The status of the user operation.', examples: ['pending'] }),
    transactionHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$|^$/)
      .meta({
        description:
          'The hash of the transaction that included this particular user operation. This gets set after the user operation is broadcasted and the transaction is included in a block.',
        examples: ['0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'],
      })
      .exactOptional(),
    receipts: z
      .array(UserOperationReceiptSchema)
      .meta({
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
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp at which the prepared user operation expires.',
        examples: ['2025-03-25T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A smart account operation response.' })
  .meta({ ref: 'EvmUserOperation' })

export type EvmUserOperation = z.infer<typeof EvmUserOperationSchema>

export const BorrowPositionAssetAmountSchema = z
  .object({
    assetId: z
      .string()
      .regex(/^bp_asset_[a-f0-9-]{36}$/)
      .meta({
        description:
          'The stable identifier for the asset within the borrow product, which is a UUID prefixed with the string `bp_asset_`. This matches the `assetId` of the corresponding asset on the borrow product.',
        examples: ['bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79'],
      }),
    token: BorrowProductTokenSchema.meta({
      description: 'The onchain token this balance is denominated in.',
    }),
    amount: PositiveDecimalSchema.meta({
      description:
        'The token balance as a decimal string in the token\'s standard unit denomination (i.e. "5000" for 5000 mGLO).',
      examples: ['5000'],
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'BorrowPositionAssetAmount' })

export type BorrowPositionAssetAmount = z.infer<typeof BorrowPositionAssetAmountSchema>

export const BorrowPositionDebtSchema = z
  .intersection(
    BorrowPositionAssetAmountSchema,
    z.object({
      borrowApyBps: z
        .int()
        .min(0)
        .meta({
          description:
            'The current annualized borrow rate for the debt, expressed in basis points. For example, `525` represents a borrow APY of 5.25%. Omitted when the rate is unavailable.',
          examples: [525],
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'BorrowPositionDebt' })

export type BorrowPositionDebt = z.infer<typeof BorrowPositionDebtSchema>

export const BorrowPositionHealthStatusSchema = z
  .enum(['no_debt', 'healthy', 'undercollateralized'])
  .meta({
    description:
      'The aggregate health of a borrow position.\n\n- `no_debt`: the position has no outstanding debt.\n- `healthy`: the position has debt and is above its liquidation threshold.\n- `undercollateralized`: the position is at or below its liquidation threshold and may be eligible for liquidation.',
    examples: ['healthy'],
  })
  .meta({ ref: 'BorrowPositionHealthStatus' })

export type BorrowPositionHealthStatus = z.infer<typeof BorrowPositionHealthStatusSchema>

export const MorphoBlueOnchainStateSchema = z
  .object({
    type: BorrowProductProtocolSchema.meta({
      description: 'The protocol type, used to discriminate the onchain state schema.',
    }),
    collateral: z
      .array(BorrowPositionAssetAmountSchema)
      .meta({ description: 'The non-zero collateral balances securing the position.' }),
    debt: z
      .array(BorrowPositionDebtSchema)
      .meta({ description: 'The non-zero debt balances owed by the position.' }),
    healthFactor: z
      .string()
      .meta({
        description:
          "The position's liquidation headroom as a decimal string, where `1.0` is the liquidation boundary and higher is safer. For example, `1.79` means the position's weighted collateral is 1.79x its debt. Omitted when the position has no debt.",
        examples: ['1.79'],
      })
      .exactOptional(),
    currentLtvBps: z
      .int()
      .min(0)
      .meta({
        description:
          "The position's current loan-to-value, expressed in basis points. For example, `5000` represents a current LTV of 50%. Omitted when the position has no debt.",
        examples: [5000],
      })
      .exactOptional(),
    liquidationThresholdBps: z
      .int()
      .min(0)
      .max(10000)
      .meta({
        description:
          'The loan-to-value at which the position becomes eligible for liquidation, expressed in basis points. For example, `8250` represents 82.5%. Omitted when the position has no debt.',
        examples: [8250],
      })
      .exactOptional(),
    healthStatus: BorrowPositionHealthStatusSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'MorphoBlueOnchainState' })

export type MorphoBlueOnchainState = z.infer<typeof MorphoBlueOnchainStateSchema>

export const BorrowPositionOnchainStateSchema = z
  .xor([z.intersection(MorphoBlueOnchainStateSchema, z.object({ type: z.literal('morpho_blue') }))])
  .meta({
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
  })
  .meta({ ref: 'BorrowPositionOnchainState' })

export type BorrowPositionOnchainState = z.infer<typeof BorrowPositionOnchainStateSchema>

export const BorrowPositionSchema = z
  .object({
    borrowProductId: BorrowProductIdSchema,
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The smart account address that owns the borrow position.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    network: BorrowProductNetworkSchema,
    snapshot: BorrowProductSnapshotSchema,
    onchainState: BorrowPositionOnchainStateSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'BorrowPosition' })

export type BorrowPosition = z.infer<typeof BorrowPositionSchema>

export const CreateBorrowPositionRequestSchema = z
  .object({
    borrowProductId: BorrowProductIdSchema,
    collateralAmount: PositiveDecimalSchema.meta({
      description:
        'The amount of collateral to post, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).',
      examples: ['1'],
    }),
    loanAmount: PositiveDecimalSchema.meta({
      description:
        'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).',
      examples: ['100'],
    }),
    walletSecretId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    useCdpPaymaster: z
      .boolean()
      .meta({
        description:
          'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
        examples: [false],
      }),
    paymasterUrl: UrlSchema.meta({
      description:
        'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
      examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
    }).exactOptional(),
    paymasterContext: PaymasterContextSchema.meta({
      description:
        'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateBorrowPositionRequest' })

export type CreateBorrowPositionRequest = z.infer<typeof CreateBorrowPositionRequestSchema>

export const AdjustBorrowPositionRequestSchema = z
  .object({
    borrowProductId: BorrowProductIdSchema,
    addCollateralAmount: PositiveDecimalSchema.meta({
      description:
        'The amount of collateral to add to the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC). Must not be combined with `removeCollateralAmount` or `repayLoanAmount`.',
      examples: ['1'],
    }).exactOptional(),
    removeCollateralAmount: PositiveDecimalSchema.meta({
      description:
        'The amount of collateral to withdraw from the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).  Must not be combined with `addCollateralAmount` or `borrowLoanAmount`.',
      examples: ['1'],
    }).exactOptional(),
    repayLoanAmount: PositiveDecimalSchema.meta({
      description:
        'The amount of the loan token to repay, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `borrowLoanAmount` or `addCollateralAmount`.',
      examples: ['100'],
    }).exactOptional(),
    borrowLoanAmount: PositiveDecimalSchema.meta({
      description:
        'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `repayLoanAmount` or `removeCollateralAmount`.',
      examples: ['100'],
    }).exactOptional(),
    walletSecretId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    useCdpPaymaster: z
      .boolean()
      .meta({
        description:
          'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
        examples: [false],
      }),
    paymasterUrl: UrlSchema.meta({
      description:
        'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
      examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
    }).exactOptional(),
    paymasterContext: PaymasterContextSchema.meta({
      description:
        'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'AdjustBorrowPositionRequest' })

export type AdjustBorrowPositionRequest = z.infer<typeof AdjustBorrowPositionRequestSchema>

export const CloseBorrowPositionRequestSchema = z
  .object({
    borrowProductId: BorrowProductIdSchema,
    walletSecretId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({
        description:
          'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
        examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
      }),
    useCdpPaymaster: z
      .boolean()
      .meta({
        description:
          'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
        examples: [false],
      }),
    paymasterUrl: UrlSchema.meta({
      description:
        'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
      examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
    }).exactOptional(),
    paymasterContext: PaymasterContextSchema.meta({
      description:
        'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CloseBorrowPositionRequest' })

export type CloseBorrowPositionRequest = z.infer<typeof CloseBorrowPositionRequestSchema>

export const VaultDepositUseCdpPaymasterSchema = z
  .boolean()
  .meta({
    description:
      'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to deposit without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
    examples: [true],
  })
  .meta({ ref: 'VaultDepositUseCdpPaymaster' })

export type VaultDepositUseCdpPaymaster = z.infer<typeof VaultDepositUseCdpPaymasterSchema>

export const VaultDepositPaymasterUrlSchema = UrlSchema.meta({
  description:
    "Optional custom Paymaster URL to use for gas sponsorship. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
  examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
}).meta({ ref: 'VaultDepositPaymasterUrl' })

export type VaultDepositPaymasterUrl = z.infer<typeof VaultDepositPaymasterUrlSchema>

export const SmartAccountVaultDepositRequestSchema = z
  .intersection(
    VaultDepositRequestSchema,
    z
      .object({
        useCdpPaymaster: VaultDepositUseCdpPaymasterSchema.exactOptional(),
        paymasterUrl: VaultDepositPaymasterUrlSchema.exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      })
      .meta({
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
      }),
  )
  .meta({ ref: 'SmartAccountVaultDepositRequest' })

export type SmartAccountVaultDepositRequest = z.infer<typeof SmartAccountVaultDepositRequestSchema>

export const SmartAccountVaultDepositResponseSchema = z
  .object({
    userOpHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The hash of the user operation executing the deposit, as a 0x-prefixed hex string.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
  })
  .meta({ description: 'The result of a vault deposit from an EVM Smart Account after broadcast.' })
  .meta({ ref: 'SmartAccountVaultDepositResponse' })

export type SmartAccountVaultDepositResponse = z.infer<
  typeof SmartAccountVaultDepositResponseSchema
>

export const VaultWithdrawUseCdpPaymasterSchema = z
  .boolean()
  .meta({
    description:
      'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to withdraw without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
    examples: [true],
  })
  .meta({ ref: 'VaultWithdrawUseCdpPaymaster' })

export type VaultWithdrawUseCdpPaymaster = z.infer<typeof VaultWithdrawUseCdpPaymasterSchema>

export const VaultWithdrawPaymasterUrlSchema = UrlSchema.meta({
  description:
    "Optional custom Paymaster URL to use for gas sponsorship. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
  examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
}).meta({ ref: 'VaultWithdrawPaymasterUrl' })

export type VaultWithdrawPaymasterUrl = z.infer<typeof VaultWithdrawPaymasterUrlSchema>

export const SmartAccountVaultWithdrawRequestSchema = z
  .intersection(
    VaultWithdrawRequestSchema,
    z
      .object({
        useCdpPaymaster: VaultWithdrawUseCdpPaymasterSchema.exactOptional(),
        paymasterUrl: VaultWithdrawPaymasterUrlSchema.exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      })
      .meta({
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
      }),
  )
  .meta({ ref: 'SmartAccountVaultWithdrawRequest' })

export type SmartAccountVaultWithdrawRequest = z.infer<
  typeof SmartAccountVaultWithdrawRequestSchema
>

export const SmartAccountVaultWithdrawResponseSchema = z
  .object({
    userOpHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The hash of the user operation executing the withdrawal, as a 0x-prefixed hex string.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
  })
  .meta({
    description: 'The result of a vault withdrawal from an EVM Smart Account after broadcast.',
  })
  .meta({ ref: 'SmartAccountVaultWithdrawResponse' })

export type SmartAccountVaultWithdrawResponse = z.infer<
  typeof SmartAccountVaultWithdrawResponseSchema
>

export const X402VersionSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'The version of the x402 protocol.', examples: [2] })
  .meta({ ref: 'X402Version' })

export type X402Version = z.infer<typeof X402VersionSchema>

export const X402V2NetworkSchema = z
  .enum([
    'eip155:8453',
    'eip155:84532',
    'eip155:137',
    'eip155:42161',
    'eip155:143',
    'eip155:480',
    'eip155:4801',
    'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
    'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
  ])
  .meta({
    description:
      'The x402 v2 network identifier in CAIP-2 format. x402 v2 identifies networks by their CAIP-2 chain ID (e.g. `eip155:<chainId>` for EVM networks, `solana:<genesisHash>` for Solana). Supported networks: Base, Polygon, Arbitrum One, World Chain (EVM), Monad (EVM), and Solana.',
    examples: ['eip155:8453'],
  })
  .meta({ ref: 'X402V2Network' })

export type X402V2Network = z.infer<typeof X402V2NetworkSchema>

export const X402V2PaymentRequirementsSchema = z
  .object({
    scheme: z
      .enum(['exact', 'upto', 'batch-settlement'])
      .meta({
        description:
          'The scheme of the payment protocol to use.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
        examples: ['exact'],
      }),
    network: X402V2NetworkSchema.meta({
      description: 'The network of the blockchain to send payment on in CAIP-2 format.',
      examples: ['eip155:8453'],
    }),
    asset: BlockchainAddressSchema.meta({
      description:
        'The asset to pay with.\n\nFor EVM networks, the asset will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the asset will be a base58-encoded Solana address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    amount: z
      .string()
      .meta({
        description: 'The amount to pay for the resource in atomic units of the payment asset.',
        examples: ['1000000'],
      }),
    payTo: BlockchainAddressSchema.meta({
      description:
        'The destination to pay value to.\n\nFor EVM networks, payTo will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, payTo will be a base58-encoded Solana address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    maxTimeoutSeconds: z
      .int()
      .meta({
        description: 'The maximum time in seconds for the resource server to respond.',
        examples: [10],
      }),
    extra: z
      .any()
      .meta({
        description: 'The optional additional scheme-specific payment info.',
        examples: [{ name: 'USDC', version: '2' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The x402 v2 payment requirements. Uses CAIP-2 network identifiers and supports `exact`, `upto`, and `batch-settlement` schemes. Carries only the payment fields (no resource metadata — that is in the enclosing `x402V2PaymentPayload.resource`).',
  })
  .meta({ ref: 'x402V2PaymentRequirements' })

export type X402V2PaymentRequirements = z.infer<typeof X402V2PaymentRequirementsSchema>

export const X402V1NetworkSchema = z
  .enum(['base', 'base-sepolia', 'solana', 'solana-devnet'])
  .meta({
    description:
      'The x402 v1 network identifier. x402 v1 uses human-readable network names. Supported networks: Base mainnet and testnet, Solana mainnet and devnet.',
    examples: ['base'],
  })
  .meta({ ref: 'X402V1Network' })

export type X402V1Network = z.infer<typeof X402V1NetworkSchema>

export const DescriptionSchema = z
  .string()
  .min(0)
  .max(500)
  .meta({
    description: 'A human-readable description.',
    examples: ['A description of the resource.'],
  })
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const X402V1PaymentRequirementsSchema = z
  .object({
    scheme: z
      .literal('exact')
      .meta({
        description:
          'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
        examples: ['exact'],
      }),
    network: X402V1NetworkSchema.meta({
      description: 'The network of the blockchain to send payment on.',
      examples: ['base'],
    }),
    maxAmountRequired: z
      .string()
      .meta({
        description:
          'The maximum amount required to pay for the resource in atomic units of the payment asset.',
        examples: ['1000000'],
      }),
    resource: z
      .string()
      .meta({
        description: 'The URL of the resource to pay for.',
        examples: ['https://api.example.com/premium/resource/123'],
      }),
    description: DescriptionSchema.meta({
      description: 'A human-readable description of the resource.',
      examples: ['Premium API access for data analysis'],
    }),
    mimeType: z
      .string()
      .meta({
        description: 'The MIME type of the resource response.',
        examples: ['application/json'],
      }),
    outputSchema: z
      .any()
      .meta({
        description: 'The optional JSON schema describing the resource output.',
        examples: [{ data: 'string' }],
      })
      .exactOptional(),
    payTo: BlockchainAddressSchema.meta({
      description:
        'The destination to pay value to.\n\nFor EVM networks, payTo will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, payTo will be a base58-encoded Solana address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    maxTimeoutSeconds: z
      .int()
      .meta({
        description: 'The maximum time in seconds for the resource server to respond.',
        examples: [10],
      }),
    asset: BlockchainAddressSchema.meta({
      description:
        'The asset to pay with.\n\nFor EVM networks, the asset will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the asset will be a base58-encoded Solana address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    extra: z
      .any()
      .meta({
        description: 'The optional additional scheme-specific payment info.',
        examples: [{ gasLimit: '1000000' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The x402 v1 payment requirements. Uses human-readable network names, and carries resource metadata (`resource`, `description`, `mimeType`) alongside the payment fields. The only supported scheme is `exact`.',
  })
  .meta({ ref: 'x402V1PaymentRequirements' })

export type X402V1PaymentRequirements = z.infer<typeof X402V1PaymentRequirementsSchema>

export const X402PaymentRequirementsSchema = z
  .xor([X402V2PaymentRequirementsSchema, X402V1PaymentRequirementsSchema])
  .meta({
    description:
      "The x402 protocol payment requirements that the resource server expects the client's payment payload to meet.",
  })
  .meta({ ref: 'x402PaymentRequirements' })

export type X402PaymentRequirements = z.infer<typeof X402PaymentRequirementsSchema>

export const X402ResourceInfoSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'The URL of the resource.',
        examples: ['https://api.example.com/premium/resource/123'],
      })
      .exactOptional(),
    description: DescriptionSchema.meta({
      description: 'A human-readable description of the resource.',
      examples: ['Premium API access for data analysis'],
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description: 'The MIME type of the resource response.',
        examples: ['application/json'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the resource being accessed in x402 protocol.' })
  .meta({ ref: 'x402ResourceInfo' })

export type X402ResourceInfo = z.infer<typeof X402ResourceInfoSchema>

export const X402PaymentRequiredSchema = z
  .object({
    x402Version: X402VersionSchema.meta({
      description: 'The x402 protocol version.',
      examples: [2],
    }),
    accepts: z
      .array(X402PaymentRequirementsSchema)
      .min(1)
      .max(16)
      .meta({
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
    resource: X402ResourceInfoSchema.meta({
      description: 'Optional metadata about the resource being paid for.',
      examples: [
        {
          url: 'https://api.example.com/premium/resource/123',
          description: 'Premium API access for data analysis.',
          mimeType: 'application/json',
        },
      ],
    }).exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'An optional error message from the resource server describing why payment is required.',
        examples: ['PAYMENT-SIGNATURE header is required'],
      })
      .exactOptional(),
    extensions: z
      .any()
      .meta({
        description:
          'Optional protocol extensions. Unknown keys are forwarded as-is into the signed payment payload.',
        examples: [{}],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The x402 protocol payment required response body, returned by a resource server when a request lacks valid payment. Contains the accepted payment options, optional resource metadata, and an optional error message from the resource server.',
  })
  .meta({ ref: 'x402PaymentRequired' })

export type X402PaymentRequired = z.infer<typeof X402PaymentRequiredSchema>

export const X402ExactEvmPayloadSchema = z
  .object({
    signature: z
      .string()
      .regex(/^0x[0-9a-fA-F]{130,}$/)
      .meta({
        description:
          'The EIP-712 hex-encoded signature of the ERC-3009 authorization message. Smart account signatures may be longer than 65 bytes.',
        examples: [
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        ],
      }),
    authorization: z
      .object({
        from: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        to: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed, checksum EVM address of the recipient of the payment.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        value: z
          .string()
          .meta({
            description: 'The value of the payment, in atomic units of the payment asset.',
            examples: ['1000000000000000000'],
          }),
        validAfter: z
          .string()
          .meta({
            description: 'The unix timestamp after which the payment is valid.',
            examples: ['1716150000'],
          }),
        validBefore: z
          .string()
          .meta({
            description: 'The unix timestamp before which the payment is valid.',
            examples: ['1716150000'],
          }),
        nonce: z
          .string()
          .regex(/^0x[0-9a-fA-F]{64}$/)
          .meta({
            description: 'The hex-encoded nonce of the payment (bytes32).',
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
      })
      .meta({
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
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402ExactEvmPayload' })

export type X402ExactEvmPayload = z.infer<typeof X402ExactEvmPayloadSchema>

export const X402ExactEvmPermit2PayloadSchema = z
  .object({
    signature: z
      .string()
      .regex(/^0x[0-9a-fA-F]{130,}$/)
      .meta({
        description:
          'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
        examples: [
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        ],
      }),
    permit2Authorization: z
      .object({
        from: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        permitted: z
          .object({
            token: z
              .string()
              .regex(/^0x[0-9a-fA-F]{40}$/)
              .meta({
                description: 'The 0x-prefixed, checksum EVM address of the token to transfer.',
                examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
              }),
            amount: z
              .string()
              .meta({
                description: 'The amount to transfer in atomic units.',
                examples: ['1000000'],
              }),
          })
          .meta({ description: 'The token permissions for the transfer.' }),
        spender: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              'The 0x-prefixed, checksum EVM address of the spender (x402 Permit2 proxy contract).',
            examples: ['0x4020615294c913F045dc10f0a5cdEbd86c280001'],
          }),
        nonce: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'The Permit2 nonce as a decimal string (uint256).',
            examples: ['12345678901234567890'],
          }),
        deadline: z
          .string()
          .meta({
            description: 'The unix timestamp before which the permit is valid.',
            examples: ['1716150000'],
          }),
        witness: z
          .strictObject({
            to: z
              .string()
              .regex(/^0x[0-9a-fA-F]{40}$/)
              .meta({
                description: 'The 0x-prefixed, checksum EVM address of the recipient.',
                examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
              }),
            validAfter: z
              .string()
              .meta({
                description: 'The unix timestamp after which the payment is valid.',
                examples: ['1716150000'],
              }),
            extra: z
              .string()
              .regex(/^0x[0-9a-fA-F]*$/)
              .meta({ description: 'Optional hex-encoded extra data.', examples: ['0x'] })
              .exactOptional(),
          })
          .meta({ description: 'The witness data containing payment details.' }),
      })
      .meta({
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
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402ExactEvmPermit2Payload' })

export type X402ExactEvmPermit2Payload = z.infer<typeof X402ExactEvmPermit2PayloadSchema>

export const X402ExactSolanaPayloadSchema = z
  .object({
    transaction: z
      .string()
      .meta({
        description: 'The base64-encoded Solana transaction.',
        examples: [
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
        ],
      }),
  })
  .meta({
    description:
      'The x402 protocol exact scheme payload for Solana networks. For more details, please see [Solana Exact Scheme Details](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_svm.md).',
    examples: [
      {
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  })
  .meta({ ref: 'x402ExactSolanaPayload' })

export type X402ExactSolanaPayload = z.infer<typeof X402ExactSolanaPayloadSchema>

export const X402UptoEvmPermit2PayloadSchema = z
  .object({
    signature: z
      .string()
      .regex(/^0x[0-9a-fA-F]{130,}$/)
      .meta({
        description:
          'The EIP-712 hex-encoded signature of the Permit2 PermitWitnessTransferFrom message. Smart account signatures may be longer than 65 bytes.',
        examples: [
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        ],
      }),
    permit2Authorization: z
      .object({
        from: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed, checksum EVM address of the sender of the payment.',
            examples: ['0x857b06519E91e3A54538791bDbb0E22373e36b66'],
          }),
        permitted: z
          .object({
            token: z
              .string()
              .regex(/^0x[0-9a-fA-F]{40}$/)
              .meta({
                description: 'The 0x-prefixed, checksum EVM address of the token to transfer.',
                examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
              }),
            amount: z
              .string()
              .meta({
                description:
                  'The maximum amount the client authorizes to transfer in atomic units.',
                examples: ['5000000'],
              }),
          })
          .meta({ description: 'The token permissions for the transfer.' }),
        spender: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              'The 0x-prefixed, checksum EVM address of the spender (the x402 Upto Permit2 proxy contract).',
            examples: ['0x4020A4f3b7b90ccA423B9fabCc0CE57C6C240002'],
          }),
        nonce: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'The Permit2 nonce as a decimal string (uint256).',
            examples: ['12345678901234567890'],
          }),
        deadline: z
          .string()
          .meta({
            description: 'The unix timestamp before which the permit is valid.',
            examples: ['1740672154'],
          }),
        witness: z
          .object({
            to: z
              .string()
              .regex(/^0x[0-9a-fA-F]{40}$/)
              .meta({
                description: 'The 0x-prefixed, checksum EVM address of the recipient.',
                examples: ['0x209693Bc6afc0C5328bA36FaF03C514EF312287C'],
              }),
            facilitator: z
              .string()
              .regex(/^0x[0-9a-fA-F]{40}$/)
              .meta({
                description:
                  'The 0x-prefixed, checksum EVM address of the facilitator authorized to settle this payment. MUST match the `facilitatorAddress` advertised in the payment requirements `extra` field.',
                examples: ['0x1111111111111111111111111111111111111111'],
              }),
            validAfter: z
              .string()
              .meta({
                description: 'The unix timestamp after which the payment is valid.',
                examples: ['1740672089'],
              }),
          })
          .meta({
            description:
              'The witness data containing payment details. Includes a `facilitator` field to bind the authorization to a specific facilitator address.',
          }),
      })
      .meta({
        description:
          'The authorization data for the Permit2 PermitWitnessTransferFrom message. The `permitted.amount` is the maximum the client authorizes; the actual settled amount is decided by the resource server at settle time and MUST be less than or equal to it.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402UptoEvmPermit2Payload' })

export type X402UptoEvmPermit2Payload = z.infer<typeof X402UptoEvmPermit2PayloadSchema>

export const X402BatchSettlementChannelConfigSchema = z
  .object({
    payer: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed, checksum EVM address of the payer (channel funder).',
        examples: ['0x857b06519E91e3A54538791bDbb0E22373e36b66'],
      }),
    payerAuthorizer: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The 0x-prefixed, checksum EVM address authorized to sign vouchers on behalf of the payer.',
        examples: ['0x857b06519E91e3A54538791bDbb0E22373e36b66'],
      }),
    receiver: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The 0x-prefixed, checksum EVM address of the receiver (resource server / merchant).',
        examples: ['0x209693Bc6afc0C5328bA36FaF03C514EF312287C'],
      }),
    receiverAuthorizer: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The 0x-prefixed, checksum EVM address authorized to sign claim batches on behalf of the receiver (typically the facilitator).',
        examples: ['0x1111111111111111111111111111111111111111'],
      }),
    token: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed, checksum EVM address of the ERC-20 payment token.',
        examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
      }),
    withdrawDelay: z
      .int()
      .min(900)
      .max(2592000)
      .meta({
        description:
          'The non-cooperative withdraw delay in seconds. Must be between 900 (15 minutes) and 2,592,000 (30 days).',
        examples: [86400],
      }),
    salt: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'A 32-byte salt used to differentiate channels between the same payer/receiver pair.',
        examples: ['0x0000000000000000000000000000000000000000000000000000000000000001'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementChannelConfig' })

export type X402BatchSettlementChannelConfig = z.infer<
  typeof X402BatchSettlementChannelConfigSchema
>

export const X402BatchSettlementVoucherSchema = z
  .object({
    channelId: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description: "The 32-byte EIP-712 hash of the `channelConfig` for this voucher's channel.",
        examples: ['0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'],
      }),
    maxClaimableAmount: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'The cumulative maximum amount (uint128 as decimal string) the receiver is authorized to claim from this channel as of this voucher.',
        examples: ['5000000'],
      }),
    signature: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({
        description: 'The EIP-712 hex-encoded signature of the voucher by `payerAuthorizer`.',
        examples: [
          '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
        ],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementVoucher' })

export type X402BatchSettlementVoucher = z.infer<typeof X402BatchSettlementVoucherSchema>

export const X402BatchSettlementDepositPayloadSchema = z
  .object({
    type: z
      .literal('deposit')
      .meta({
        description:
          'The payload-type discriminator. Must be `"deposit"` for a channel-funding deposit payload.',
      }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
    deposit: z
      .object({
        amount: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'The deposit amount in atomic units of `channelConfig.token`.',
            examples: ['10000000'],
          }),
        authorization: z
          .object({
            erc3009Authorization: z
              .object({
                validAfter: z
                  .string()
                  .meta({
                    description: 'The unix timestamp after which the authorization is valid.',
                    examples: ['1716150000'],
                  }),
                validBefore: z
                  .string()
                  .meta({
                    description: 'The unix timestamp before which the authorization is valid.',
                    examples: ['1716160000'],
                  }),
                salt: z
                  .string()
                  .regex(/^0x[0-9a-fA-F]{64}$/)
                  .meta({
                    description: 'The 32-byte ERC-3009 nonce/salt for replay protection.',
                    examples: [
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                    ],
                  }),
                signature: z
                  .string()
                  .regex(/^0x[0-9a-fA-F]+$/)
                  .meta({
                    description: 'The EIP-712 hex-encoded signature of the ERC-3009 authorization.',
                    examples: [
                      '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
                    ],
                  }),
              })
              .meta({
                description:
                  'An ERC-3009 receiveWithAuthorization message authorizing the channel-funding transfer.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The asset-transfer authorization for the deposit. Currently only ERC-3009 is supported.',
          }),
      })
      .meta({
        description: 'The deposit amount and asset-transfer authorization that funds the channel.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementDepositPayload' })

export type X402BatchSettlementDepositPayload = z.infer<
  typeof X402BatchSettlementDepositPayloadSchema
>

export const X402BatchSettlementVoucherPayloadSchema = z
  .object({
    type: z
      .literal('voucher')
      .meta({
        description:
          'The payload-type discriminator. Must be `"voucher"` for a voucher-only payment against an already-funded channel.',
      }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementVoucherPayload' })

export type X402BatchSettlementVoucherPayload = z.infer<
  typeof X402BatchSettlementVoucherPayloadSchema
>

export const X402BatchSettlementClaimSchema = z
  .object({
    voucher: z
      .object({
        channel: X402BatchSettlementChannelConfigSchema,
        maxClaimableAmount: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'The cumulative maximum claimable amount (uint128 as decimal string) signed by the payer authorizer.',
            examples: ['5000000'],
          }),
      })
      .meta({
        description:
          'The voucher to claim, identified by the channel config it was signed against and its cumulative ceiling. Field shape mirrors the on-chain claim struct.',
      }),
    signature: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({ description: 'The voucher signature from `payerAuthorizer`.' }),
    totalClaimed: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'The cumulative amount already claimed from this channel as of this claim.',
        examples: ['3000000'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementClaim' })

export type X402BatchSettlementClaim = z.infer<typeof X402BatchSettlementClaimSchema>

export const X402BatchSettlementRefundPayloadSchema = z
  .object({
    type: z
      .literal('refund')
      .meta({
        description:
          'The payload-type discriminator. Must be `"refund"` for both the client-emitted and server-enriched shape.',
      }),
    channelConfig: X402BatchSettlementChannelConfigSchema,
    voucher: X402BatchSettlementVoucherSchema,
    amount: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'The refund amount in atomic units of `channelConfig.token`. Optional in the client-emitted shape (defaults to the full remaining channel balance). Required when the payload is enriched by a mediating server.',
        examples: ['1000000'],
      })
      .exactOptional(),
    refundNonce: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'The on-chain refund nonce for replay protection (uint256 as decimal string). Only present on the server-enriched shape.',
        examples: ['1'],
      })
      .exactOptional(),
    claims: z
      .array(X402BatchSettlementClaimSchema)
      .meta({
        description:
          'Voucher claims to include atomically with the refund. Only present on the server-enriched shape.',
      })
      .exactOptional(),
    refundAuthorizerSignature: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({
        description:
          'Optional EIP-712 signature from the receiver authorizer over the refund. When omitted, the facilitator auto-signs.',
      })
      .exactOptional(),
    claimAuthorizerSignature: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({
        description:
          'Optional EIP-712 signature from the receiver authorizer over the included claims. When omitted, the facilitator auto-signs.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementRefundPayload' })

export type X402BatchSettlementRefundPayload = z.infer<
  typeof X402BatchSettlementRefundPayloadSchema
>

export const X402BatchSettlementClaimPayloadSchema = z
  .object({
    type: z
      .literal('claim')
      .meta({
        description:
          'The payload-type discriminator. Must be `"claim"` for a server-to-facilitator on-chain claim batch request.',
      }),
    claims: z
      .array(X402BatchSettlementClaimSchema)
      .meta({
        description: 'The list of voucher claims to batch in a single on-chain `claim` call.',
      }),
    claimAuthorizerSignature: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({
        description:
          'Optional EIP-712 signature from the receiver authorizer over the claim batch. When omitted, the facilitator auto-signs.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'x402BatchSettlementClaimPayload' })

export type X402BatchSettlementClaimPayload = z.infer<typeof X402BatchSettlementClaimPayloadSchema>

export const X402BatchSettlementSettlePayloadSchema = z
  .object({
    type: z
      .literal('settle')
      .meta({
        description:
          'The payload-type discriminator. Must be `"settle"` for a server-to-facilitator request to move claimed funds to the receiver.',
      }),
    receiver: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed, checksum EVM address of the receiver to settle to.',
        examples: ['0x209693Bc6afc0C5328bA36FaF03C514EF312287C'],
      }),
    token: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed, checksum EVM address of the token to settle.',
        examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
      }),
  })
  .meta({
    description:
      'Server-to-facilitator request to transfer claimed funds for a `(receiver, token)` pair to the receiver wallet.',
    examples: [
      {
        type: 'settle',
        receiver: '0x209693Bc6afc0C5328bA36FaF03C514EF312287C',
        token: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
      },
    ],
  })
  .meta({ ref: 'x402BatchSettlementSettlePayload' })

export type X402BatchSettlementSettlePayload = z.infer<
  typeof X402BatchSettlementSettlePayloadSchema
>

export const X402BatchSettlementEvmPayloadSchema = z
  .xor([
    z.intersection(
      X402BatchSettlementDepositPayloadSchema,
      z.object({ type: z.literal('deposit') }),
    ),
    z.intersection(
      X402BatchSettlementVoucherPayloadSchema,
      z.object({ type: z.literal('voucher') }),
    ),
    z.intersection(X402BatchSettlementRefundPayloadSchema, z.object({ type: z.literal('refund') })),
    z.intersection(X402BatchSettlementClaimPayloadSchema, z.object({ type: z.literal('claim') })),
    z.intersection(X402BatchSettlementSettlePayloadSchema, z.object({ type: z.literal('settle') })),
  ])
  .meta({
    description:
      'The x402 protocol batch-settlement scheme payload for EVM networks. The `batch-settlement` scheme uses pre-funded payment channels with off-chain cumulative-ceiling vouchers, allowing servers to batch-claim accumulated value in a single on-chain transaction. The payload is a discriminated union on the `type` field with five variants:\n\n  - `deposit`: client-initiated channel funding via ERC-3009.\n  - `voucher`: client-side cumulative voucher against an already-funded channel.\n  - `refund`: cooperative refund request. The client emits a minimal shape (just channelConfig + voucher, with an optional `amount`); a mediating server enriches it with `amount`, `refundNonce`, and `claims` before forwarding to the facilitator. Authorizer signatures are optional — the facilitator auto-signs when absent.\n  - `claim`: server-to-facilitator request to batch on-chain voucher claims.\n  - `settle`: server-to-facilitator request to transfer claimed funds to the receiver.\n\nFor more details, see [batch-settlement specs](https://github.com/x402-foundation/x402/tree/main/specs/schemes/batch-settlement).',
  })
  .meta({ ref: 'x402BatchSettlementEvmPayload' })

export type X402BatchSettlementEvmPayload = z.infer<typeof X402BatchSettlementEvmPayloadSchema>

export const X402V2PaymentPayloadSchema = z
  .object({
    x402Version: X402VersionSchema.meta({
      description: 'The x402 protocol version. Must be `2` for this payload shape.',
    }),
    payload: z
      .xor([
        X402ExactEvmPayloadSchema,
        X402ExactEvmPermit2PayloadSchema,
        X402ExactSolanaPayloadSchema,
        X402UptoEvmPermit2PayloadSchema,
        X402BatchSettlementEvmPayloadSchema,
      ])
      .meta({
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
      }),
    accepted: X402V2PaymentRequirementsSchema,
    resource: X402ResourceInfoSchema.exactOptional(),
    extensions: z
      .any()
      .meta({
        description: 'Optional protocol extensions.',
        examples: [{ bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } }],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'x402V2PaymentPayload' })

export type X402V2PaymentPayload = z.infer<typeof X402V2PaymentPayloadSchema>

export const X402V1PaymentPayloadSchema = z
  .object({
    x402Version: X402VersionSchema.meta({
      description: 'The x402 protocol version. Must be `1` for this payload shape.',
    }),
    scheme: z
      .literal('exact')
      .meta({
        description:
          'The scheme of the payment protocol to use. Currently, the only supported scheme is `exact`.',
        examples: ['exact'],
      }),
    network: X402V1NetworkSchema.meta({
      description: 'The network of the blockchain to send payment on.',
      examples: ['base'],
    }),
    payload: z
      .xor([
        X402ExactEvmPayloadSchema,
        X402ExactEvmPermit2PayloadSchema,
        X402ExactSolanaPayloadSchema,
      ])
      .meta({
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
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402V1PaymentPayload' })

export type X402V1PaymentPayload = z.infer<typeof X402V1PaymentPayloadSchema>

export const X402PaymentPayloadSchema = z
  .xor([X402V2PaymentPayloadSchema, X402V1PaymentPayloadSchema])
  .meta({
    description:
      'The x402 protocol payment payload that the client attaches to x402-paid API requests to the resource server in the PAYMENT-SIGNATURE header.\nFor EVM networks, smart account signatures can be longer than 65 bytes.',
  })
  .meta({ ref: 'x402PaymentPayload' })

export type X402PaymentPayload = z.infer<typeof X402PaymentPayloadSchema>

export const EvmAccountSchema = z
  .object({
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed, checksum EVM address.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    name: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
      .meta({
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all EVM accounts in the developer's CDP Project.",
        examples: ['my-account'],
      })
      .exactOptional(),
    policies: z
      .array(
        z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      )
      .meta({
        description:
          'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
        examples: [['123e4567-e89b-12d3-a456-426614174000']],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the account was created.',
        examples: ['2025-03-25T12:00:00Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the account was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EvmAccount' })

export type EvmAccount = z.infer<typeof EvmAccountSchema>

export const EvmEip7702DelegationOperationSchema = z
  .object({
    delegationOperationId: z
      .uuid()
      .meta({
        description: 'The unique identifier for the delegation operation.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    status: z
      .enum(['UNSPECIFIED', 'PENDING', 'SUBMITTED', 'COMPLETED', 'FAILED'])
      .meta({
        description:
          'The current status of the delegation operation.\nUNSPECIFIED means the status has not been set. PENDING means the operation has been created but not yet submitted. SUBMITTED means the operation has been submitted to the network. COMPLETED means the operation has completed successfully. FAILED means the operation has failed.',
        examples: ['COMPLETED'],
      }),
    transactionHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The hash of the delegation transaction, if available. Present once the transaction has been submitted to the network.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      })
      .exactOptional(),
    network: EvmEip7702DelegationNetworkSchema,
    delegateAddress: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The address the account has delegated to, if any. Only present when the account has an active delegation.',
        examples: ['0x7702cb554e6bFb442cb743A7dF23154544a7176C'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The status of an EIP-7702 delegation operation.' })
  .meta({ ref: 'EvmEip7702DelegationOperation' })

export type EvmEip7702DelegationOperation = z.infer<typeof EvmEip7702DelegationOperationSchema>

export const EvmSmartAccountSchema = z
  .object({
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed, checksum address of the Smart Account.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    owners: z
      .array(z.string().regex(/^0x[0-9a-fA-F]{40}$/))
      .meta({
        description:
          'Today, only a single owner can be set for a Smart Account, but this is an array to allow having multiple owners in the future. The address is a 0x-prefixed, checksum address.',
        examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
      }),
    name: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
      .meta({
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Smart Accounts in the developer's CDP Project.",
        examples: ['my-smart-account'],
      })
      .exactOptional(),
    policies: z
      .array(
        z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      )
      .meta({
        description:
          'The list of policy IDs that apply to the smart account. This will include both the project-level policy and the account-level policy, if one exists.',
        examples: [['123e4567-e89b-12d3-a456-426614174000']],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the account was created.',
        examples: ['2025-03-25T12:00:00Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the account was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EvmSmartAccount' })

export type EvmSmartAccount = z.infer<typeof EvmSmartAccountSchema>

export const SpendPermissionNetworkSchema = z
  .enum([
    'base',
    'base-sepolia',
    'ethereum',
    'ethereum-sepolia',
    'optimism',
    'arbitrum',
    'avalanche',
    'polygon',
  ])
  .meta({ description: 'The network the spend permission is on.', examples: ['base'] })
  .meta({ ref: 'SpendPermissionNetwork' })

export type SpendPermissionNetwork = z.infer<typeof SpendPermissionNetworkSchema>

export const CreateSpendPermissionRequestSchema = z
  .object({
    network: SpendPermissionNetworkSchema,
    spender: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description:
          "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
        examples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'],
      }),
    token: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description:
          'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
        examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
      }),
    allowance: z
      .string()
      .meta({
        description:
          'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
        examples: ['1000000000000000000'],
      }),
    period: z
      .string()
      .meta({
        description: 'Time duration for resetting used allowance on a recurring basis (seconds).',
        examples: ['86400'],
      }),
    start: z
      .string()
      .meta({
        description: 'The start time for this spend permission, in Unix seconds.',
        examples: ['0'],
      }),
    end: z
      .string()
      .meta({
        description: 'The expiration time for this spend permission, in Unix seconds.',
        examples: ['281474976710655'],
      }),
    salt: z
      .string()
      .meta({
        description:
          'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
        examples: ['95959551014433038874972658238091428449162862973207257628575040053304171156143'],
      })
      .exactOptional(),
    extraData: z
      .string()
      .meta({ description: 'Arbitrary data to include in the permission.', examples: ['0x'] })
      .exactOptional(),
    paymasterUrl: UrlSchema.meta({
      description: 'The paymaster URL of the spend permission.',
      examples: ['https://paymaster.cdp.coinbase.com'],
    }).exactOptional(),
  })
  .meta({ description: 'Request parameters for creating a Spend Permission.' })
  .meta({ ref: 'CreateSpendPermissionRequest' })

export type CreateSpendPermissionRequest = z.infer<typeof CreateSpendPermissionRequestSchema>

export const SpendPermissionSchema = z
  .object({
    account: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: 'Smart account this spend permission is valid for.',
        examples: ['0xd53Ee96438383Bb1eff07958D110B81363E9Ab47'],
      }),
    spender: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: "Entity that can spend account's tokens.",
        examples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'],
      }),
    token: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: 'Token address (ERC-7528 native token address or ERC-20 contract).',
        examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
      }),
    allowance: z
      .string()
      .meta({
        description:
          'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
        examples: ['1000000000000000000'],
      }),
    period: z
      .string()
      .meta({
        description: 'Time duration for resetting used allowance on a recurring basis (seconds).',
        examples: ['86400'],
      }),
    start: z
      .string()
      .meta({
        description: 'The start time for this spend permission, in Unix seconds.',
        examples: ['0'],
      }),
    end: z
      .string()
      .meta({
        description: 'The expiration time for this spend permission, in Unix seconds.',
        examples: ['281474976710655'],
      }),
    salt: z
      .string()
      .meta({
        description:
          'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
        examples: ['0'],
      }),
    extraData: z
      .string()
      .meta({ description: 'Arbitrary data to include in the permission.', examples: ['0x'] }),
  })
  .meta({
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
  })
  .meta({ ref: 'SpendPermission' })

export type SpendPermission = z.infer<typeof SpendPermissionSchema>

export const SpendPermissionResponseObjectSchema = z
  .object({
    permission: SpendPermissionSchema,
    permissionHash: z
      .string()
      .meta({
        description: 'Unique hash identifier for this permission.',
        examples: ['0x62bc94756bb6221a7913beab6024171fc60d3380fdc06759bfac76e8ccb3f63d'],
      }),
    revoked: z
      .boolean()
      .meta({ description: 'Whether this permission has been revoked.', examples: [false] }),
    revokedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp when the permission was revoked (if applicable).',
        examples: ['2025-03-25T12:00:00Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp when the permission was created.',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    network: SpendPermissionNetworkSchema,
  })
  .meta({ ref: 'SpendPermissionResponseObject' })

export type SpendPermissionResponseObject = z.infer<typeof SpendPermissionResponseObjectSchema>

export const RevokeSpendPermissionRequestSchema = z
  .object({
    network: SpendPermissionNetworkSchema,
    permissionHash: z
      .string()
      .meta({
        description: 'The hash of the spend permission to revoke.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    paymasterUrl: UrlSchema.meta({
      description: 'The paymaster URL of the spend permission.',
      examples: ['https://paymaster.cdp.coinbase.com'],
    }).exactOptional(),
  })
  .meta({ description: 'Request parameters for revoking a Spend Permission.' })
  .meta({ ref: 'RevokeSpendPermissionRequest' })

export type RevokeSpendPermissionRequest = z.infer<typeof RevokeSpendPermissionRequestSchema>

export const CatalogVaultIdSchema = z
  .string()
  .regex(/^cv_[a-f0-9-]{36}$/)
  .meta({
    description:
      'The globally unique ID of the catalog vault, which is a UUID prefixed with the string `cv_`.',
    examples: ['cv_019ee022-3586-7473-8354-b2c32c18221a'],
  })
  .meta({ ref: 'CatalogVaultId' })

export type CatalogVaultId = z.infer<typeof CatalogVaultIdSchema>

export const VaultStatusSchema = z
  .enum(['pending', 'active', 'failed'])
  .meta({
    description:
      'The lifecycle status of the vault. A vault is `pending` from creation until its deployment user operation succeeds onchain, then `active`. If the deployment user operation fails onchain, then the status is `failed`.',
    examples: ['pending'],
  })
  .meta({ ref: 'VaultStatus' })

export type VaultStatus = z.infer<typeof VaultStatusSchema>

export const ApyMetricsSchema = z
  .object({
    apyBps: z
      .int()
      .meta({
        description:
          'The trailing 30-day net APY, in basis points, after fees. It includes incentive rewards as well as base yield. For example, `590` equates to 5.9%. Only present once sufficient history has been observed.',
        examples: [590],
      })
      .exactOptional(),
    apyUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time the APY metrics were last updated, in RFC 3339 format. Only present when `apyBps` is present.',
        examples: ['2026-09-22T00:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The trailing 30-day net APY of a lend resource, along with the timestamp of observation.',
  })
  .meta({ ref: 'ApyMetrics' })

export type ApyMetrics = z.infer<typeof ApyMetricsSchema>

export const VaultMetricsSchema = z
  .intersection(
    ApyMetricsSchema,
    z.object({
      tvl: NonNegativeDecimalSchema.meta({
        description:
          'The total value locked in the vault, equivalent to the amount of funds deposited. It is expressed as a decimal string in standard unit denomination of the underlying asset. For example, `1000` equates to 1000 USDC. Only present once a TVL snapshot has been observed for the vault.',
        examples: ['1000'],
      }).exactOptional(),
      tvlUpdatedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time the TVL metrics were last updated, in RFC 3339 format. Only present when `tvl` is present.',
          examples: ['2026-09-22T00:00:00Z'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The current performance metrics of a vault.' })
  .meta({ ref: 'VaultMetrics' })

export type VaultMetrics = z.infer<typeof VaultMetricsSchema>

export const VaultSchema = z
  .object({
    vaultId: VaultIdSchema,
    address: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description:
          'The 0x-prefixed onchain address of the vault. The address is deterministic and known at creation; the vault deploys at this address once the deployment user operation is included onchain.',
        examples: ['0x15966F1582CAEFB56CDB4Fba1dC622E41F2Ad33D'],
      }),
    catalogVaultId: CatalogVaultIdSchema,
    performanceFeeBps: z
      .int()
      .min(0)
      .max(5000)
      .meta({
        description:
          'Your performance fee, in basis points. CDP charges an additional fee equal to currently 10% (1000 bps) of your fee. The fee applies to base yield only and does not apply to incentive rewards. `metrics.apyBps` includes those rewards.',
        examples: [2000],
      }),
    feeRecipientAddress: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: "The 0x-prefixed address that receives the vault's performance fees.",
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      }),
    network: LendNetworkSchema,
    status: VaultStatusSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the vault was created, in RFC 3339 format.',
        examples: ['2026-09-15T15:39:37Z'],
      }),
    underlyingAsset: AssetSchema.meta({
      description: "The symbol of the vault's underlying asset.",
      examples: ['usdc'],
    }),
    metrics: VaultMetricsSchema.meta({
      description:
        "The vault's current metrics. Only present once at least one metrics snapshot has been observed for the vault.",
      examples: [
        {
          apyBps: 590,
          apyUpdatedAt: '2026-09-22T00:00:00Z',
          tvl: '1000',
          tvlUpdatedAt: '2026-09-22T00:00:00Z',
        },
      ],
    }).exactOptional(),
  })
  .meta({ description: 'A vault created on top of a catalog vault.' })
  .meta({ ref: 'Vault' })

export type Vault = z.infer<typeof VaultSchema>

export const VaultRedeemFeesRequestSchema = z
  .object({
    vaultId: VaultIdSchema,
    maxSlippageBps: z
      .int()
      .min(0)
      .max(9999)
      .meta({
        description:
          'The maximum share-price movement tolerated between calldata construction and onchain execution, in basis points. Defaults to 100 bps (1%) when omitted.',
        examples: [100],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fields shared by vault fee redemption requests. Composed into `EoaVaultRedeemFeesRequest` and `SmartAccountVaultRedeemFeesRequest`, which add their account-specific fields on top.',
  })
  .meta({ ref: 'VaultRedeemFeesRequest' })

export type VaultRedeemFeesRequest = z.infer<typeof VaultRedeemFeesRequestSchema>

export const EoaVaultRedeemFeesRequestSchema = z
  .intersection(
    VaultRedeemFeesRequestSchema,
    z
      .object({})
      .meta({
        description:
          "A request to redeem the fee shares held by the vault's fee recipient EVM account for the vault's underlying asset (e.g. USDC). The account signs an EIP-2612 permit over its vault shares, and the share approval and redemption are executed in a single transaction.",
        examples: [{ vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', maxSlippageBps: 100 }],
      }),
  )
  .meta({ ref: 'EoaVaultRedeemFeesRequest' })

export type EoaVaultRedeemFeesRequest = z.infer<typeof EoaVaultRedeemFeesRequestSchema>

export const EoaVaultRedeemFeesResponseSchema = z
  .object({
    transactionHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          'The hash of the broadcast fee redemption transaction, as a 0x-prefixed hex string.',
        examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
      }),
  })
  .meta({
    description: 'The result of a vault fee redemption from an EVM account after broadcast.',
  })
  .meta({ ref: 'EoaVaultRedeemFeesResponse' })

export type EoaVaultRedeemFeesResponse = z.infer<typeof EoaVaultRedeemFeesResponseSchema>

export const SmartAccountVaultRedeemFeesRequestSchema = z
  .intersection(
    VaultRedeemFeesRequestSchema,
    z
      .object({
        useCdpPaymaster: z
          .boolean()
          .meta({
            description:
              'Whether to use CDP Paymaster to sponsor gas fees. When true, the user operation gas will be paid by the Paymaster, allowing the account to redeem fees without holding native gas tokens. Cannot be used together with `paymasterUrl`.',
            examples: [true],
          })
          .exactOptional(),
        paymasterUrl: UrlSchema.meta({
          description:
            "Optional custom Paymaster URL to use for gas sponsorship. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      })
      .meta({
        description:
          "A request to redeem the fee shares held by the vault's fee recipient EVM Smart Account for the vault's underlying asset (e.g. USDC). The share approval and redemption are batched into a single user operation.",
        examples: [
          { vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', useCdpPaymaster: true },
        ],
      }),
  )
  .meta({ ref: 'SmartAccountVaultRedeemFeesRequest' })

export type SmartAccountVaultRedeemFeesRequest = z.infer<
  typeof SmartAccountVaultRedeemFeesRequestSchema
>

export const SmartAccountVaultRedeemFeesResponseSchema = z
  .object({
    userOpHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({
        description:
          "The hash of the user operation executing the fee redemption, as a 0x-prefixed hex string. Poll `getUserOperation` for the operation's status.",
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
  })
  .meta({
    description: 'The result of a vault fee redemption from an EVM Smart Account after broadcast.',
  })
  .meta({ ref: 'SmartAccountVaultRedeemFeesResponse' })

export type SmartAccountVaultRedeemFeesResponse = z.infer<
  typeof SmartAccountVaultRedeemFeesResponseSchema
>

export const DepositToVaultBaseRequestSchema = z
  .object({
    vaultId: VaultIdSchema.exactOptional(),
    amount: VaultDepositAmountSchema.exactOptional(),
    receiver: VaultDepositReceiverSchema.exactOptional(),
  })
  .meta({
    description:
      'Fields shared by the API-key requests that deposit into a vault from an EVM account or an EVM Smart Account. Composed into `DepositToVaultWithEvmAccountRequest` and `DepositToVaultWithEvmSmartAccountRequest`.',
  })
  .meta({ ref: 'DepositToVaultBaseRequest' })

export type DepositToVaultBaseRequest = z.infer<typeof DepositToVaultBaseRequestSchema>

export const DepositToVaultWithEvmAccountRequestSchema = z
  .intersection(
    DepositToVaultBaseRequestSchema,
    z
      .object({ maxSlippageBps: VaultDepositMaxSlippageBpsSchema.exactOptional() })
      .meta({
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM account. The account signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.",
        examples: [{ vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', amount: '25.50' }],
      }),
  )
  .meta({ ref: 'DepositToVaultWithEvmAccountRequest' })

export type DepositToVaultWithEvmAccountRequest = z.infer<
  typeof DepositToVaultWithEvmAccountRequestSchema
>

export const DepositToVaultWithEvmSmartAccountRequestSchema = z
  .intersection(
    DepositToVaultBaseRequestSchema,
    z
      .object({
        useCdpPaymaster: VaultDepositUseCdpPaymasterSchema.exactOptional(),
        paymasterUrl: VaultDepositPaymasterUrlSchema.exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      })
      .meta({
        description:
          "A request to deposit the vault's underlying asset (e.g. USDC) into a vault from an EVM Smart Account. The token approval and deposit are batched into a single user operation.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            amount: '25.50',
            useCdpPaymaster: true,
          },
        ],
      }),
  )
  .meta({ ref: 'DepositToVaultWithEvmSmartAccountRequest' })

export type DepositToVaultWithEvmSmartAccountRequest = z.infer<
  typeof DepositToVaultWithEvmSmartAccountRequestSchema
>

export const WithdrawFromVaultBaseRequestSchema = z
  .object({
    vaultId: VaultIdSchema,
    amount: VaultWithdrawAmountSchema.exactOptional(),
    withdrawAll: VaultWithdrawAllSchema.exactOptional(),
    receiver: VaultWithdrawReceiverSchema.exactOptional(),
    maxSlippageBps: VaultWithdrawMaxSlippageBpsSchema.exactOptional(),
  })
  .meta({
    description:
      'Fields shared by the API-key requests that withdraw from a vault with an EVM account or an EVM Smart Account. Composed into `WithdrawFromVaultWithEvmAccountRequest` and `WithdrawFromVaultWithEvmSmartAccountRequest`.\nProvide either `amount` or `withdrawAll: true`. `withdrawAll: false` is treated as omitted. Requests that set both `amount` and `withdrawAll: true`, or neither, are rejected with `invalid_request`.',
  })
  .meta({ ref: 'WithdrawFromVaultBaseRequest' })

export type WithdrawFromVaultBaseRequest = z.infer<typeof WithdrawFromVaultBaseRequestSchema>

export const WithdrawFromVaultWithEvmAccountRequestSchema = z
  .intersection(
    WithdrawFromVaultBaseRequestSchema,
    z
      .object({})
      .meta({
        description:
          "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM account. The account signs an EIP-2612 permit over its vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.",
        examples: [{ vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f', amount: '25.50' }],
      }),
  )
  .meta({ ref: 'WithdrawFromVaultWithEvmAccountRequest' })

export type WithdrawFromVaultWithEvmAccountRequest = z.infer<
  typeof WithdrawFromVaultWithEvmAccountRequestSchema
>

export const WithdrawFromVaultWithEvmSmartAccountRequestSchema = z
  .intersection(
    WithdrawFromVaultBaseRequestSchema,
    z
      .object({
        useCdpPaymaster: VaultWithdrawUseCdpPaymasterSchema.exactOptional(),
        paymasterUrl: VaultWithdrawPaymasterUrlSchema.exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      })
      .meta({
        description:
          "A request to withdraw the vault's underlying asset (e.g. USDC) from a vault position held by an EVM Smart Account. The share approval and withdrawal are batched into a single user operation.",
        examples: [
          {
            vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
            withdrawAll: true,
            useCdpPaymaster: true,
          },
        ],
      }),
  )
  .meta({ ref: 'WithdrawFromVaultWithEvmSmartAccountRequest' })

export type WithdrawFromVaultWithEvmSmartAccountRequest = z.infer<
  typeof WithdrawFromVaultWithEvmSmartAccountRequestSchema
>

export const EvmSwapsNetworkSchema = z
  .enum(['base', 'ethereum', 'arbitrum', 'optimism', 'polygon'])
  .meta({ description: 'The network on which to perform the swap.', examples: ['base'] })
  .meta({ ref: 'EvmSwapsNetwork' })

export type EvmSwapsNetwork = z.infer<typeof EvmSwapsNetworkSchema>

export const ToTokenSchema = z
  .string()
  .regex(/^0x[a-fA-F0-9]{40}$/)
  .meta({
    description: 'The 0x-prefixed contract address of the token to receive.',
    examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
  })
  .meta({ ref: 'toToken' })

export type ToToken = z.infer<typeof ToTokenSchema>

export const FromTokenSchema = z
  .string()
  .regex(/^0x[a-fA-F0-9]{40}$/)
  .meta({
    description: 'The 0x-prefixed contract address of the token to send.',
    examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
  })
  .meta({ ref: 'fromToken' })

export type FromToken = z.infer<typeof FromTokenSchema>

export const FromAmountSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({
    description:
      'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
    examples: ['1000000000000000000'],
  })
  .meta({ ref: 'fromAmount' })

export type FromAmount = z.infer<typeof FromAmountSchema>

export const TakerSchema = z
  .string()
  .regex(/^0x[a-fA-F0-9]{40}$/)
  .meta({
    description:
      'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
    examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
  })
  .meta({ ref: 'taker' })

export type Taker = z.infer<typeof TakerSchema>

export const SignerAddressSchema = z
  .string()
  .regex(/^0x[a-fA-F0-9]{40}$/)
  .meta({
    description:
      'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
    examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
  })
  .meta({ ref: 'signerAddress' })

export type SignerAddress = z.infer<typeof SignerAddressSchema>

export const GasPriceSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({
    description:
      'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
    examples: ['1000000000'],
  })
  .meta({ ref: 'gasPrice' })

export type GasPrice = z.infer<typeof GasPriceSchema>

export const SlippageBpsSchema = z
  .int()
  .min(0)
  .max(10000)
  .default(100)
  .meta({
    description:
      'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
    examples: [100],
  })
  .meta({ ref: 'slippageBps' })

export type SlippageBps = z.infer<typeof SlippageBpsSchema>

export const TokenFeeSchema = z
  .object({
    amount: z
      .string()
      .regex(/^\d+$/)
      .meta({
        description:
          'The estimated amount of the fee in atomic units of the `token`. For example, `1000000000000000` if the fee is in ETH equates to 0.001 ETH, `10000` if the fee is in USDC equates to 0.01 USDC, etc.',
        examples: ['1000000000000000000'],
      }),
    token: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description:
          'The contract address of the token that the fee is paid in. The address `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` is used for the native token of the network (e.g. ETH).',
        examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
      }),
  })
  .meta({ ref: 'TokenFee' })

export type TokenFee = z.infer<typeof TokenFeeSchema>

export const CommonSwapResponseIssuesAllowanceSchema = z
  .object({
    currentAllowance: z
      .string()
      .regex(/^\d+$/)
      .meta({
        description: 'The current allowance of the `fromToken` by the `taker`.',
        examples: ['1000000000'],
      }),
    spender: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: 'The 0x-prefixed address of to set the allowance on.',
        examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
      }),
  })
  .meta({
    examples: [
      { currentAllowance: '1000000000', spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3' },
    ],
  })
  .meta({ ref: 'CommonSwapResponseIssuesAllowance' })

export type CommonSwapResponseIssuesAllowance = z.infer<
  typeof CommonSwapResponseIssuesAllowanceSchema
>

export const CommonSwapResponseIssuesBalanceSchema = z
  .object({
    token: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({ description: 'The 0x-prefixed contract address of the token.' }),
    currentBalance: z
      .string()
      .regex(/^\d+$/)
      .meta({
        description: 'The current balance of the `fromToken` by the `taker`.',
        examples: ['10000000'],
      }),
    requiredBalance: z
      .string()
      .regex(/^\d+$/)
      .meta({
        description: 'The amount of the token that the `taker` must hold.',
        examples: ['1000000000000000000'],
      }),
  })
  .meta({
    examples: [
      {
        token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        currentBalance: '1000000000000000000',
        requiredBalance: '1000000000000000000',
      },
    ],
  })
  .meta({ ref: 'CommonSwapResponseIssuesBalance' })

export type CommonSwapResponseIssuesBalance = z.infer<typeof CommonSwapResponseIssuesBalanceSchema>

export const CommonSwapResponseSchema = z
  .object({
    blockNumber: z
      .string()
      .regex(/^[1-9]\d*$/)
      .meta({
        description: 'The block number at which the liquidity conditions were examined.',
        examples: ['17038723'],
      }),
    toAmount: z
      .string()
      .regex(/^(0|[1-9]\d*)$/)
      .meta({
        description:
          'The amount of the `toToken` that will be received in atomic units of the `toToken`. For example, `1000000000000000000` when receiving ETH equates to 1 ETH, `1000000` when receiving USDC equates to 1 USDC, etc.',
        examples: ['1000000000000000000'],
      }),
    toToken: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: 'The 0x-prefixed contract address of the token that will be received.',
        examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
      }),
    fees: z
      .object({
        gasFee: z
          .xor([TokenFeeSchema, z.null()])
          .meta({ description: 'The estimated gas fee for the swap.' }),
        protocolFee: z
          .xor([TokenFeeSchema, z.null()])
          .meta({ description: 'The estimated protocol fee for the swap.' }),
      })
      .meta({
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
      }),
    issues: z
      .object({
        allowance: z
          .xor([CommonSwapResponseIssuesAllowanceSchema, z.null()])
          .meta({
            description:
              'Details of the allowances that the taker must set in order to execute the swap successfully. Null if no allowance is required.',
          }),
        balance: z
          .xor([CommonSwapResponseIssuesBalanceSchema, z.null()])
          .meta({
            description:
              'Details of the balance of the `fromToken` that the `taker` must hold. Null if the `taker` has a sufficient balance.',
          }),
        simulationIncomplete: z
          .boolean()
          .meta({
            description:
              'This is set to true when the transaction cannot be validated. This can happen when the taker has an insufficient balance of the `fromToken`. Note that this does not necessarily mean that the trade will revert.',
            examples: [false],
          }),
      })
      .meta({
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
      }),
    liquidityAvailable: z
      .boolean()
      .meta({
        description:
          'Whether sufficient liquidity is available to settle the swap. All other fields in the response will be empty if this is false.',
        examples: [true],
      }),
    minToAmount: z
      .string()
      .regex(/^(0|[1-9]\d*)$/)
      .meta({
        description:
          'The minimum amount of the `toToken` that must be received for the swap to succeed, in atomic units of the `toToken`.  For example, `1000000000000000000` when receiving ETH equates to 1 ETH, `1000000` when receiving USDC equates to 1 USDC, etc. This value is influenced by the `slippageBps` parameter.',
        examples: ['900000000000000000'],
      }),
    fromAmount: z
      .string()
      .regex(/^(0|[1-9]\d*)$/)
      .meta({
        description:
          'The amount of the `fromToken` that will be sent in this swap, in atomic units of the `fromToken`. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
        examples: ['1000000000000000000'],
      }),
    fromToken: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/)
      .meta({
        description: 'The 0x-prefixed contract address of the token that will be sent.',
        examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'CommonSwapResponse' })

export type CommonSwapResponse = z.infer<typeof CommonSwapResponseSchema>

export const GetSwapPriceResponseSchema = z
  .intersection(
    CommonSwapResponseSchema,
    z.object({
      gas: z
        .xor([z.string().regex(/^\d+$/), z.null()])
        .meta({
          description:
            'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
          examples: ['100000'],
        }),
      gasPrice: z
        .string()
        .regex(/^\d+$/)
        .meta({
          description:
            'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
          examples: ['1000000000'],
        }),
    }),
  )
  .meta({ ref: 'GetSwapPriceResponse' })

export type GetSwapPriceResponse = z.infer<typeof GetSwapPriceResponseSchema>

export const SwapUnavailableResponseSchema = z
  .strictObject({
    liquidityAvailable: z
      .boolean()
      .meta({
        description:
          'Whether sufficient liquidity is available to settle the swap. All other fields in the response will be empty if this is false.',
        examples: [false],
      }),
  })
  .meta({ examples: [{ liquidityAvailable: false }] })
  .meta({ ref: 'SwapUnavailableResponse' })

export type SwapUnavailableResponse = z.infer<typeof SwapUnavailableResponseSchema>

export const GetSwapPriceResponseWrapperSchema = z
  .xor([GetSwapPriceResponseSchema, SwapUnavailableResponseSchema])
  .meta({ description: 'A wrapper for the response of a swap price operation.' })
  .meta({ ref: 'GetSwapPriceResponseWrapper' })

export type GetSwapPriceResponseWrapper = z.infer<typeof GetSwapPriceResponseWrapperSchema>

export const SwapPermit2ApprovalSchema = z
  .object({
    hash: z
      .string()
      .regex(/^0x[a-fA-F0-9]{64}$/)
      .meta({
        description:
          'The hash for the approval according to [EIP-712](https://eips.ethereum.org/EIPS/eip-712). Computing the hash of the `eip712` field should match the value of this field.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    eip712: EIP712MessageSchema,
  })
  .meta({ ref: 'SwapPermit2Approval' })

export type SwapPermit2Approval = z.infer<typeof SwapPermit2ApprovalSchema>

export const CreateSwapQuoteResponseSchema = z
  .intersection(
    z.object({
      permit2: z
        .xor([SwapPermit2ApprovalSchema, z.null()])
        .meta({
          description:
            'The approval object which contains the necessary fields to submit an approval for this transaction. Null if the `fromToken` is the native token or the transaction is a native token wrap / unwrap.',
        }),
      transaction: z
        .object({
          to: z
            .string()
            .regex(/^0x[a-fA-F0-9]{40}$/)
            .meta({
              description: 'The 0x-prefixed address of the contract to call.',
              examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
            }),
          data: z
            .string()
            .meta({
              description: 'The hex-encoded call data to send to the contract.',
              examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
            }),
          gas: z
            .string()
            .regex(/^\d+$/)
            .meta({
              description:
                'The estimated gas limit that should be used to send the transaction to guarantee settlement.',
              examples: ['100000'],
            }),
          gasPrice: z
            .string()
            .regex(/^\d+$/)
            .meta({
              description:
                'The gas price, in Wei, that should be used to send the transaction. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. The transaction should be sent with this gas price to guarantee settlement.',
              examples: ['1000000000'],
            }),
          value: z
            .string()
            .regex(/^\d+$/)
            .meta({
              description: 'The value of the transaction in Wei.',
              examples: ['1000000000000000000'],
            }),
        })
        .meta({
          description:
            'The details of the transaction to be signed and submitted to execute the swap.',
        }),
    }),
    CommonSwapResponseSchema,
  )
  .meta({ ref: 'CreateSwapQuoteResponse' })

export type CreateSwapQuoteResponse = z.infer<typeof CreateSwapQuoteResponseSchema>

export const CreateSwapQuoteResponseWrapperSchema = z
  .xor([CreateSwapQuoteResponseSchema, SwapUnavailableResponseSchema])
  .meta({ description: 'A wrapper for the response of a swap quote operation.' })
  .meta({ ref: 'CreateSwapQuoteResponseWrapper' })

export type CreateSwapQuoteResponseWrapper = z.infer<typeof CreateSwapQuoteResponseWrapperSchema>

export const ListEvmTokenBalancesNetworkSchema = z
  .enum(['base', 'base-sepolia', 'ethereum', 'arbitrum', 'polygon', 'optimism'])
  .meta({
    description: 'The name of the supported EVM networks in human-readable format.',
    examples: ['base'],
  })
  .meta({ ref: 'ListEvmTokenBalancesNetwork' })

export type ListEvmTokenBalancesNetwork = z.infer<typeof ListEvmTokenBalancesNetworkSchema>

export const TokenAmountSchema = z
  .object({
    amount: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'The amount is denominated in the smallest indivisible unit of the token. For ETH, the smallest indivisible unit is Wei (10^-18 ETH). For ERC-20s, the smallest unit is the unit returned from `function totalSupply() public view returns (uint256)`.',
        examples: ['1250000000000000000'],
      }),
    decimals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- In the case of the native gas token, `decimals` is defined via convention. As an example, for ETH of Ethereum mainnet, the standard denomination is 10^-18 the smallest denomination (Wei). As such, for ETH on Ethereum mainnet, `decimals` is 18. - In the case of ERC-20 tokens, `decimals` is defined via configuration. `decimals` will be the number returned by `function decimals() public view returns (uint8)` on the underlying token contract.\nNot all tokens have a `decimals` field, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#decimals). This field will be left empty if the underlying token contract doesn't implement `decimals`.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.",
        examples: [18],
      }),
  })
  .meta({
    description: 'Amount of a given token.',
    examples: [{ amount: '125000000000000000000', decimals: 18 }],
  })
  .meta({ ref: 'TokenAmount' })

export type TokenAmount = z.infer<typeof TokenAmountSchema>

export const TokenSchema = z
  .object({
    network: ListEvmTokenBalancesNetworkSchema,
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of this token (ex: SOL, ETH, USDC).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor native gas tokens, this symbol is defined via convention. As an example, for ETH on Ethereum mainnet, the symbol is "ETH". For ERC-20 tokens, this symbol is defined via configuration. `symbol` will be the string returned by `function symbol() public view returns (string)` on the underlying token contract.\nNot all tokens have a symbol, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#symbol). This field will only be populated when the token\'s underlying ERC-20 contract has a `symbol()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
        examples: ['ETH'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this token (ex: "Solana", "Ether", "USD Coin").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor native gas tokens, this name is defined via convention. As an example, for ETH on Ethereum mainnet, the name is "Ether". For ERC-20 tokens, this name is defined via configuration. `name` will be the string returned by `function name() public view returns (string)` on the underlying token contract.\nNot all tokens have a name, as this function is [optional in the ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20#name). This field will only be populated when the token\'s underlying ERC-20 contract has a `name()` function.\nFurther, this endpoint will only populate this value for a small subset of whitelisted ERC-20 tokens at this time. We intend to improve coverage in the future.',
        examples: ['Ether'],
      })
      .exactOptional(),
    contractAddress: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The contract address of the token.\nFor Ether, the contract address is `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` per [EIP-7528](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-7528.md). For ERC-20 tokens, this is the contract address where the token is deployed.',
        examples: ['0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const TokenBalanceSchema = z
  .object({ amount: TokenAmountSchema, token: TokenSchema })
  .meta({ ref: 'TokenBalance' })

export type TokenBalance = z.infer<typeof TokenBalanceSchema>

export const PolicyGroupTypeSchema = z
  .enum(['project', 'entity'])
  .default('project')
  .meta({
    description:
      "Whether policy operations use the entity ID or the project ID from the caller's credential.",
  })
  .meta({ ref: 'PolicyGroupType' })

export type PolicyGroupType = z.infer<typeof PolicyGroupTypeSchema>

export const EthValueCriterionSchema = z
  .object({
    type: z
      .literal('ethValue')
      .meta({
        description: 'The type of criterion to use. This should be `ethValue`.',
        examples: ['ethValue'],
      }),
    ethValue: z
      .string()
      .regex(/^[0-9]+$/)
      .max(78)
      .meta({
        description:
          "The amount of ETH, in wei, that the transaction's `value` field should be compared to.",
        examples: ['1000000000000000000'],
      }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          "The operator to use for the comparison. The transaction's `value` field will be on the left-hand side of the operator, and the `ethValue` field will be on the right-hand side.",
        examples: ['<='],
      }),
  })
  .meta({
    description: 'A schema for specifying a criterion for the `value` field of an EVM transaction.',
  })
  .meta({ ref: 'EthValueCriterion' })

export type EthValueCriterion = z.infer<typeof EthValueCriterionSchema>

export const EvmAddressCriterionSchema = z
  .object({
    type: z
      .literal('evmAddress')
      .meta({
        description: 'The type of criterion to use. This should be `evmAddress`.',
        examples: ['evmAddress'],
      }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              "The 0x-prefixed EVM address that the transaction's `to` field should be compared to.",
          }),
      )
      .meta({
        description:
          "A list of 0x-prefixed EVM addresses that the transaction's `to` field should be compared to. There is a limit of 300 addresses per criterion.",
        examples: [
          [
            '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            '0x1234567890123456789012345678901234567890',
          ],
        ],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. The transaction's `to` field will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({
    description: 'A schema for specifying a criterion for the `to` field of an EVM transaction.',
  })
  .meta({ ref: 'EvmAddressCriterion' })

export type EvmAddressCriterion = z.infer<typeof EvmAddressCriterionSchema>

export const KnownAbiTypeSchema = z
  .enum(['erc20', 'erc721', 'erc1155'])
  .meta({
    description:
      'A reference to an established EIP standard. When referencing a `KnownAbiType` within a policy rule configuring an `EvmDataCriterion`, criteria will only decode function data officially documented in the standard. For more information on supported token standards, see the links below.\n  - [erc20 - Token Standard](https://eips.ethereum.org/EIPS/eip-20).\n  - [erc721 - Non-Fungible Token Standard](https://eips.ethereum.org/EIPS/eip-721).\n  - [erc1155 - Multi Token Standard](https://eips.ethereum.org/EIPS/eip-1155).',
  })
  .meta({ ref: 'KnownAbiType' })

export type KnownAbiType = z.infer<typeof KnownAbiTypeSchema>

type AbiParameterType = {
  name?: string
  type: string
  internalType?: string
  components?: AbiParameterType[]
}

export const AbiParameterSchema: z.ZodType<AbiParameterType> = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the parameter.', examples: ['tokenId'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The canonical type of the parameter.', examples: ['uint256'] }),
    internalType: z
      .string()
      .meta({
        description: 'The internal Solidity type used by the compiler.',
        examples: ['uint256'],
      })
      .exactOptional(),
    components: z
      .array(z.lazy(() => AbiParameterSchema))
      .meta({ description: 'Used for tuple types.', examples: [[{ name: 'x', type: 'uint256' }]] })
      .exactOptional(),
  })
  .meta({
    description: 'Parameter definition for ABI functions, errors, and constructors.',
    examples: [{ name: 'tokenId', type: 'uint256', internalType: 'uint256' }],
  })
  .meta({ ref: 'AbiParameter' })

export type AbiParameter = z.infer<typeof AbiParameterSchema>

export const AbiStateMutabilitySchema = z
  .enum(['pure', 'view', 'nonpayable', 'payable'])
  .meta({ description: 'State mutability of a function in Solidity.', examples: ['view'] })
  .meta({ ref: 'AbiStateMutability' })

export type AbiStateMutability = z.infer<typeof AbiStateMutabilitySchema>

export const AbiFunctionSchema = z
  .object({
    type: z
      .literal('function')
      .meta({
        description: 'The type of the ABI item, must be `function`.',
        examples: ['function'],
      }),
    name: z.string().meta({ description: 'The name of the ABI function.', examples: ['approve'] }),
    inputs: z
      .array(AbiParameterSchema)
      .meta({
        description: 'The list of ABI parameters used for this function.',
        examples: [[{ name: 'spender', type: 'address', internalType: 'address' }]],
      }),
    outputs: z
      .array(AbiParameterSchema)
      .meta({
        description: 'The values returned by this function.',
        examples: [{ name: '', type: 'bool', internalType: 'bool' }],
      }),
    constant: z
      .boolean()
      .meta({
        description: 'Deprecated. Use pure or view from stateMutability instead.',
        examples: [false],
      })
      .exactOptional(),
    payable: z
      .boolean()
      .meta({
        description: 'Deprecated. Use payable or nonpayable from `stateMutability` instead.',
        examples: [false],
      })
      .exactOptional(),
    stateMutability: AbiStateMutabilitySchema,
    gas: z
      .int()
      .meta({ description: 'Deprecated. Vyper used to provide gas estimates.', examples: [0] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'AbiFunction' })

export type AbiFunction = z.infer<typeof AbiFunctionSchema>

export const AbiInputSchema = z
  .object({
    type: z
      .enum(['constructor', 'error', 'event', 'fallback', 'receive'])
      .meta({ description: 'The type of the ABI item.', examples: ['constructor'] }),
    additionalProperties: z
      .any()
      .meta({
        description:
          'For additional information on the ABI JSON specification, see [the Solidity documentation](https://docs.soliditylang.org/en/latest/abi-spec.html#json).',
        examples: [
          {
            type: 'error',
            name: 'ERC20InvalidSpender',
            inputs: [{ name: 'spender', type: 'address', internalType: 'address' }],
          },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Generic ABI item type encapsulating all other types besides `function`.' })
  .meta({ ref: 'AbiInput' })

export type AbiInput = z.infer<typeof AbiInputSchema>

export const AbiSchema = z
  .array(z.xor([AbiFunctionSchema, AbiInputSchema]))
  .meta({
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
  .meta({ ref: 'Abi' })

export type Abi = z.infer<typeof AbiSchema>

export const EvmDataParameterConditionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
        examples: ['to'],
      }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
        examples: ['=='],
      }),
    value: z
      .string()
      .meta({
        description:
          'A single value to compare the value resolved at `name` to. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
        examples: ['100000'],
      }),
  })
  .meta({ ref: 'EvmDataParameterCondition' })

export type EvmDataParameterCondition = z.infer<typeof EvmDataParameterConditionSchema>

export const EvmDataParameterConditionListSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the parameter to check against a transaction's calldata. If name is unknown, or is not named, you may supply an array index, e.g., `0` for first parameter.",
        examples: ['to'],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `values` field will be on the right-hand side.',
        examples: ['in'],
      }),
    values: z
      .array(
        z
          .string()
          .meta({
            description:
              'A single potential value to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
      )
      .meta({
        description:
          'Values to compare against the resolved `name` value. All values are encoded as strings. Refer to the table in the documentation for how values should be encoded, and which operators are supported for each type.',
        examples: [['0x742d35Cc6634C0532925a3b844Bc454e4438f44e']],
      }),
  })
  .meta({ ref: 'EvmDataParameterConditionList' })

export type EvmDataParameterConditionList = z.infer<typeof EvmDataParameterConditionListSchema>

export const EvmDataConditionSchema = z
  .object({
    function: z
      .string()
      .meta({
        description: 'The name of a smart contract function being called.',
        examples: ['transfer'],
      }),
    params: z
      .array(
        z
          .xor([EvmDataParameterConditionSchema, EvmDataParameterConditionListSchema])
          .meta({
            description:
              "A list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
          }),
      )
      .meta({
        description:
          "An optional list of parameter conditions to apply against encoded arguments in the transaction's `data` field.",
        examples: [
          [
            { name: 'value', operator: '<=', value: '10000' },
            { name: 'to', operator: 'in', values: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'EvmDataCondition' })

export type EvmDataCondition = z.infer<typeof EvmDataConditionSchema>

export const EvmDataCriterionSchema = z
  .object({
    type: z
      .literal('evmData')
      .meta({
        description: 'The type of criterion to use. This should be `evmData`.',
        examples: ['evmData'],
      }),
    abi: z
      .xor([KnownAbiTypeSchema, AbiSchema])
      .meta({
        description:
          'The ABI of the smart contract being called. This can be a partial structure with only specific functions.',
        examples: ['erc20'],
      }),
    conditions: z.array(EvmDataConditionSchema).meta({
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
  })
  .meta({
    description: 'A schema for specifying a criterion for the `data` field of an EVM transaction.',
  })
  .meta({ ref: 'EvmDataCriterion' })

export type EvmDataCriterion = z.infer<typeof EvmDataCriterionSchema>

export const NetUSDChangeCriterionSchema = z
  .object({
    type: z
      .literal('netUSDChange')
      .meta({
        description: 'The type of criterion to use. This should be `netUSDChange`.',
        examples: ['netUSDChange'],
      }),
    changeCents: z
      .int()
      .meta({
        description:
          "The amount of USD, in cents, that the total value of a transaction's asset transfer should be compared to.",
        examples: [10000],
      }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          "The operator to use for the comparison. The total value of a transaction's asset transfer will be on the left-hand side of the operator, and the `changeCents` field will be on the right-hand side.",
        examples: ['<='],
      }),
  })
  .meta({
    description:
      'A schema for specifying a criterion for the USD denominated asset transfer or exposure for a transaction. This includes native transfers, as well as token transfers.',
  })
  .meta({ ref: 'NetUSDChangeCriterion' })

export type NetUSDChangeCriterion = z.infer<typeof NetUSDChangeCriterionSchema>

export const SignEvmTransactionCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SignEvmTransactionCriteria' })

export type SignEvmTransactionCriteria = z.infer<typeof SignEvmTransactionCriteriaSchema>

export const SignEvmTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEvmTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEvmTransaction'],
      }),
    criteria: SignEvmTransactionCriteriaSchema,
  })
  .meta({ ref: 'SignEvmTransactionRule' })

export type SignEvmTransactionRule = z.infer<typeof SignEvmTransactionRuleSchema>

export const EvmNetworkCriterionSchema = z
  .object({
    type: z
      .literal('evmNetwork')
      .meta({
        description: 'The type of criterion to use. This should be `evmNetwork`.',
        examples: ['evmNetwork'],
      }),
    networks: z
      .array(
        z
          .enum([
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
          ])
          .meta({ description: 'The network the transaction is for.', examples: ['base-sepolia'] }),
      )
      .meta({
        description:
          "A list of EVM network identifiers that the transaction's intended `network` should be compared to.",
        examples: [['base', 'ethereum']],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. The transaction's intended `network` will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({
    description:
      'A schema for specifying a criterion for the intended `network` of an EVM transaction.',
  })
  .meta({ ref: 'EvmNetworkCriterion' })

export type EvmNetworkCriterion = z.infer<typeof EvmNetworkCriterionSchema>

export const SendEvmTransactionCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmNetworkCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendEvmTransactionCriteria' })

export type SendEvmTransactionCriteria = z.infer<typeof SendEvmTransactionCriteriaSchema>

export const SendEvmTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendEvmTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendEvmTransaction'],
      }),
    criteria: SendEvmTransactionCriteriaSchema,
  })
  .meta({ ref: 'SendEvmTransactionRule' })

export type SendEvmTransactionRule = z.infer<typeof SendEvmTransactionRuleSchema>

export const EvmMessageCriterionSchema = z
  .object({
    type: z
      .literal('evmMessage')
      .meta({
        description: 'The type of criterion to use. This should be `evmMessage`.',
        examples: ['evmMessage'],
      }),
    match: z
      .string()
      .meta({
        description:
          'A regular expression the message is matched against. Accepts valid regular expression syntax described by [RE2](https://github.com/google/re2/wiki/Syntax).',
        examples: ['^hello ([a-z]+)$'],
      }),
  })
  .meta({ description: 'A schema for specifying a criterion for the message being signed.' })
  .meta({ ref: 'EvmMessageCriterion' })

export type EvmMessageCriterion = z.infer<typeof EvmMessageCriterionSchema>

export const SignEvmMessageCriteriaSchema = z
  .array(z.xor([EvmMessageCriterionSchema]))
  .meta({
    description: 'A schema for specifying the rejection criteria for the SignEvmMessage operation.',
    examples: [[{ type: 'evmMessage', match: '^hello ([a-z]+)$' }]],
  })
  .meta({ ref: 'SignEvmMessageCriteria' })

export type SignEvmMessageCriteria = z.infer<typeof SignEvmMessageCriteriaSchema>

export const SignEvmMessageRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEvmMessage')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEvmMessage'],
      }),
    criteria: SignEvmMessageCriteriaSchema,
  })
  .meta({ ref: 'SignEvmMessageRule' })

export type SignEvmMessageRule = z.infer<typeof SignEvmMessageRuleSchema>

export const EvmTypedAddressConditionSchema = z
  .object({
    addresses: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              "The 0x-prefixed EVM address that the value located at the message's path should be compared to.",
          }),
      )
      .meta({
        description:
          "A list of 0x-prefixed EVM addresses that the value located at the message's path should be compared to. There is a limit of 300 addresses per criterion.",
        examples: [
          [
            '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            '0x1234567890123456789012345678901234567890',
          ],
        ],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
        examples: ['in'],
      }),
    path: z
      .string()
      .meta({
        description:
          'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
        examples: ['targets[0].address'],
      }),
  })
  .meta({
    description:
      "A schema for specifying criterion for an address field of an EVM typed message. The address can be deeply nested within the typed data's message.",
  })
  .meta({ ref: 'EvmTypedAddressCondition' })

export type EvmTypedAddressCondition = z.infer<typeof EvmTypedAddressConditionSchema>

export const EvmTypedNumericalConditionSchema = z
  .object({
    value: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          "The amount that the value located at the message's path should be compared to.",
        examples: ['1000000000000000000'],
      }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          "The operator to use for the comparison. The value located at the message's path will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.",
        examples: ['<='],
      }),
    path: z
      .string()
      .meta({
        description:
          'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
        examples: ['targets[0].amount'],
      }),
  })
  .meta({
    description:
      "A schema for specifying criterion for a numerical field of an EVM typed message. The value can be deeply nested within the typed data's message.",
  })
  .meta({ ref: 'EvmTypedNumericalCondition' })

export type EvmTypedNumericalCondition = z.infer<typeof EvmTypedNumericalConditionSchema>

export const EvmTypedStringConditionSchema = z
  .object({
    match: z
      .string()
      .meta({
        description: 'A regular expression the field is matched against.',
        examples: ['^hello ([a-z]+)$'],
      }),
    path: z
      .string()
      .meta({
        description:
          'The path to the field to compare against this criterion. To reference deeply nested fields within the message, separate object keys by `.`, and access array values using `[index]`. If the field does not exist or is not an address, the operation will be rejected.',
        examples: ['targets[0].message'],
      }),
  })
  .meta({
    description:
      "A schema for specifying criterion for a string field of an EVM typed message. The value can be deeply nested within the typed data's message.",
  })
  .meta({ ref: 'EvmTypedStringCondition' })

export type EvmTypedStringCondition = z.infer<typeof EvmTypedStringConditionSchema>

export const SignEvmTypedDataFieldCriterionSchema = z
  .object({
    type: z
      .literal('evmTypedDataField')
      .meta({
        description: 'The type of criterion to use. This should be `evmTypedDataField`.',
        examples: ['evmTypedDataField'],
      }),
    types: z
      .object({
        types: z
          .record(
            z.string(),
            z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'The name of a key within an EIP-712 data structure.' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description: 'The Solidity type of a value within an EIP-712 data structure.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Object containing names and types for fields within structured data.',
              }),
          )
          .meta({ description: 'EIP-712 compliant map of model names to model definitions.' }),
        primaryType: z
          .string()
          .meta({
            description:
              'The name of the root EIP-712 type. This value must be included in the `types` object.',
          }),
      })
      .meta({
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
      }),
    conditions: z
      .array(
        z.xor([
          EvmTypedAddressConditionSchema,
          EvmTypedNumericalConditionSchema,
          EvmTypedStringConditionSchema,
        ]),
      )
      .meta({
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
      }),
  })
  .meta({ ref: 'SignEvmTypedDataFieldCriterion' })

export type SignEvmTypedDataFieldCriterion = z.infer<typeof SignEvmTypedDataFieldCriterionSchema>

export const SignEvmTypedDataVerifyingContractCriterionSchema = z
  .object({
    type: z
      .literal('evmTypedDataVerifyingContract')
      .meta({
        description:
          'The type of criterion to use. This should be `evmTypedDataVerifyingContract`.',
        examples: ['evmTypedDataVerifyingContract'],
      }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              "The 0x-prefixed EVM address that the domain's verifying contract should be compared to.",
          }),
      )
      .meta({
        description:
          "A list of 0x-prefixed EVM addresses that the domain's verifying contract should be compared to. There is a limit of 300 addresses per criterion.",
        examples: [
          [
            '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            '0x1234567890123456789012345678901234567890',
          ],
        ],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. The domain's verifying contract will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({ description: "A schema for specifying criterion for a domain's verifying contract." })
  .meta({ ref: 'SignEvmTypedDataVerifyingContractCriterion' })

export type SignEvmTypedDataVerifyingContractCriterion = z.infer<
  typeof SignEvmTypedDataVerifyingContractCriterionSchema
>

export const SignEvmTypedDataCriteriaSchema = z
  .array(
    z.xor([SignEvmTypedDataFieldCriterionSchema, SignEvmTypedDataVerifyingContractCriterionSchema]),
  )
  .meta({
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
  })
  .meta({ ref: 'SignEvmTypedDataCriteria' })

export type SignEvmTypedDataCriteria = z.infer<typeof SignEvmTypedDataCriteriaSchema>

export const SignEvmTypedDataRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEvmTypedData')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEvmTypedData'],
      }),
    criteria: SignEvmTypedDataCriteriaSchema,
  })
  .meta({ ref: 'SignEvmTypedDataRule' })

export type SignEvmTypedDataRule = z.infer<typeof SignEvmTypedDataRuleSchema>

export const SolAddressCriterionSchema = z
  .object({
    type: z
      .literal('solAddress')
      .meta({
        description: 'The type of criterion to use. This should be `solAddress`.',
        examples: ['solAddress'],
      }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              "The Solana address that is compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
          }),
      )
      .meta({
        description:
          "The Solana addresses that are compared to the list of native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. Each of the native transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({
    description:
      "The criterion for the recipient addresses of a Solana transaction's native transfer instruction.",
  })
  .meta({ ref: 'SolAddressCriterion' })

export type SolAddressCriterion = z.infer<typeof SolAddressCriterionSchema>

export const SolValueCriterionSchema = z
  .object({
    type: z
      .literal('solValue')
      .meta({
        description: 'The type of criterion to use. This should be `solValue`.',
        examples: ['solValue'],
      }),
    solValue: z
      .string()
      .meta({
        description:
          "The amount of SOL in lamports that the transaction instruction's `value` field should be compared to.",
        examples: ['1000000000000000000'],
      }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `solValue` field will be on the right-hand side.",
        examples: ['<='],
      }),
  })
  .meta({
    description:
      'The criterion for the SOL value in lamports of a native transfer instruction in a Solana transaction.',
  })
  .meta({ ref: 'SolValueCriterion' })

export type SolValueCriterion = z.infer<typeof SolValueCriterionSchema>

export const SplAddressCriterionSchema = z
  .object({
    type: z
      .literal('splAddress')
      .meta({
        description: 'The type of criterion to use. This should be `splAddress`.',
        examples: ['splAddress'],
      }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              "The Solana address that is compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
          }),
      )
      .meta({
        description:
          "The Solana addresses that are compared to the list of SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. Each of the SPL token transfer recipient addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({
    description:
      "The criterion for the recipient addresses of a Solana transaction's SPL token transfer instructions.",
  })
  .meta({ ref: 'SplAddressCriterion' })

export type SplAddressCriterion = z.infer<typeof SplAddressCriterionSchema>

export const SplValueCriterionSchema = z
  .object({
    type: z
      .literal('splValue')
      .meta({
        description: 'The type of criterion to use. This should be `splValue`.',
        examples: ['splValue'],
      }),
    splValue: z
      .string()
      .meta({
        description:
          "The amount of the SPL token that the transaction instruction's `value` field should be compared to.",
        examples: ['1000000000000000000'],
      }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          "The operator to use for the comparison. The transaction instruction's `value` field will be on the left-hand side of the operator, and the `splValue` field will be on the right-hand side.",
        examples: ['<='],
      }),
  })
  .meta({
    description:
      'The criterion for the SPL token value of a SPL token transfer instruction in a Solana transaction.',
  })
  .meta({ ref: 'SplValueCriterion' })

export type SplValueCriterion = z.infer<typeof SplValueCriterionSchema>

export const MintAddressCriterionSchema = z
  .object({
    type: z
      .literal('mintAddress')
      .meta({
        description: 'The type of criterion to use. This should be `mintAddress`.',
        examples: ['mintAddress'],
      }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              "The Solana address that is compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
          }),
      )
      .meta({
        description:
          "The Solana addresses that are compared to the list of token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array.",
        examples: [['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT']],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. Each of the token mint addresses in the transaction's `accountKeys` (for legacy transactions) or `staticAccountKeys` (for V0 transactions) array will be on the left-hand side of the operator, and the `addresses` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({
    description:
      "The criterion for the token mint addresses of a Solana transaction's SPL token transfer instructions.",
  })
  .meta({ ref: 'MintAddressCriterion' })

export type MintAddressCriterion = z.infer<typeof MintAddressCriterionSchema>

export const KnownIdlTypeSchema = z
  .enum(['SystemProgram', 'TokenProgram', 'AssociatedTokenProgram'])
  .meta({
    description:
      'A reference to an established Solana program. When referencing a `KnownIdlType` within a policy rule configuring an `SolDataCriterion`, criteria will decode instruction data as documented in the programs. For more information on supported programs, see the links below.\n  - [SystemProgram](https://docs.rs/solana-program/latest/solana_program/system_instruction/enum.SystemInstruction.html).\n  - [TokenProgram](https://docs.rs/spl-token/latest/spl_token/instruction/enum.TokenInstruction.html).\n  - [AssociatedTokenProgram](https://docs.rs/spl-associated-token-account/latest/spl_associated_token_account/instruction/index.html).',
  })
  .meta({ ref: 'KnownIdlType' })

export type KnownIdlType = z.infer<typeof KnownIdlTypeSchema>

export const IdlSchema = z
  .object({
    address: z
      .string()
      .meta({
        description: 'The program address.',
        examples: ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
      }),
    instructions: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The instruction name.', examples: ['transfer_checked'] }),
          discriminator: z
            .array(z.int().min(0).max(255))
            .length(8)
            .meta({
              description: 'Array of 8 numbers representing the instruction discriminator.',
              examples: [[119, 250, 202, 24, 253, 135, 244, 121]],
            }),
          args: z
            .array(
              z.object({
                name: z.string().meta({ description: 'The argument name.', examples: ['amount'] }),
                type: z.string().meta({ description: 'The argument type.', examples: ['u64'] }),
              }),
            )
            .meta({ description: 'List of instruction arguments.' }),
          accounts: z
            .array(
              z.object({
                name: z.string().meta({ description: 'The account name.', examples: ['mint'] }),
                writable: z
                  .boolean()
                  .meta({ description: 'Whether the account is writable.', examples: [true] })
                  .exactOptional(),
                signer: z
                  .boolean()
                  .meta({ description: 'Whether the account must be a signer.', examples: [false] })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Optional list of accounts required by the instruction.' })
            .exactOptional(),
        }),
      )
      .meta({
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
      }),
    metadata: z
      .object({
        name: z
          .string()
          .meta({ description: 'The program name.', examples: ['system_program'] })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'The program version.', examples: ['0.1.0'] })
          .exactOptional(),
        spec: z
          .string()
          .meta({ description: 'The IDL specification version.', examples: ['0.1.0'] })
          .exactOptional(),
      })
      .meta({
        description: 'Optional metadata about the IDL.',
        examples: [{ name: 'system_program', version: '0.1.0', spec: '0.1.0' }],
      })
      .exactOptional(),
    types: z
      .array(z.object({}))
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: "IDL Specification following Anchor's IDL format v0.30+." })
  .meta({ ref: 'Idl' })

export type Idl = z.infer<typeof IdlSchema>

export const SolDataParameterConditionSchema = z
  .object({
    name: z.string().meta({ description: 'The parameter name.', examples: ['amount'] }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
        examples: ['=='],
      }),
    value: z.string().meta({ description: 'The value to compare against.', examples: ['1000000'] }),
  })
  .meta({
    description:
      "A single parameter condition to apply against a specific instruction's parameters.",
  })
  .meta({ ref: 'SolDataParameterCondition' })

export type SolDataParameterCondition = z.infer<typeof SolDataParameterConditionSchema>

export const SolDataParameterConditionListSchema = z
  .object({
    name: z.string().meta({ description: 'The parameter name.', examples: ['amount'] }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          'The operator to use for the comparison. The value resolved at the `name` will be on the left-hand side of the operator, and the `value` field will be on the right-hand side.',
        examples: ['in'],
      }),
    values: z
      .array(
        z
          .string()
          .meta({
            description: 'A single potential value to compare against the resolved `name` value.',
            examples: ['1000000'],
          }),
      )
      .meta({
        description: 'The values to compare against.',
        examples: [['1000000', 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT', '6']],
      }),
  })
  .meta({
    description:
      "A single parameter condition to apply against a specific instruction's parameters.",
  })
  .meta({ ref: 'SolDataParameterConditionList' })

export type SolDataParameterConditionList = z.infer<typeof SolDataParameterConditionListSchema>

export const SolDataConditionSchema = z
  .object({
    instruction: z
      .string()
      .meta({ description: 'The instruction name.', examples: ['transfer_checked'] }),
    params: z
      .array(
        z
          .xor([SolDataParameterConditionSchema, SolDataParameterConditionListSchema])
          .meta({
            description:
              "A list of parameter conditions to apply against a specific instruction's data.",
          }),
      )
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single condition to apply against a specific instruction type and its parameters.',
  })
  .meta({ ref: 'SolDataCondition' })

export type SolDataCondition = z.infer<typeof SolDataConditionSchema>

export const SolDataCriterionSchema = z
  .object({
    type: z
      .literal('solData')
      .meta({
        description: 'The type of criterion to use. This should be `solData`.',
        examples: ['solData'],
      }),
    idls: z.array(z.xor([KnownIdlTypeSchema, IdlSchema])).meta({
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
    conditions: z.array(SolDataConditionSchema).meta({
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
  })
  .meta({
    description: 'A schema for specifying criterion for instruction data in a Solana transaction.',
  })
  .meta({ ref: 'SolDataCriterion' })

export type SolDataCriterion = z.infer<typeof SolDataCriterionSchema>

export const ProgramIdCriterionSchema = z
  .object({
    type: z
      .literal('programId')
      .meta({
        description: 'The type of criterion to use. This should be `programId`.',
        examples: ['programId'],
      }),
    programIds: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              "The Solana program ID that is compared to the list of program IDs in the transaction's instructions.",
          }),
      )
      .meta({
        description:
          "The Solana program IDs that are compared to the list of program IDs in the transaction's instructions.",
        examples: [
          ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', '11111111111111111111111111111112'],
        ],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. Each of the program IDs in the transaction's instructions will be on the left-hand side of the operator, and the `programIds` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({
    description: "The criterion for the program IDs of a Solana transaction's instructions.",
  })
  .meta({ ref: 'ProgramIdCriterion' })

export type ProgramIdCriterion = z.infer<typeof ProgramIdCriterionSchema>

export const SignSolTransactionCriteriaSchema = z
  .array(
    z.xor([
      SolAddressCriterionSchema,
      SolValueCriterionSchema,
      SplAddressCriterionSchema,
      SplValueCriterionSchema,
      MintAddressCriterionSchema,
      SolDataCriterionSchema,
      ProgramIdCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SignSolTransactionCriteria' })

export type SignSolTransactionCriteria = z.infer<typeof SignSolTransactionCriteriaSchema>

export const SignSolTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signSolTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signSolTransaction'],
      }),
    criteria: SignSolTransactionCriteriaSchema,
  })
  .meta({ ref: 'SignSolTransactionRule' })

export type SignSolTransactionRule = z.infer<typeof SignSolTransactionRuleSchema>

export const SolNetworkCriterionSchema = z
  .object({
    type: z
      .literal('solNetwork')
      .meta({
        description: 'The type of criterion to use. This should be `solNetwork`.',
        examples: ['solNetwork'],
      }),
    networks: z
      .array(
        z
          .enum(['solana-devnet', 'solana'])
          .meta({
            description: 'The Solana network the transaction is for.',
            examples: ['solana-devnet'],
          }),
      )
      .meta({
        description:
          "The Solana networks that the transaction's intended network should be compared to.",
        examples: [['solana-devnet', 'solana']],
      }),
    operator: z
      .enum(['in', 'not in'])
      .meta({
        description:
          "The operator to use for the comparison. The transaction's intended network will be on the left-hand side of the operator, and the `networks` field will be on the right-hand side.",
        examples: ['in'],
      }),
  })
  .meta({ description: 'The criterion for the Solana network of a transaction.' })
  .meta({ ref: 'SolNetworkCriterion' })

export type SolNetworkCriterion = z.infer<typeof SolNetworkCriterionSchema>

export const SendSolTransactionCriteriaSchema = z
  .array(
    z.xor([
      SolAddressCriterionSchema,
      SolValueCriterionSchema,
      SplAddressCriterionSchema,
      SplValueCriterionSchema,
      MintAddressCriterionSchema,
      SolDataCriterionSchema,
      ProgramIdCriterionSchema,
      SolNetworkCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendSolTransactionCriteria' })

export type SendSolTransactionCriteria = z.infer<typeof SendSolTransactionCriteriaSchema>

export const SendSolTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendSolTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendSolTransaction'],
      }),
    criteria: SendSolTransactionCriteriaSchema,
  })
  .meta({ ref: 'SendSolTransactionRule' })

export type SendSolTransactionRule = z.infer<typeof SendSolTransactionRuleSchema>

export const SolMessageCriterionSchema = z
  .object({
    type: z
      .literal('solMessage')
      .meta({
        description: 'The type of criterion to use. This should be `solMessage`.',
        examples: ['solMessage'],
      }),
    match: z
      .string()
      .meta({
        description: 'A regular expression the field is matched against.',
        examples: ['^hello ([a-z]+)$'],
      }),
  })
  .meta({ description: 'The criterion for the message of a Solana transaction.' })
  .meta({ ref: 'SolMessageCriterion' })

export type SolMessageCriterion = z.infer<typeof SolMessageCriterionSchema>

export const SignSolMessageCriteriaSchema = z
  .array(z.xor([SolMessageCriterionSchema]))
  .meta({
    description: 'A schema for specifying criteria for the SignSolMessage operation.',
    examples: [[{ type: 'solMessage', match: '^hello ([a-z]+)$' }]],
  })
  .meta({ ref: 'SignSolMessageCriteria' })

export type SignSolMessageCriteria = z.infer<typeof SignSolMessageCriteriaSchema>

export const SignSolMessageRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signSolMessage')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signSolMessage'],
      }),
    criteria: SignSolMessageCriteriaSchema,
  })
  .meta({ ref: 'SignSolMessageRule' })

export type SignSolMessageRule = z.infer<typeof SignSolMessageRuleSchema>

export const SignEvmHashRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description:
          'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEvmHash')
      .meta({ description: 'The operation to which the rule applies.', examples: ['signEvmHash'] }),
  })
  .meta({ ref: 'SignEvmHashRule' })

export type SignEvmHashRule = z.infer<typeof SignEvmHashRuleSchema>

export const PrepareUserOperationCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmNetworkCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'PrepareUserOperationCriteria' })

export type PrepareUserOperationCriteria = z.infer<typeof PrepareUserOperationCriteriaSchema>

export const PrepareUserOperationRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('prepareUserOperation')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['prepareUserOperation'],
      }),
    criteria: PrepareUserOperationCriteriaSchema,
  })
  .meta({ ref: 'PrepareUserOperationRule' })

export type PrepareUserOperationRule = z.infer<typeof PrepareUserOperationRuleSchema>

export const SendUserOperationCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmNetworkCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendUserOperationCriteria' })

export type SendUserOperationCriteria = z.infer<typeof SendUserOperationCriteriaSchema>

export const SendUserOperationRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendUserOperation')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendUserOperation'],
      }),
    criteria: SendUserOperationCriteriaSchema,
  })
  .meta({ ref: 'SendUserOperationRule' })

export type SendUserOperationRule = z.infer<typeof SendUserOperationRuleSchema>

export const SignEndUserEvmTransactionCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SignEndUserEvmTransactionCriteria' })

export type SignEndUserEvmTransactionCriteria = z.infer<
  typeof SignEndUserEvmTransactionCriteriaSchema
>

export const SignEndUserEvmTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEndUserEvmTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEndUserEvmTransaction'],
      }),
    criteria: SignEndUserEvmTransactionCriteriaSchema,
  })
  .meta({ ref: 'SignEndUserEvmTransactionRule' })

export type SignEndUserEvmTransactionRule = z.infer<typeof SignEndUserEvmTransactionRuleSchema>

export const SendEndUserEvmTransactionCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmNetworkCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendEndUserEvmTransactionCriteria' })

export type SendEndUserEvmTransactionCriteria = z.infer<
  typeof SendEndUserEvmTransactionCriteriaSchema
>

export const SendEndUserEvmTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendEndUserEvmTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendEndUserEvmTransaction'],
      }),
    criteria: SendEndUserEvmTransactionCriteriaSchema,
  })
  .meta({ ref: 'SendEndUserEvmTransactionRule' })

export type SendEndUserEvmTransactionRule = z.infer<typeof SendEndUserEvmTransactionRuleSchema>

export const SignEndUserEvmMessageCriteriaSchema = z
  .array(z.xor([EvmMessageCriterionSchema]))
  .meta({
    description: 'A schema for specifying criteria for the signEndUserEvmMessage operation.',
    examples: [[{ type: 'evmMessage', match: '^hello ([a-z]+)$' }]],
  })
  .meta({ ref: 'SignEndUserEvmMessageCriteria' })

export type SignEndUserEvmMessageCriteria = z.infer<typeof SignEndUserEvmMessageCriteriaSchema>

export const SignEndUserEvmMessageRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEndUserEvmMessage')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEndUserEvmMessage'],
      }),
    criteria: SignEndUserEvmMessageCriteriaSchema,
  })
  .meta({ ref: 'SignEndUserEvmMessageRule' })

export type SignEndUserEvmMessageRule = z.infer<typeof SignEndUserEvmMessageRuleSchema>

export const SignEndUserEvmTypedDataCriteriaSchema = z
  .array(
    z.xor([SignEvmTypedDataFieldCriterionSchema, SignEvmTypedDataVerifyingContractCriterionSchema]),
  )
  .meta({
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
  })
  .meta({ ref: 'SignEndUserEvmTypedDataCriteria' })

export type SignEndUserEvmTypedDataCriteria = z.infer<typeof SignEndUserEvmTypedDataCriteriaSchema>

export const SignEndUserEvmTypedDataRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEndUserEvmTypedData')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEndUserEvmTypedData'],
      }),
    criteria: SignEndUserEvmTypedDataCriteriaSchema,
  })
  .meta({ ref: 'SignEndUserEvmTypedDataRule' })

export type SignEndUserEvmTypedDataRule = z.infer<typeof SignEndUserEvmTypedDataRuleSchema>

export const SignEndUserEvmHashRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description:
          'Whether any attempts to sign a hash will be accepted or rejected. This rule does not accept any criteria.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEndUserEvmHash')
      .meta({
        description: 'The operation to which the rule applies.',
        examples: ['signEndUserEvmHash'],
      }),
  })
  .meta({ ref: 'SignEndUserEvmHashRule' })

export type SignEndUserEvmHashRule = z.infer<typeof SignEndUserEvmHashRuleSchema>

export const SignEndUserSolTransactionCriteriaSchema = z
  .array(
    z.xor([
      SolAddressCriterionSchema,
      SolValueCriterionSchema,
      SplAddressCriterionSchema,
      SplValueCriterionSchema,
      MintAddressCriterionSchema,
      SolDataCriterionSchema,
      ProgramIdCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SignEndUserSolTransactionCriteria' })

export type SignEndUserSolTransactionCriteria = z.infer<
  typeof SignEndUserSolTransactionCriteriaSchema
>

export const SignEndUserSolTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEndUserSolTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEndUserSolTransaction'],
      }),
    criteria: SignEndUserSolTransactionCriteriaSchema,
  })
  .meta({ ref: 'SignEndUserSolTransactionRule' })

export type SignEndUserSolTransactionRule = z.infer<typeof SignEndUserSolTransactionRuleSchema>

export const SendEndUserSolTransactionCriteriaSchema = z
  .array(
    z.xor([
      SolAddressCriterionSchema,
      SolValueCriterionSchema,
      SplAddressCriterionSchema,
      SplValueCriterionSchema,
      MintAddressCriterionSchema,
      SolDataCriterionSchema,
      ProgramIdCriterionSchema,
      SolNetworkCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendEndUserSolTransactionCriteria' })

export type SendEndUserSolTransactionCriteria = z.infer<
  typeof SendEndUserSolTransactionCriteriaSchema
>

export const SendEndUserSolTransactionRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendEndUserSolTransaction')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendEndUserSolTransaction'],
      }),
    criteria: SendEndUserSolTransactionCriteriaSchema,
  })
  .meta({ ref: 'SendEndUserSolTransactionRule' })

export type SendEndUserSolTransactionRule = z.infer<typeof SendEndUserSolTransactionRuleSchema>

export const SignEndUserSolMessageCriteriaSchema = z
  .array(z.xor([SolMessageCriterionSchema]))
  .meta({
    description: 'A schema for specifying criteria for the signEndUserSolMessage operation.',
    examples: [[{ type: 'solMessage', match: '^hello ([a-z]+)$' }]],
  })
  .meta({ ref: 'SignEndUserSolMessageCriteria' })

export type SignEndUserSolMessageCriteria = z.infer<typeof SignEndUserSolMessageCriteriaSchema>

export const SignEndUserSolMessageRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('signEndUserSolMessage')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['signEndUserSolMessage'],
      }),
    criteria: SignEndUserSolMessageCriteriaSchema,
  })
  .meta({ ref: 'SignEndUserSolMessageRule' })

export type SignEndUserSolMessageRule = z.infer<typeof SignEndUserSolMessageRuleSchema>

export const SendEndUserEvmAssetCriteriaSchema = z
  .array(z.xor([EvmNetworkCriterionSchema, EvmDataCriterionSchema, NetUSDChangeCriterionSchema]))
  .meta({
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
  })
  .meta({ ref: 'SendEndUserEvmAssetCriteria' })

export type SendEndUserEvmAssetCriteria = z.infer<typeof SendEndUserEvmAssetCriteriaSchema>

export const SendEndUserEvmAssetRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendEndUserEvmAsset')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendEndUserEvmAsset'],
      }),
    criteria: SendEndUserEvmAssetCriteriaSchema,
  })
  .meta({ ref: 'SendEndUserEvmAssetRule' })

export type SendEndUserEvmAssetRule = z.infer<typeof SendEndUserEvmAssetRuleSchema>

export const SendEndUserSolAssetCriteriaSchema = z
  .array(
    z.xor([
      SplAddressCriterionSchema,
      SplValueCriterionSchema,
      SolDataCriterionSchema,
      SolNetworkCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendEndUserSolAssetCriteria' })

export type SendEndUserSolAssetCriteria = z.infer<typeof SendEndUserSolAssetCriteriaSchema>

export const SendEndUserSolAssetRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendEndUserSolAsset')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendEndUserSolAsset'],
      }),
    criteria: SendEndUserSolAssetCriteriaSchema,
  })
  .meta({ ref: 'SendEndUserSolAssetRule' })

export type SendEndUserSolAssetRule = z.infer<typeof SendEndUserSolAssetRuleSchema>

export const SendEndUserOperationCriteriaSchema = z
  .array(
    z.xor([
      EthValueCriterionSchema,
      EvmAddressCriterionSchema,
      EvmNetworkCriterionSchema,
      EvmDataCriterionSchema,
      NetUSDChangeCriterionSchema,
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'SendEndUserOperationCriteria' })

export type SendEndUserOperationCriteria = z.infer<typeof SendEndUserOperationCriteriaSchema>

export const SendEndUserOperationRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('sendEndUserOperation')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['sendEndUserOperation'],
      }),
    criteria: SendEndUserOperationCriteriaSchema,
  })
  .meta({ ref: 'SendEndUserOperationRule' })

export type SendEndUserOperationRule = z.infer<typeof SendEndUserOperationRuleSchema>

export const CreateEndUserEvmSwapCriteriaSchema = z
  .array(z.xor([EvmNetworkCriterionSchema, EvmDataCriterionSchema, NetUSDChangeCriterionSchema]))
  .meta({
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
  })
  .meta({ ref: 'CreateEndUserEvmSwapCriteria' })

export type CreateEndUserEvmSwapCriteria = z.infer<typeof CreateEndUserEvmSwapCriteriaSchema>

export const CreateEndUserEvmSwapRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule will cause the request to be rejected or accepted.',
        examples: ['accept'],
      }),
    operation: z
      .literal('createEndUserEvmSwap')
      .meta({
        description:
          'The operation to which the rule applies. Every element of the `criteria` array must match the specified operation.',
        examples: ['createEndUserEvmSwap'],
      }),
    criteria: CreateEndUserEvmSwapCriteriaSchema,
  })
  .meta({ ref: 'CreateEndUserEvmSwapRule' })

export type CreateEndUserEvmSwapRule = z.infer<typeof CreateEndUserEvmSwapRuleSchema>

export const TransferAmountCriterionSchema = z
  .object({
    type: z
      .literal('transferAmount')
      .meta({
        description: 'The type of criterion to use. This should be `transferAmount`.',
        examples: ['transferAmount'],
      }),
    currency: z
      .enum(['usd', 'eur'])
      .meta({
        description:
          'The currency of the comparison. `usd` covers `usd`, `usdc`, and custom stablecoins backed by USD. `eur` covers `eur`, `eurc`, and custom stablecoins backed by EUR.',
        examples: ['usd'],
      }),
    amount: NonNegativeDecimalSchema.meta({
      description:
        'The amount, as a decimal string in standard units of `currency` (e.g., "10000.00" for 10,000 USD), that the transfer\'s eligible leg should be compared to.',
      examples: ['10000.00'],
    }),
    operator: z
      .enum(['>', '>=', '<', '<=', '=='])
      .meta({
        description:
          'The operator to use for the comparison. The larger eligible leg of the transfer will be on the left-hand side of the operator, and the `amount` field will be on the right-hand side.',
        examples: ['<='],
      }),
  })
  .meta({
    description:
      "A schema for specifying a criterion for the amount of a custodial transfer in a given currency. The criterion compares the larger of the transfer's quoted legs whose asset belongs to the specified currency, so fees and spread cannot shrink the compared amount. `usd` covers `usd` and `usdc`. `eur` covers `eur` and `eurc`. A custom stablecoin needs no criterion of its own. Its amount counts toward the currency that backs it, so a criterion with `currency: usd` also applies to a custom stablecoin backed by USD. Each covered asset counts 1:1 toward its currency. Legs in other currencies are never converted at an exchange rate. A transfer with no leg in the specified currency does not match.",
  })
  .meta({ ref: 'TransferAmountCriterion' })

export type TransferAmountCriterion = z.infer<typeof TransferAmountCriterionSchema>

export const TransferCriteriaSchema = z
  .array(
    z.xor([
      z.intersection(EvmAddressCriterionSchema, z.object({ type: z.literal('evmAddress') })),
      z.intersection(EvmNetworkCriterionSchema, z.object({ type: z.literal('evmNetwork') })),
      z.intersection(SolAddressCriterionSchema, z.object({ type: z.literal('solAddress') })),
      z.intersection(SolNetworkCriterionSchema, z.object({ type: z.literal('solNetwork') })),
      z.intersection(
        TransferAmountCriterionSchema,
        z.object({ type: z.literal('transferAmount') }),
      ),
    ]),
  )
  .meta({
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
  })
  .meta({ ref: 'TransferCriteria' })

export type TransferCriteria = z.infer<typeof TransferCriteriaSchema>

export const TransferRuleSchema = z
  .object({
    action: z
      .enum(['reject', 'accept'])
      .meta({
        description: 'Whether matching the rule rejects or accepts the transfer.',
        examples: ['accept'],
      }),
    operation: z
      .literal('transfer')
      .meta({
        description:
          'The custodial operation to which the rule applies. Transfer rules are accepted only in policies for custodial wallets.',
        examples: ['transfer'],
      }),
    criteria: TransferCriteriaSchema,
  })
  .meta({ ref: 'TransferRule' })

export type TransferRule = z.infer<typeof TransferRuleSchema>

export const RuleSchema = z
  .xor([
    z.intersection(
      SignEvmTransactionRuleSchema,
      z.object({ operation: z.literal('signEvmTransaction') }),
    ),
    z.intersection(
      SendEvmTransactionRuleSchema,
      z.object({ operation: z.literal('sendEvmTransaction') }),
    ),
    z.intersection(SignEvmMessageRuleSchema, z.object({ operation: z.literal('signEvmMessage') })),
    z.intersection(
      SignEvmTypedDataRuleSchema,
      z.object({ operation: z.literal('signEvmTypedData') }),
    ),
    z.intersection(
      SignSolTransactionRuleSchema,
      z.object({ operation: z.literal('signSolTransaction') }),
    ),
    z.intersection(
      SendSolTransactionRuleSchema,
      z.object({ operation: z.literal('sendSolTransaction') }),
    ),
    z.intersection(SignSolMessageRuleSchema, z.object({ operation: z.literal('signSolMessage') })),
    z.intersection(SignEvmHashRuleSchema, z.object({ operation: z.literal('signEvmHash') })),
    z.intersection(
      PrepareUserOperationRuleSchema,
      z.object({ operation: z.literal('prepareUserOperation') }),
    ),
    z.intersection(
      SendUserOperationRuleSchema,
      z.object({ operation: z.literal('sendUserOperation') }),
    ),
    z.intersection(
      SignEndUserEvmTransactionRuleSchema,
      z.object({ operation: z.literal('signEndUserEvmTransaction') }),
    ),
    z.intersection(
      SendEndUserEvmTransactionRuleSchema,
      z.object({ operation: z.literal('sendEndUserEvmTransaction') }),
    ),
    z.intersection(
      SignEndUserEvmMessageRuleSchema,
      z.object({ operation: z.literal('signEndUserEvmMessage') }),
    ),
    z.intersection(
      SignEndUserEvmTypedDataRuleSchema,
      z.object({ operation: z.literal('signEndUserEvmTypedData') }),
    ),
    z.intersection(
      SignEndUserEvmHashRuleSchema,
      z.object({ operation: z.literal('signEndUserEvmHash') }),
    ),
    z.intersection(
      SignEndUserSolTransactionRuleSchema,
      z.object({ operation: z.literal('signEndUserSolTransaction') }),
    ),
    z.intersection(
      SendEndUserSolTransactionRuleSchema,
      z.object({ operation: z.literal('sendEndUserSolTransaction') }),
    ),
    z.intersection(
      SignEndUserSolMessageRuleSchema,
      z.object({ operation: z.literal('signEndUserSolMessage') }),
    ),
    z.intersection(
      SendEndUserEvmAssetRuleSchema,
      z.object({ operation: z.literal('sendEndUserEvmAsset') }),
    ),
    z.intersection(
      SendEndUserSolAssetRuleSchema,
      z.object({ operation: z.literal('sendEndUserSolAsset') }),
    ),
    z.intersection(
      SendEndUserOperationRuleSchema,
      z.object({ operation: z.literal('sendEndUserOperation') }),
    ),
    z.intersection(
      CreateEndUserEvmSwapRuleSchema,
      z.object({ operation: z.literal('createEndUserEvmSwap') }),
    ),
    z.intersection(TransferRuleSchema, z.object({ operation: z.literal('transfer') })),
  ])
  .meta({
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
  })
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const PolicyRulesSchema = z
  .array(RuleSchema)
  .meta({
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
  .meta({ ref: 'PolicyRules' })

export type PolicyRules = z.infer<typeof PolicyRulesSchema>

export const PolicySchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
      .meta({
        description: 'The unique identifier for the policy.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    description: z
      .string()
      .regex(/^[A-Za-z0-9 ,.]{1,50}$/)
      .meta({
        description:
          'An optional human-readable description of the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
        examples: ['Default policy'],
      })
      .exactOptional(),
    scope: z
      .enum(['project', 'account'])
      .meta({
        description:
          'The scope of the policy. Only one project-level policy can exist at any time.',
        examples: ['project'],
      }),
    status: z
      .enum(['active', 'paused'])
      .meta({ description: 'The current evaluation status of the policy.', examples: ['active'] })
      .exactOptional(),
    pausedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the policy was paused. Present only when status is paused.',
        examples: ['2026-09-29T12:00:00Z'],
      })
      .exactOptional(),
    resumeAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When a paused policy resumes automatically. Absent for an indefinite pause.',
        examples: ['2026-09-30T12:00:00Z'],
      })
      .exactOptional(),
    rules: PolicyRulesSchema,
    createdAt: z
      .string()
      .meta({
        description: 'The ISO 8601 timestamp at which the Policy was created.',
        examples: ['2025-03-25T12:00:00Z'],
      }),
    updatedAt: z
      .string()
      .meta({
        description: 'The ISO 8601 timestamp at which the Policy was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      }),
  })
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const SignEvmTransactionSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signEvmTransaction').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed address of the EVM account.' }),
    transaction: z
      .string()
      .meta({
        description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
        examples: [
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
        ],
      }),
  })
  .meta({
    examples: [
      {
        operation: 'signEvmTransaction',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  })
  .meta({ ref: 'SignEvmTransactionSimulationInput' })

export type SignEvmTransactionSimulationInput = z.infer<
  typeof SignEvmTransactionSimulationInputSchema
>

export const SendEvmTransactionSimulationInputSchema = z
  .strictObject({
    operation: z.literal('sendEvmTransaction').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed address of the EVM account.' }),
    transaction: z
      .string()
      .meta({
        description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
      }),
    network: z
      .enum([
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
      ])
      .meta({ description: 'The network to send the transaction to.', examples: ['base-sepolia'] }),
  })
  .meta({
    examples: [
      {
        operation: 'sendEvmTransaction',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  })
  .meta({ ref: 'SendEvmTransactionSimulationInput' })

export type SendEvmTransactionSimulationInput = z.infer<
  typeof SendEvmTransactionSimulationInputSchema
>

export const SignEvmHashSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signEvmHash').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed address of the EVM account.' }),
    hash: z.string().meta({ description: 'The arbitrary 32 byte hash to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signEvmHash',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      },
    ],
  })
  .meta({ ref: 'SignEvmHashSimulationInput' })

export type SignEvmHashSimulationInput = z.infer<typeof SignEvmHashSimulationInputSchema>

export const SignEvmMessageSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signEvmMessage').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed address of the EVM account.' }),
    message: z.string().meta({ description: 'The message to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signEvmMessage',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        message: 'Hello, world!',
      },
    ],
  })
  .meta({ ref: 'SignEvmMessageSimulationInput' })

export type SignEvmMessageSimulationInput = z.infer<typeof SignEvmMessageSimulationInputSchema>

export const SignEvmTypedDataSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signEvmTypedData').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed address of the EVM account.' }),
    domain: EIP712DomainSchema,
    types: EIP712TypesSchema,
    primaryType: z
      .string()
      .meta({
        description:
          'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
      }),
    message: z
      .object({})
      .meta({
        description:
          'The message to evaluate. The structure of this message must match the `primaryType` struct in the `types` object.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'SignEvmTypedDataSimulationInput' })

export type SignEvmTypedDataSimulationInput = z.infer<typeof SignEvmTypedDataSimulationInputSchema>

export const PrepareUserOperationSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('prepareUserOperation')
      .meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The Smart Account address.' }),
    network: EvmUserOperationNetworkSchema,
    calls: z
      .array(EvmCallSchema)
      .meta({ description: 'The list of calls to make from the Smart Account.' }),
    paymasterUrl: UrlSchema.meta({
      description: 'The URL of the paymaster to use for the user operation.',
    }).exactOptional(),
    paymasterContext: PaymasterContextSchema.exactOptional(),
    dataSuffix: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        operation: 'prepareUserOperation',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'base',
        calls: [],
      },
    ],
  })
  .meta({ ref: 'PrepareUserOperationSimulationInput' })

export type PrepareUserOperationSimulationInput = z.infer<
  typeof PrepareUserOperationSimulationInputSchema
>

export const SendUserOperationSimulationInputSchema = z
  .strictObject({
    operation: z.literal('sendUserOperation').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The Smart Account address.' }),
    userOpHash: z
      .string()
      .regex(/^0x[0-9a-fA-F]{64}$/)
      .meta({ description: 'The hash of the prepared user operation.' }),
  })
  .meta({
    examples: [
      {
        operation: 'sendUserOperation',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        userOpHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      },
    ],
  })
  .meta({ ref: 'SendUserOperationSimulationInput' })

export type SendUserOperationSimulationInput = z.infer<
  typeof SendUserOperationSimulationInputSchema
>

export const SignSolTransactionSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signSolTransaction').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({ description: 'The base58 encoded address of the Solana account.' }),
    network: z
      .enum(['solana', 'solana-devnet'])
      .meta({
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        examples: ['solana-devnet'],
      })
      .exactOptional(),
    transaction: z.string().meta({ description: 'The base64 encoded transaction to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signSolTransaction',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  })
  .meta({ ref: 'SignSolTransactionSimulationInput' })

export type SignSolTransactionSimulationInput = z.infer<
  typeof SignSolTransactionSimulationInputSchema
>

export const SendSolTransactionSimulationInputSchema = z
  .strictObject({
    operation: z.literal('sendSolTransaction').meta({ description: 'Rule operation to simulate.' }),
    network: z
      .enum(['solana', 'solana-devnet'])
      .meta({
        description: 'The Solana network to send the transaction to.',
        examples: ['solana-devnet'],
      }),
    transaction: z
      .string()
      .meta({
        description:
          'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
      }),
    useCdpSponsor: z
      .boolean()
      .meta({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        operation: 'sendSolTransaction',
        network: 'solana-devnet',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  })
  .meta({ ref: 'SendSolTransactionSimulationInput' })

export type SendSolTransactionSimulationInput = z.infer<
  typeof SendSolTransactionSimulationInputSchema
>

export const SignSolMessageSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signSolMessage').meta({ description: 'Rule operation to simulate.' }),
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({ description: 'The base58 encoded address of the Solana account.' }),
    message: z.string().meta({ description: 'The arbitrary message to evaluate.' }),
    encoding: z
      .enum(['utf8', 'base64'])
      .meta({
        description:
          'The encoding of the message. Use `utf8` to evaluate the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before evaluating. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        examples: ['utf8'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        operation: 'signSolMessage',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        message: 'Hello, world!',
      },
    ],
  })
  .meta({ ref: 'SignSolMessageSimulationInput' })

export type SignSolMessageSimulationInput = z.infer<typeof SignSolMessageSimulationInputSchema>

export const SignEndUserEvmHashSimulationInputSchema = z
  .strictObject({
    operation: z.literal('signEndUserEvmHash').meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
      }),
    hash: z.string().meta({ description: 'The arbitrary 32 byte hash to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signEndUserEvmHash',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      },
    ],
  })
  .meta({ ref: 'SignEndUserEvmHashSimulationInput' })

export type SignEndUserEvmHashSimulationInput = z.infer<
  typeof SignEndUserEvmHashSimulationInputSchema
>

export const SignEndUserEvmTransactionSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('signEndUserEvmTransaction')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
      }),
    transaction: z
      .string()
      .meta({
        description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
      }),
  })
  .meta({
    examples: [
      {
        operation: 'signEndUserEvmTransaction',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        transaction:
          '0x02f082210580843b9aca00847735940082520894123456789012345678901234567890123456789087038d7ea4c6800080c0',
      },
    ],
  })
  .meta({ ref: 'SignEndUserEvmTransactionSimulationInput' })

export type SignEndUserEvmTransactionSimulationInput = z.infer<
  typeof SignEndUserEvmTransactionSimulationInputSchema
>

export const SendEndUserEvmTransactionSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('sendEndUserEvmTransaction')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
      }),
    network: z
      .enum([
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
      ])
      .meta({ description: 'The network to send the transaction to.', examples: ['base-sepolia'] }),
    transaction: z
      .string()
      .meta({
        description: 'The RLP-encoded transaction to evaluate, as a 0x-prefixed hex string.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'SendEndUserEvmTransactionSimulationInput' })

export type SendEndUserEvmTransactionSimulationInput = z.infer<
  typeof SendEndUserEvmTransactionSimulationInputSchema
>

export const SignEndUserEvmMessageSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('signEndUserEvmMessage')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
      }),
    message: z.string().meta({ description: 'The message to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signEndUserEvmMessage',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        message: 'Hello, world!',
      },
    ],
  })
  .meta({ ref: 'SignEndUserEvmMessageSimulationInput' })

export type SignEndUserEvmMessageSimulationInput = z.infer<
  typeof SignEndUserEvmMessageSimulationInputSchema
>

export const SignEndUserEvmTypedDataSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('signEndUserEvmTypedData')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
      }),
    typedData: EIP712MessageSchema,
  })
  .meta({
    examples: [
      {
        operation: 'signEndUserEvmTypedData',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        typedData: { types: {}, primaryType: 'Mail', domain: {}, message: {} },
      },
    ],
  })
  .meta({ ref: 'SignEndUserEvmTypedDataSimulationInput' })

export type SignEndUserEvmTypedDataSimulationInput = z.infer<
  typeof SignEndUserEvmTypedDataSimulationInputSchema
>

export const SendEndUserOperationSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('sendEndUserOperation')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The Smart Account address.' }),
    network: EvmUserOperationNetworkSchema,
    calls: z
      .array(EvmCallSchema)
      .meta({ description: 'The list of calls to make from the Smart Account.' }),
    useCdpPaymaster: z
      .boolean()
      .meta({
        description: 'Whether to use the CDP Paymaster for the user operation.',
        examples: [true],
      }),
    paymasterUrl: UrlSchema.meta({
      description:
        'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the useCdpPaymaster option.',
    }).exactOptional(),
    paymasterContext: PaymasterContextSchema.exactOptional(),
    dataSuffix: z
      .string()
      .regex(/^0x[0-9a-fA-F]+$/)
      .meta({
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SendEndUserOperationSimulationInput' })

export type SendEndUserOperationSimulationInput = z.infer<
  typeof SendEndUserOperationSimulationInputSchema
>

export const SignEndUserSolTransactionSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('signEndUserSolTransaction')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The base58 encoded address of the Solana account belonging to the end user.',
      }),
    network: z
      .enum(['solana', 'solana-devnet'])
      .meta({
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        examples: ['solana-devnet'],
      })
      .exactOptional(),
    transaction: z.string().meta({ description: 'The base64 encoded transaction to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signEndUserSolTransaction',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        transaction:
          'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      },
    ],
  })
  .meta({ ref: 'SignEndUserSolTransactionSimulationInput' })

export type SignEndUserSolTransactionSimulationInput = z.infer<
  typeof SignEndUserSolTransactionSimulationInputSchema
>

export const SendEndUserSolTransactionSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('sendEndUserSolTransaction')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The base58 encoded address of the Solana account belonging to the end user.',
      }),
    network: z
      .enum(['solana', 'solana-devnet'])
      .meta({
        description: 'The Solana network to send the transaction to.',
        examples: ['solana-devnet'],
      }),
    transaction: z
      .string()
      .meta({
        description:
          'The base64 encoded transaction to evaluate. This transaction can contain multiple instructions for native Solana batching.',
      }),
    useCdpSponsor: z
      .boolean()
      .meta({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SendEndUserSolTransactionSimulationInput' })

export type SendEndUserSolTransactionSimulationInput = z.infer<
  typeof SendEndUserSolTransactionSimulationInputSchema
>

export const SignEndUserSolMessageSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('signEndUserSolMessage')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The base58 encoded address of the Solana account belonging to the end user.',
      }),
    message: z.string().meta({ description: 'The base64 encoded arbitrary message to evaluate.' }),
  })
  .meta({
    examples: [
      {
        operation: 'signEndUserSolMessage',
        userId: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
        message: 'SGVsbG8sIHdvcmxk',
      },
    ],
  })
  .meta({ ref: 'SignEndUserSolMessageSimulationInput' })

export type SignEndUserSolMessageSimulationInput = z.infer<
  typeof SignEndUserSolMessageSimulationInputSchema
>

export const SendEndUserEvmAssetSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('sendEndUserEvmAsset')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: BlockchainAddressSchema.meta({
      description: 'The EVM account address to send USDC from.',
    }),
    asset: AssetSchema.meta({ description: 'The asset to send.' }),
    to: BlockchainAddressSchema.meta({ description: 'The 0x-prefixed address of the recipient.' }),
    amount: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description: 'The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").',
      }),
    network: z
      .enum([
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
      ])
      .meta({ description: 'The EVM network to send USDC on.', examples: ['base-sepolia'] }),
    useCdpPaymaster: z
      .boolean()
      .meta({
        description:
          'Whether to use CDP Paymaster for gas sponsorship on Smart Accounts. Ignored for EOAs; cannot be used with paymasterUrl.',
      })
      .exactOptional(),
    paymasterUrl: UrlSchema.meta({
      description:
        'Optional custom Paymaster URL for gas sponsorship on Smart Accounts. Cannot be used with useCdpPaymaster.',
    }).exactOptional(),
    paymasterContext: PaymasterContextSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SendEndUserEvmAssetSimulationInput' })

export type SendEndUserEvmAssetSimulationInput = z.infer<
  typeof SendEndUserEvmAssetSimulationInputSchema
>

export const SendEndUserSolAssetSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('sendEndUserSolAsset')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    address: BlockchainAddressSchema.meta({
      description: 'The Solana account address to send USDC from.',
    }),
    asset: AssetSchema.meta({ description: 'The asset to send.' }),
    to: BlockchainAddressSchema.meta({
      description: 'The base58 encoded address of the recipient.',
    }),
    amount: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description: 'The amount of USDC to send as a decimal string (e.g. "1.5" or "25.50").',
      }),
    network: z
      .enum(['solana', 'solana-devnet'])
      .meta({ description: 'The Solana network to send USDC on.', examples: ['solana-devnet'] }),
    createRecipientAta: z
      .boolean()
      .meta({
        description:
          "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
      })
      .exactOptional(),
    useCdpSponsor: z
      .boolean()
      .meta({
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SendEndUserSolAssetSimulationInput' })

export type SendEndUserSolAssetSimulationInput = z.infer<
  typeof SendEndUserSolAssetSimulationInputSchema
>

export const CreateEndUserEvmSwapSimulationInputSchema = z
  .strictObject({
    operation: z
      .literal('createEndUserEvmSwap')
      .meta({ description: 'Rule operation to simulate.' }),
    userId: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,100}$/)
      .meta({ description: 'The ID of the end user.' }),
    taker: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          "The end user's EVM address (EOA or smart account) that will send fromToken. Must belong to this end user.",
      }),
    network: EvmSwapsNetworkSchema,
    fromToken: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed contract address of the token to sell.' }),
    toToken: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({ description: 'The 0x-prefixed contract address of the token to buy.' }),
    fromAmount: z
      .string()
      .regex(/^[1-9]\d*$/)
      .meta({
        description:
          'The amount of `fromToken` to sell, in atomic units. For example, `100000000000000000` when selling WETH equates to 0.1 WETH.',
      }),
    slippageBps: z
      .int()
      .min(0)
      .max(10000)
      .default(100)
      .meta({
        description:
          'Maximum slippage in basis points (100 = 1%). Sets the minimum output floor baked into the transaction calldata. If the onchain price moves beyond this tolerance, the transaction reverts. Default is 100 (1%).',
      })
      .exactOptional(),
    useCdpPaymaster: z
      .boolean()
      .meta({ description: 'Whether to use the CDP Paymaster for the user operation.' })
      .exactOptional(),
    paymasterUrl: UrlSchema.meta({
      description:
        'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the useCdpPaymaster option.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateEndUserEvmSwapSimulationInput' })

export type CreateEndUserEvmSwapSimulationInput = z.infer<
  typeof CreateEndUserEvmSwapSimulationInputSchema
>

export const SimulatePoliciesRequestSchema = z
  .xor([
    z.intersection(
      SignEvmTransactionSimulationInputSchema,
      z.object({ operation: z.literal('signEvmTransaction') }),
    ),
    z.intersection(
      SendEvmTransactionSimulationInputSchema,
      z.object({ operation: z.literal('sendEvmTransaction') }),
    ),
    z.intersection(
      SignEvmHashSimulationInputSchema,
      z.object({ operation: z.literal('signEvmHash') }),
    ),
    z.intersection(
      SignEvmMessageSimulationInputSchema,
      z.object({ operation: z.literal('signEvmMessage') }),
    ),
    z.intersection(
      SignEvmTypedDataSimulationInputSchema,
      z.object({ operation: z.literal('signEvmTypedData') }),
    ),
    z.intersection(
      PrepareUserOperationSimulationInputSchema,
      z.object({ operation: z.literal('prepareUserOperation') }),
    ),
    z.intersection(
      SendUserOperationSimulationInputSchema,
      z.object({ operation: z.literal('sendUserOperation') }),
    ),
    z.intersection(
      SignSolTransactionSimulationInputSchema,
      z.object({ operation: z.literal('signSolTransaction') }),
    ),
    z.intersection(
      SendSolTransactionSimulationInputSchema,
      z.object({ operation: z.literal('sendSolTransaction') }),
    ),
    z.intersection(
      SignSolMessageSimulationInputSchema,
      z.object({ operation: z.literal('signSolMessage') }),
    ),
    z.intersection(
      SignEndUserEvmHashSimulationInputSchema,
      z.object({ operation: z.literal('signEndUserEvmHash') }),
    ),
    z.intersection(
      SignEndUserEvmTransactionSimulationInputSchema,
      z.object({ operation: z.literal('signEndUserEvmTransaction') }),
    ),
    z.intersection(
      SendEndUserEvmTransactionSimulationInputSchema,
      z.object({ operation: z.literal('sendEndUserEvmTransaction') }),
    ),
    z.intersection(
      SignEndUserEvmMessageSimulationInputSchema,
      z.object({ operation: z.literal('signEndUserEvmMessage') }),
    ),
    z.intersection(
      SignEndUserEvmTypedDataSimulationInputSchema,
      z.object({ operation: z.literal('signEndUserEvmTypedData') }),
    ),
    z.intersection(
      SendEndUserOperationSimulationInputSchema,
      z.object({ operation: z.literal('sendEndUserOperation') }),
    ),
    z.intersection(
      SignEndUserSolTransactionSimulationInputSchema,
      z.object({ operation: z.literal('signEndUserSolTransaction') }),
    ),
    z.intersection(
      SendEndUserSolTransactionSimulationInputSchema,
      z.object({ operation: z.literal('sendEndUserSolTransaction') }),
    ),
    z.intersection(
      SignEndUserSolMessageSimulationInputSchema,
      z.object({ operation: z.literal('signEndUserSolMessage') }),
    ),
    z.intersection(
      SendEndUserEvmAssetSimulationInputSchema,
      z.object({ operation: z.literal('sendEndUserEvmAsset') }),
    ),
    z.intersection(
      SendEndUserSolAssetSimulationInputSchema,
      z.object({ operation: z.literal('sendEndUserSolAsset') }),
    ),
    z.intersection(
      CreateEndUserEvmSwapSimulationInputSchema,
      z.object({ operation: z.literal('createEndUserEvmSwap') }),
    ),
  ])
  .meta({
    description:
      'Inputs for one operation, without signing credentials. `operation` is the policy rule operation name (for example `signSolTransaction`), not the HTTP operation ID (`signSolanaTransaction`).',
  })
  .meta({ ref: 'SimulatePoliciesRequest' })

export type SimulatePoliciesRequest = z.infer<typeof SimulatePoliciesRequestSchema>

export const EvaluatedPolicySchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
      .meta({
        description: 'The ID of the policy.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    scope: z
      .enum(['project', 'account'])
      .meta({ description: 'The scope of the policy.', examples: ['project'] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The version of the policy evaluated. Rule and criterion indices refer to this version.',
        examples: ['2026-09-01T12:00:00Z'],
      }),
  })
  .meta({
    description: 'A policy consulted during evaluation, at the version evaluated.',
    examples: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        scope: 'project',
        updatedAt: '2026-09-01T12:00:00Z',
      },
    ],
  })
  .meta({ ref: 'EvaluatedPolicy' })

export type EvaluatedPolicy = z.infer<typeof EvaluatedPolicySchema>

export const EthValueObservationSchema = z
  .strictObject({
    type: z
      .literal('ethValue')
      .meta({ description: 'The criterion type.', examples: ['ethValue'] }),
    ethValue: z
      .string()
      .regex(/^[0-9]+$/)
      .max(78)
      .meta({
        description: 'The transaction `value`, in wei. `0` when the transaction transfers no ETH.',
        examples: ['500000000000000000'],
      }),
  })
  .meta({
    description: 'The transaction `value` an `ethValue` criterion compared.',
    examples: [{ type: 'ethValue', ethValue: '500000000000000000' }],
  })
  .meta({ ref: 'EthValueObservation' })

export type EthValueObservation = z.infer<typeof EthValueObservationSchema>

export const EvmAddressObservationSchema = z
  .strictObject({
    type: z
      .literal('evmAddress')
      .meta({ description: 'The criterion type.', examples: ['evmAddress'] }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description:
          'The transaction `to` address. Omitted for a contract-creation transaction, which has none.',
        examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The transaction `to` address an `evmAddress` criterion compared. For a token transfer, this is the token contract, not the token recipient; use an `evmData` criterion to constrain the recipient.',
    examples: [{ type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' }],
  })
  .meta({ ref: 'EvmAddressObservation' })

export type EvmAddressObservation = z.infer<typeof EvmAddressObservationSchema>

export const EvmNetworkObservationSchema = z
  .strictObject({
    type: z
      .literal('evmNetwork')
      .meta({ description: 'The criterion type.', examples: ['evmNetwork'] }),
    network: z
      .string()
      .meta({
        description:
          "The network the operation targets, from the request's `network` or derived from the transaction's chain ID. Omitted when the chain ID is not a supported network.",
        examples: ['base-sepolia'],
      })
      .exactOptional(),
    chainId: z
      .int()
      .min(0)
      .meta({
        description:
          "The chain ID from the transaction. Omitted when the network came from the request's `network`.",
        examples: [84532],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The network an `evmNetwork` criterion compared.',
    examples: [{ type: 'evmNetwork', network: 'base-sepolia', chainId: 84532 }],
  })
  .meta({ ref: 'EvmNetworkObservation' })

export type EvmNetworkObservation = z.infer<typeof EvmNetworkObservationSchema>

export const ObservedArgumentSchema = z
  .strictObject({
    name: z
      .string()
      .max(256)
      .meta({
        description: 'The argument name from the ABI or IDL. Empty when the ABI leaves it unnamed.',
        examples: ['value'],
      }),
    type: z
      .string()
      .max(256)
      .meta({ description: 'The argument type from the ABI or IDL.', examples: ['uint256'] }),
    value: z
      .string()
      .max(256)
      .meta({
        description:
          'The decoded value as text: integers in decimal base units, EVM addresses 0x-prefixed, Solana public keys in base58, bytes 0x-prefixed hex, booleans `true` or `false`, strings as-is, and arrays, tuples, and structs as compact JSON.',
        examples: ['25000000'],
      }),
    truncated: z
      .boolean()
      .meta({
        description: 'Whether `value` was cut to its first 256 characters.',
        examples: [false],
      }),
  })
  .meta({
    description: 'A decoded function or instruction argument.',
    examples: [{ name: 'value', type: 'uint256', value: '25000000', truncated: false }],
  })
  .meta({ ref: 'ObservedArgument' })

export type ObservedArgument = z.infer<typeof ObservedArgumentSchema>

export const EvmDataObservationSchema = z
  .strictObject({
    type: z.literal('evmData').meta({ description: 'The criterion type.', examples: ['evmData'] }),
    selector: z
      .string()
      .regex(/^0x[0-9a-f]{8}$/)
      .meta({
        description: 'The 4-byte function selector. Omitted when `data` is shorter than 4 bytes.',
        examples: ['0xa9059cbb'],
      })
      .exactOptional(),
    function: z
      .string()
      .max(256)
      .meta({
        description:
          'The name of the ABI function with this selector. Omitted when no function in the `abi` has it.',
        examples: ['transfer'],
      })
      .exactOptional(),
    arguments: z
      .array(ObservedArgumentSchema)
      .max(32)
      .meta({
        description:
          'The decoded arguments of `function`, in ABI order. Empty when `function` is omitted. Only the first 32 arguments are returned.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'EvmDataObservation' })

export type EvmDataObservation = z.infer<typeof EvmDataObservationSchema>

export const ObservedMessageTextSchema = z
  .string()
  .max(2048)
  .meta({
    description:
      'The message exactly as matched, including line breaks. When `encoding` is `hex`, the message bytes are not valid UTF-8 and are shown as a 0x-prefixed hex string instead.',
    examples: ['Hello, world'],
  })
  .meta({ ref: 'ObservedMessageText' })

export type ObservedMessageText = z.infer<typeof ObservedMessageTextSchema>

export const ObservedMessageEncodingSchema = z
  .enum(['utf8', 'hex'])
  .meta({
    description:
      'How `message` represents the matched bytes: `utf8` for the text itself, or `hex` for a 0x-prefixed hex string when the bytes are not valid UTF-8.',
    examples: ['utf8'],
  })
  .meta({ ref: 'ObservedMessageEncoding' })

export type ObservedMessageEncoding = z.infer<typeof ObservedMessageEncodingSchema>

export const EvmMessageObservationSchema = z
  .strictObject({
    type: z
      .literal('evmMessage')
      .meta({ description: 'The criterion type.', examples: ['evmMessage'] }),
    message: ObservedMessageTextSchema,
    encoding: ObservedMessageEncodingSchema,
    truncated: z
      .boolean()
      .meta({
        description:
          'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
        examples: [false],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'EvmMessageObservation' })

export type EvmMessageObservation = z.infer<typeof EvmMessageObservationSchema>

export const ObservedTypedDataFieldSchema = z
  .strictObject({
    conditionIndex: z
      .int()
      .min(0)
      .meta({ description: "Zero-based index into the criterion's `conditions`.", examples: [1] }),
    value: z
      .string()
      .max(256)
      .meta({
        description:
          "The value at the condition's `path`, as text in the same format as `ObservedArgument.value`. Omitted when the message has no value at that path.",
        examples: ['40'],
      })
      .exactOptional(),
    truncated: z
      .boolean()
      .meta({
        description: 'Whether `value` was cut to its first 256 characters.',
        examples: [false],
      }),
  })
  .meta({
    description: 'The value an `evmTypedDataField` condition read from the typed data message.',
    examples: [{ conditionIndex: 1, value: '40', truncated: false }],
  })
  .meta({ ref: 'ObservedTypedDataField' })

export type ObservedTypedDataField = z.infer<typeof ObservedTypedDataFieldSchema>

export const EvmTypedDataFieldObservationSchema = z
  .strictObject({
    type: z
      .literal('evmTypedDataField')
      .meta({ description: 'The criterion type.', examples: ['evmTypedDataField'] }),
    typesMatched: z
      .boolean()
      .meta({
        description:
          "Whether the message's types matched the criterion's `types`. When `false`, no condition was checked and `fields` is empty.",
        examples: [true],
      }),
    fields: z
      .array(ObservedTypedDataFieldSchema)
      .max(64)
      .meta({
        description:
          'The fields that decided the criterion. When the criterion is unmet, this is the field of the first failing condition only. When it is met, this is the field of every condition, in `conditions` order.',
      }),
  })
  .meta({
    description:
      "The typed data fields an `evmTypedDataField` criterion compared. The message's types must match the criterion's `types` before any condition is checked.",
    examples: [
      {
        type: 'evmTypedDataField',
        typesMatched: true,
        fields: [{ conditionIndex: 1, value: '40', truncated: false }],
      },
    ],
  })
  .meta({ ref: 'EvmTypedDataFieldObservation' })

export type EvmTypedDataFieldObservation = z.infer<typeof EvmTypedDataFieldObservationSchema>

export const EvmTypedDataVerifyingContractObservationSchema = z
  .strictObject({
    type: z
      .literal('evmTypedDataVerifyingContract')
      .meta({ description: 'The criterion type.', examples: ['evmTypedDataVerifyingContract'] }),
    address: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}$/)
      .meta({
        description: "The domain's `verifyingContract`. Omitted when the domain has none.",
        examples: ['0x000000000022D473030F116dDEE9F6B43aC78BA3'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The domain `verifyingContract` an `evmTypedDataVerifyingContract` criterion compared.',
    examples: [
      {
        type: 'evmTypedDataVerifyingContract',
        address: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
      },
    ],
  })
  .meta({ ref: 'EvmTypedDataVerifyingContractObservation' })

export type EvmTypedDataVerifyingContractObservation = z.infer<
  typeof EvmTypedDataVerifyingContractObservationSchema
>

export const NetUSDChangeObservationSchema = z
  .strictObject({
    type: z
      .literal('netUSDChange')
      .meta({ description: 'The criterion type.', examples: ['netUSDChange'] }),
    skipped: z
      .boolean()
      .meta({
        description:
          'Whether simulation was skipped because the operation targets a testnet. A skipped criterion is treated as met, as in the real operation, and `changeCents` is omitted.',
        examples: [false],
      }),
    changeCents: z
      .int()
      .meta({
        description:
          "The net USD change, in cents, of the transaction's asset transfers and exposure, as simulated at evaluation time. Present exactly when `skipped` is `false`.",
        examples: [12550],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The simulated net USD change a `netUSDChange` criterion compared.',
    examples: [{ type: 'netUSDChange', skipped: false, changeCents: 12550 }],
  })
  .meta({ ref: 'NetUSDChangeObservation' })

export type NetUSDChangeObservation = z.infer<typeof NetUSDChangeObservationSchema>

export const SolAddressObservationSchema = z
  .strictObject({
    type: z
      .literal('solAddress')
      .meta({ description: 'The criterion type.', examples: ['solAddress'] }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({ description: 'A transfer recipient.' }),
      )
      .max(128)
      .meta({
        description:
          'The recipient of each System Program transfer, in instruction order. Empty when the transaction has none.',
        examples: [['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd']],
      }),
  })
  .meta({
    description: 'The native SOL transfer recipients a `solAddress` criterion compared.',
    examples: [{ type: 'solAddress', addresses: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'] }],
  })
  .meta({ ref: 'SolAddressObservation' })

export type SolAddressObservation = z.infer<typeof SolAddressObservationSchema>

export const SolValueObservationSchema = z
  .strictObject({
    type: z
      .literal('solValue')
      .meta({ description: 'The criterion type.', examples: ['solValue'] }),
    solValues: z
      .array(
        z
          .string()
          .regex(/^[0-9]+$/)
          .max(20)
          .meta({ description: 'A transfer amount in lamports.' }),
      )
      .max(128)
      .meta({
        description:
          'The amount of each System Program transfer, in lamports, in instruction order. Empty when the transaction has none.',
        examples: [['1500000000']],
      }),
  })
  .meta({
    description: 'The native SOL transfer amounts a `solValue` criterion compared.',
    examples: [{ type: 'solValue', solValues: ['1500000000'] }],
  })
  .meta({ ref: 'SolValueObservation' })

export type SolValueObservation = z.infer<typeof SolValueObservationSchema>

export const SplAddressObservationSchema = z
  .strictObject({
    type: z
      .literal('splAddress')
      .meta({ description: 'The criterion type.', examples: ['splAddress'] }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({ description: 'A token transfer recipient.' }),
      )
      .max(128)
      .meta({
        description:
          'The recipient of each SPL token transfer, in instruction order. Empty when the transaction has none.',
        examples: [['9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM']],
      }),
  })
  .meta({
    description:
      "The SPL token transfer recipients an `splAddress` criterion compared. For a raw transaction these are the recipients' token accounts (usually associated token accounts), not their wallet addresses. For `sendEndUserSolAsset` they are wallet addresses.",
    examples: [{ type: 'splAddress', addresses: ['9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM'] }],
  })
  .meta({ ref: 'SplAddressObservation' })

export type SplAddressObservation = z.infer<typeof SplAddressObservationSchema>

export const SplValueObservationSchema = z
  .strictObject({
    type: z
      .literal('splValue')
      .meta({ description: 'The criterion type.', examples: ['splValue'] }),
    splValues: z
      .array(
        z
          .string()
          .regex(/^[0-9]+$/)
          .max(20)
          .meta({ description: 'A transfer amount in atomic units.' }),
      )
      .max(128)
      .meta({
        description:
          "The amount of each `TransferChecked` instruction, in the token's atomic units (not scaled by decimals), in instruction order. Empty when the transaction has none.",
        examples: [['1500000']],
      }),
  })
  .meta({
    description: 'The SPL token transfer amounts an `splValue` criterion compared.',
    examples: [{ type: 'splValue', splValues: ['1500000'] }],
  })
  .meta({ ref: 'SplValueObservation' })

export type SplValueObservation = z.infer<typeof SplValueObservationSchema>

export const MintAddressObservationSchema = z
  .strictObject({
    type: z
      .literal('mintAddress')
      .meta({ description: 'The criterion type.', examples: ['mintAddress'] }),
    addresses: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({ description: 'A token mint.' }),
      )
      .max(128)
      .meta({
        description:
          'The mint of each SPL token transfer, in instruction order. Empty when the transaction has none.',
        examples: [['EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v']],
      }),
  })
  .meta({
    description: 'The token mints of the SPL token transfers a `mintAddress` criterion compared.',
    examples: [
      { type: 'mintAddress', addresses: ['EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'] },
    ],
  })
  .meta({ ref: 'MintAddressObservation' })

export type MintAddressObservation = z.infer<typeof MintAddressObservationSchema>

export const ObservedInstructionSchema = z
  .strictObject({
    index: z
      .int()
      .min(0)
      .meta({
        description: 'Zero-based index of the instruction in the transaction.',
        examples: [1],
      }),
    programId: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The program the instruction invokes.',
        examples: ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
      }),
    instruction: z
      .string()
      .max(256)
      .meta({
        description:
          'The instruction name from the IDL. Omitted when no IDL in the criterion decodes the instruction.',
        examples: ['transfer_checked'],
      })
      .exactOptional(),
    arguments: z
      .array(ObservedArgumentSchema)
      .max(32)
      .meta({
        description:
          'The decoded arguments, in IDL order. Empty when `instruction` is omitted. Only the first 32 arguments are returned.',
      }),
  })
  .meta({
    description: 'A Solana instruction as decoded by a `solData` criterion.',
    examples: [
      {
        index: 1,
        programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
        instruction: 'transfer_checked',
        arguments: [{ name: 'amount', type: 'u64', value: '2000000', truncated: false }],
      },
    ],
  })
  .meta({ ref: 'ObservedInstruction' })

export type ObservedInstruction = z.infer<typeof ObservedInstructionSchema>

export const SolDataObservationSchema = z
  .strictObject({
    type: z.literal('solData').meta({ description: 'The criterion type.', examples: ['solData'] }),
    instructions: z
      .array(ObservedInstructionSchema)
      .max(64)
      .meta({
        description:
          'The instructions that decided the criterion. When the criterion is unmet, this is the first instruction that matched no condition, only. When it is met, this is every instruction, in transaction order.',
      }),
    truncated: z
      .boolean()
      .meta({
        description: 'Whether `instructions` was cut to its first 64 entries.',
        examples: [false],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'SolDataObservation' })

export type SolDataObservation = z.infer<typeof SolDataObservationSchema>

export const SolMessageObservationSchema = z
  .strictObject({
    type: z
      .literal('solMessage')
      .meta({ description: 'The criterion type.', examples: ['solMessage'] }),
    message: ObservedMessageTextSchema,
    encoding: ObservedMessageEncodingSchema,
    truncated: z
      .boolean()
      .meta({
        description:
          'Whether `message` was cut to its first 2048 characters. The expression was matched against the whole message.',
        examples: [false],
      }),
  })
  .meta({
    description:
      "The message a `solMessage` criterion matched its `match` expression against, after decoding the request's base64 `message` when its `encoding` is `base64`.",
    examples: [{ type: 'solMessage', message: 'Hello, world', encoding: 'utf8', truncated: false }],
  })
  .meta({ ref: 'SolMessageObservation' })

export type SolMessageObservation = z.infer<typeof SolMessageObservationSchema>

export const ProgramIdObservationSchema = z
  .strictObject({
    type: z
      .literal('programId')
      .meta({ description: 'The criterion type.', examples: ['programId'] }),
    programIds: z
      .array(
        z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({ description: 'An instruction program ID.' }),
      )
      .max(128)
      .meta({
        description: 'The program ID of each instruction, in instruction order.',
        examples: [
          ['11111111111111111111111111111111', 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'],
        ],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'ProgramIdObservation' })

export type ProgramIdObservation = z.infer<typeof ProgramIdObservationSchema>

export const SolNetworkObservationSchema = z
  .strictObject({
    type: z
      .literal('solNetwork')
      .meta({ description: 'The criterion type.', examples: ['solNetwork'] }),
    network: z
      .string()
      .meta({
        description:
          "The request's `network`. Omitted when the request has none, which no `networks` value matches.",
        examples: ['solana-devnet'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The network a `solNetwork` criterion compared.',
    examples: [{ type: 'solNetwork', network: 'solana-devnet' }],
  })
  .meta({ ref: 'SolNetworkObservation' })

export type SolNetworkObservation = z.infer<typeof SolNetworkObservationSchema>

export const RateLimitCountUsageSchema = z
  .strictObject({
    type: z.literal('count').meta({ description: 'The usage type.', examples: ['count'] }),
    windowCount: z
      .int()
      .min(0)
      .meta({ description: 'Operations counted in the current `window`.', examples: [10] }),
    pendingCount: z
      .int()
      .min(0)
      .meta({
        description:
          'Operations added by earlier units of this simulation request. They are not persisted. Always `0` when `evaluatedUnit` is absent.',
        examples: [0],
      }),
  })
  .meta({
    description:
      'Operation counts for a `maxCount` criterion. The criterion is met when `windowCount + pendingCount + 1 <= maxCount` and unmet when the sum exceeds `maxCount`, where `1` is this operation.',
    examples: [{ type: 'count', windowCount: 10, pendingCount: 0 }],
  })
  .meta({ ref: 'RateLimitCountUsage' })

export type RateLimitCountUsage = z.infer<typeof RateLimitCountUsageSchema>

export const RateLimitValueUsageSchema = z
  .strictObject({
    type: z.literal('value').meta({ description: 'The usage type.', examples: ['value'] }),
    windowCents: z
      .int()
      .min(0)
      .meta({
        description: 'USD value, in cents, counted in the current `window`.',
        examples: [95000],
      }),
    pendingCents: z
      .int()
      .min(0)
      .meta({
        description:
          'USD value, in cents, added by earlier units of this simulation request. It is not persisted. Always `0` when `evaluatedUnit` is absent.',
        examples: [0],
      }),
    operationCents: z
      .int()
      .min(0)
      .meta({
        description: 'The absolute USD value, in cents, of this operation.',
        examples: [12550],
      }),
  })
  .meta({
    description:
      'USD totals, in cents, for a `maxValueCents` criterion. The criterion is met when `windowCents + pendingCents + operationCents <= maxValueCents` and unmet when the sum exceeds `maxValueCents`.',
    examples: [{ type: 'value', windowCents: 95000, pendingCents: 0, operationCents: 12550 }],
  })
  .meta({ ref: 'RateLimitValueUsage' })

export type RateLimitValueUsage = z.infer<typeof RateLimitValueUsageSchema>

export const RateLimitUsageSchema = z
  .xor([
    z.intersection(RateLimitCountUsageSchema, z.object({ type: z.literal('count') })),
    z.intersection(RateLimitValueUsageSchema, z.object({ type: z.literal('value') })),
  ])
  .meta({
    description:
      'The usage totals the criterion compared, discriminated by `type`: `count` when the criterion sets `maxCount`, `value` when it sets `maxValueCents`.',
    examples: [{ type: 'count', windowCount: 10, pendingCount: 0 }],
  })
  .meta({ ref: 'RateLimitUsage' })

export type RateLimitUsage = z.infer<typeof RateLimitUsageSchema>

export const RateLimitingObservationSchema = z
  .strictObject({
    type: z
      .literal('rateLimiting')
      .meta({ description: 'The criterion type.', examples: ['rateLimiting'] }),
    scope: z
      .enum(['project', 'end_user'])
      .meta({
        description:
          'Whose operations the counter totals. `project` counts operations of every account in the project, not only the account in the request. `end_user` counts operations of the end user in the request.',
        examples: ['project'],
      }),
    usage: RateLimitUsageSchema,
  })
  .meta({
    description:
      'The rate-limit usage a `rateLimiting` criterion compared, read without being consumed. The criterion is met when the projected usage stays within the limit and unmet when it exceeds the limit. Totals can change before a real call.',
    examples: [
      {
        type: 'rateLimiting',
        scope: 'project',
        usage: { type: 'count', windowCount: 10, pendingCount: 0 },
      },
    ],
  })
  .meta({ ref: 'RateLimitingObservation' })

export type RateLimitingObservation = z.infer<typeof RateLimitingObservationSchema>

export const PolicyCriterionObservationSchema = z
  .xor([
    z.intersection(EthValueObservationSchema, z.object({ type: z.literal('ethValue') })),
    z.intersection(EvmAddressObservationSchema, z.object({ type: z.literal('evmAddress') })),
    z.intersection(EvmNetworkObservationSchema, z.object({ type: z.literal('evmNetwork') })),
    z.intersection(EvmDataObservationSchema, z.object({ type: z.literal('evmData') })),
    z.intersection(EvmMessageObservationSchema, z.object({ type: z.literal('evmMessage') })),
    z.intersection(
      EvmTypedDataFieldObservationSchema,
      z.object({ type: z.literal('evmTypedDataField') }),
    ),
    z.intersection(
      EvmTypedDataVerifyingContractObservationSchema,
      z.object({ type: z.literal('evmTypedDataVerifyingContract') }),
    ),
    z.intersection(NetUSDChangeObservationSchema, z.object({ type: z.literal('netUSDChange') })),
    z.intersection(SolAddressObservationSchema, z.object({ type: z.literal('solAddress') })),
    z.intersection(SolValueObservationSchema, z.object({ type: z.literal('solValue') })),
    z.intersection(SplAddressObservationSchema, z.object({ type: z.literal('splAddress') })),
    z.intersection(SplValueObservationSchema, z.object({ type: z.literal('splValue') })),
    z.intersection(MintAddressObservationSchema, z.object({ type: z.literal('mintAddress') })),
    z.intersection(SolDataObservationSchema, z.object({ type: z.literal('solData') })),
    z.intersection(SolMessageObservationSchema, z.object({ type: z.literal('solMessage') })),
    z.intersection(ProgramIdObservationSchema, z.object({ type: z.literal('programId') })),
    z.intersection(SolNetworkObservationSchema, z.object({ type: z.literal('solNetwork') })),
    z.intersection(RateLimitingObservationSchema, z.object({ type: z.literal('rateLimiting') })),
  ])
  .meta({
    description:
      "The value taken from the operation that a criterion was compared against, discriminated by the criterion's `type`. Amounts use the criterion's units: integer strings of base units (wei, lamports, or token atomic units) and USD in integer cents, so a unit mistake in a rule shows as a difference in magnitude. A field is omitted when the operation has no such value; each field says when that happens.\nValues come only from the request, the prepared user operation it names, transaction simulation, and the rate-limit counters the criterion reads. These are never returned: signatures, raw transaction bytes, calldata or instruction data beyond the decoded selector, instruction and arguments, the operations or accounts that make up a rate-limit total, and simulation results other than the net USD change. A string longer than its `maxLength` is cut to its first `maxLength` characters and marked `truncated: true`.",
    examples: [{ type: 'evmAddress', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' }],
  })
  .meta({ ref: 'PolicyCriterionObservation' })

export type PolicyCriterionObservation = z.infer<typeof PolicyCriterionObservationSchema>

export const MatchedPolicyRuleSchema = z
  .object({
    policy: EvaluatedPolicySchema,
    ruleIndex: z
      .int()
      .min(0)
      .meta({ description: "Zero-based index into the policy's `rules`.", examples: [1] }),
    rule: RuleSchema.meta({
      description: 'The full rule as defined at the evaluated policy version (`policy.updatedAt`).',
    }),
    observations: z
      .array(PolicyCriterionObservationSchema)
      .meta({
        description:
          'The value each criterion was compared against, index-aligned with `rule.criteria`: `observations[i]` belongs to `rule.criteria[i]` and has the same `type`. Either every criterion has an entry or the field is omitted. Empty when the rule has no criteria.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MatchedPolicyRule' })

export type MatchedPolicyRule = z.infer<typeof MatchedPolicyRuleSchema>

export const PolicyCriterionSchema = z
  .xor([
    z.intersection(EthValueCriterionSchema, z.object({ type: z.literal('ethValue') })),
    z.intersection(EvmAddressCriterionSchema, z.object({ type: z.literal('evmAddress') })),
    z.intersection(EvmNetworkCriterionSchema, z.object({ type: z.literal('evmNetwork') })),
    z.intersection(EvmDataCriterionSchema, z.object({ type: z.literal('evmData') })),
    z.intersection(EvmMessageCriterionSchema, z.object({ type: z.literal('evmMessage') })),
    z.intersection(
      SignEvmTypedDataFieldCriterionSchema,
      z.object({ type: z.literal('evmTypedDataField') }),
    ),
    z.intersection(
      SignEvmTypedDataVerifyingContractCriterionSchema,
      z.object({ type: z.literal('evmTypedDataVerifyingContract') }),
    ),
    z.intersection(NetUSDChangeCriterionSchema, z.object({ type: z.literal('netUSDChange') })),
    z.intersection(SolAddressCriterionSchema, z.object({ type: z.literal('solAddress') })),
    z.intersection(SolValueCriterionSchema, z.object({ type: z.literal('solValue') })),
    z.intersection(SplAddressCriterionSchema, z.object({ type: z.literal('splAddress') })),
    z.intersection(SplValueCriterionSchema, z.object({ type: z.literal('splValue') })),
    z.intersection(MintAddressCriterionSchema, z.object({ type: z.literal('mintAddress') })),
    z.intersection(SolDataCriterionSchema, z.object({ type: z.literal('solData') })),
    z.intersection(SolMessageCriterionSchema, z.object({ type: z.literal('solMessage') })),
    z.intersection(ProgramIdCriterionSchema, z.object({ type: z.literal('programId') })),
    z.intersection(SolNetworkCriterionSchema, z.object({ type: z.literal('solNetwork') })),
  ])
  .meta({
    description: 'The unmet criterion, exactly as defined in the rule, discriminated by `type`.',
    examples: [
      {
        type: 'evmAddress',
        addresses: ['0x000000000000000000000000000000000000dEaD'],
        operator: 'in',
      },
    ],
  })
  .meta({ ref: 'PolicyCriterion' })

export type PolicyCriterion = z.infer<typeof PolicyCriterionSchema>

export const UnmatchedPolicyRuleSchema = z
  .object({
    policy: EvaluatedPolicySchema,
    ruleIndex: z
      .int()
      .min(0)
      .meta({ description: "Zero-based index into the policy's `rules`.", examples: [0] }),
    criterionIndex: z
      .int()
      .min(0)
      .meta({
        description: "Zero-based index into the rule's `criteria` of the first unmet criterion.",
        examples: [1],
      }),
    criterion: PolicyCriterionSchema,
    observed: PolicyCriterionObservationSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UnmatchedPolicyRule' })

export type UnmatchedPolicyRule = z.infer<typeof UnmatchedPolicyRuleSchema>

export const EvaluatedUnitSchema = z
  .strictObject({
    index: z
      .int()
      .min(0)
      .meta({
        description:
          "Zero-based index of the unit. For user operations, this is the index into the operation's `calls`.",
        examples: [2],
      }),
    count: z
      .int()
      .min(2)
      .meta({ description: 'The number of units the operation was split into.', examples: [3] }),
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The Solana signing account of the unit. Omitted for user operations.',
        examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The unit this result describes. Present only when the operation was evaluated as more than one unit: one unit per call for user operations, and one unit per signing account for Solana transactions. Each unit is evaluated against the policies separately, and `matchedRule`, `unmatchedRules`, `evaluatedPolicies`, and every observed value describe this unit only. When `action` is `reject`, this is the first unit that was rejected. When `action` is `accept`, every unit was accepted and this is the last one.',
    examples: [{ index: 2, count: 3 }],
  })
  .meta({ ref: 'EvaluatedUnit' })

export type EvaluatedUnit = z.infer<typeof EvaluatedUnitSchema>

export const PolicySimulationResultSchema = z
  .object({
    action: z
      .enum(['accept', 'reject'])
      .meta({
        description: 'Whether the real operation would be accepted or rejected.',
        examples: ['reject'],
      }),
    reason: z
      .enum(['rule_accepted', 'rule_rejected', 'no_rule_matched', 'no_rule_for_operation'])
      .meta({
        description:
          'Why the operation got its `action`. Each value implies exactly one `action`.\nWithin a policy, a matching `reject` rule overrides any matching `accept` rule, regardless of rule order.\nWith `accept`: `rule_accepted` means `matchedRule` matched all of its criteria, its action is `accept`, and no `reject` rule in the same policy matched. `no_rule_for_operation` means no rule targeted the operation, so it was accepted by default.\nWith `reject`: `rule_rejected` means `matchedRule` matched all of its criteria and its action is `reject`, so the rejection is caused by the entire rule. `no_rule_matched` means at least one rule targeted the operation but none matched, so it was rejected by default; `unmatchedRules` shows the criterion that disqualified each one.',
        examples: ['no_rule_matched'],
      }),
    matchedRule: MatchedPolicyRuleSchema.exactOptional(),
    unmatchedRules: z
      .array(UnmatchedPolicyRuleSchema)
      .meta({
        description:
          'Rules targeting the operation that were evaluated and did not match. Within a policy, `reject` rules are evaluated before `accept` rules, and evaluation stops at `matchedRule`. Rules that were not evaluated are omitted. When there is no `matchedRule`, every rule that targeted the operation appears here. Among matching rules with the same action, the first in policy order is `matchedRule`.',
      }),
    evaluatedPolicies: z
      .array(EvaluatedPolicySchema)
      .meta({
        description:
          'Policies iterated, in order: the project policy, then the account policy. Evaluation stops at the policy containing `matchedRule`. End-user operations consult only the project policy.',
      }),
    evaluatedUnit: EvaluatedUnitSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PolicySimulationResult' })

export type PolicySimulationResult = z.infer<typeof PolicySimulationResultSchema>

export const PausePolicyRequestSchema = z
  .object({
    resumeAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
        examples: ['2026-09-30T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PausePolicyRequest' })

export type PausePolicyRequest = z.infer<typeof PausePolicyRequestSchema>

export const SolanaAccountSchema = z
  .object({
    address: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description: 'The base58 encoded Solana address.',
        examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
      }),
    name: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
      .meta({
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names are guaranteed to be unique across all Solana accounts in the developer's CDP Project.",
        examples: ['my-account'],
      })
      .exactOptional(),
    policies: z
      .array(
        z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      )
      .meta({
        description:
          'The list of policy IDs that apply to the account. This will include both the project-level policy and the account-level policy, if one exists.',
        examples: [['123e4567-e89b-12d3-a456-426614174000']],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The ISO 8601 UTC timestamp at which the account was created.',
        examples: ['2025-03-25T12:00:00Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The ISO 8601 UTC timestamp at which the account was last updated.',
        examples: ['2025-03-26T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SolanaAccount' })

export type SolanaAccount = z.infer<typeof SolanaAccountSchema>

export const ListSolanaTokenBalancesNetworkSchema = z
  .enum(['solana', 'solana-devnet'])
  .meta({
    description: 'The name of the supported Solana networks in human-readable format.',
    examples: ['solana'],
  })
  .meta({ ref: 'ListSolanaTokenBalancesNetwork' })

export type ListSolanaTokenBalancesNetwork = z.infer<typeof ListSolanaTokenBalancesNetworkSchema>

export const SolanaTokenAmountSchema = z
  .object({
    amount: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          "The amount is denominated in the smallest indivisible unit of the token. For SOL, the smallest indivisible unit is lamports (10^-9 SOL). For SPL tokens, the smallest unit is defined by the token's decimals configuration.",
        examples: ['1250000000'],
      }),
    decimals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "'decimals' is the exponential value N that satisfies the equation `amount * 10^-N = standard_denomination`. The standard denomination is the most commonly used denomination for the token.\n- For native SOL, `decimals` is 9 (1 SOL = 10^9 lamports). - For SPL tokens, `decimals` is defined in the token's mint configuration.",
        examples: [9],
      }),
  })
  .meta({
    description: 'Amount of a given Solana token.',
    examples: [{ amount: '1250000000', decimals: 9 }],
  })
  .meta({ ref: 'SolanaTokenAmount' })

export type SolanaTokenAmount = z.infer<typeof SolanaTokenAmountSchema>

export const SolanaTokenSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of this token (ex: SOL, USDC, RAY).\nThe token symbol is not unique. It is possible for two different tokens to have the same symbol.\nFor the native SOL token, this symbol is "SOL". For SPL tokens, this symbol is defined in the token\'s metadata.\nNot all tokens have a symbol. This field will only be populated when the token has metadata available.',
        examples: ['SOL'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this token (ex: "Solana", "USD Coin", "Raydium").\nThe token name is not unique. It is possible for two different tokens to have the same name.\nFor the native SOL token, this name is "Solana". For SPL tokens, this name is defined in the token\'s metadata.\nNot all tokens have a name. This field will only be populated when the token has metadata available.',
        examples: ['Solana'],
      })
      .exactOptional(),
    mintAddress: z
      .string()
      .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
      .meta({
        description:
          'The mint address of the token.\nFor native SOL, the mint address is `So11111111111111111111111111111111111111111`. For SPL tokens, this is the mint address where the token is defined.',
        examples: ['So11111111111111111111111111111111111111111'],
      }),
  })
  .meta({
    description:
      'General information about a Solana token. Includes the mint address, and other identifying information.',
    examples: [
      { symbol: 'SOL', name: 'Solana', mintAddress: 'So11111111111111111111111111111111111111111' },
    ],
  })
  .meta({ ref: 'SolanaToken' })

export type SolanaToken = z.infer<typeof SolanaTokenSchema>

export const SolanaTokenBalanceSchema = z
  .object({ amount: SolanaTokenAmountSchema, token: SolanaTokenSchema })
  .meta({ ref: 'SolanaTokenBalance' })

export type SolanaTokenBalance = z.infer<typeof SolanaTokenBalanceSchema>

export const OnchainDataQuerySchema = z
  .object({
    sql: z
      .string()
      .min(1)
      .max(100000)
      .meta({
        description: 'SQL query to execute against the indexed blockchain data.',
        examples: [
          'SELECT block_number, transaction_hash FROM base.transactions WHERE block_number > 1000000 LIMIT 10',
        ],
      }),
    cache: z
      .object({
        maxAgeMs: z
          .int()
          .min(500)
          .max(900000)
          .default(500)
          .meta({
            description:
              'The maximum tolerable staleness of the query result cache in milliseconds. If a previous execution result of an identical query is older than this age, the query will be re-executed. If the data is less than this age, the result will be returned from cache.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Enables control over how often queries need to be fully re-executed on the backing store.\nThis can be useful in scenarios where API calls might be made frequently, API latency is critical, and some freshness lag (ex: 750ms, 2s, 5s) is tolerable.\nBy default, each query result is returned from cache so long as the result is from an identical query and less than 500ms old. This freshness tolerance can be modified upwards, to a maximum of 900000ms (i.e. 900s, 15m).\n',
        examples: [{ maxAgeMs: 1000 }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to execute a SQL query against indexed blockchain data.' })
  .meta({ ref: 'OnchainDataQuery' })

export type OnchainDataQuery = z.infer<typeof OnchainDataQuerySchema>

export const OnchainDataResultSchema = z
  .object({
    result: z
      .array(
        z
          .any()
          .meta({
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
      )
      .meta({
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
      })
      .exactOptional(),
    schema: z
      .object({
        columns: z
          .array(
            z
              .object({
                name: z.string().meta({ description: 'Column name.' }).exactOptional(),
                type: z
                  .enum([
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
                  ])
                  .meta({ description: 'Column data type (ClickHouse types).' })
                  .exactOptional(),
              })
              .meta({
                examples: [
                  {
                    name: 'event_signature',
                    type: 'String',
                    description: 'The signature of the event.',
                  },
                ],
              }),
          )
          .meta({ description: 'Column definitions.' })
          .exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    metadata: z
      .object({
        cached: z
          .boolean()
          .meta({
            description: 'Whether the result was served from the query result cache.',
            examples: [false],
          })
          .exactOptional(),
        executionTimestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When the query result was executed against the backing store in RFC 3339 format.',
            examples: ['2025-01-01T00:00:00.000Z'],
          })
          .exactOptional(),
        executionTimeMs: z
          .int()
          .meta({ description: 'Query execution time in milliseconds.', examples: [145] })
          .exactOptional(),
        rowCount: z
          .int()
          .meta({ description: 'Number of rows returned.', examples: [2] })
          .exactOptional(),
      })
      .meta({
        description: 'Metadata about query execution.',
        examples: [
          {
            cached: false,
            executionTimestamp: '2025-01-01T00:00:00.000Z',
            executionTimeMs: 145,
            rowCount: 2,
          },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of executing a SQL query.' })
  .meta({ ref: 'OnchainDataResult' })

export type OnchainDataResult = z.infer<typeof OnchainDataResultSchema>

export const OnchainDataColumnSchemaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Column name.', examples: ['event_signature'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Column data type.', examples: ['String'] })
      .exactOptional(),
    nullable: z
      .boolean()
      .meta({ description: 'Whether this column can contain NULL values.', examples: [false] })
      .exactOptional(),
    description: DescriptionSchema.meta({
      description: 'Human-readable description of the column.',
      examples: ['The signature of the decoded event log.'],
    }).exactOptional(),
    indexOrder: z
      .int()
      .meta({
        description:
          'The order of the column in the index. A lower number means the column is more important for the index and should be first in the query.',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OnchainDataColumnSchema' })

export type OnchainDataColumnSchema = z.infer<typeof OnchainDataColumnSchemaSchema>

export const OnchainDataTableSchemaSchema = z
  .object({
    database: z
      .string()
      .meta({
        description: 'The blockchain network database this table belongs to.',
        examples: ['base'],
      })
      .exactOptional(),
    table: z
      .string()
      .meta({ description: 'Table name.', examples: ['events'] })
      .exactOptional(),
    columns: z
      .array(OnchainDataColumnSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OnchainDataTableSchema' })

export type OnchainDataTableSchema = z.infer<typeof OnchainDataTableSchemaSchema>

export const OnchainDataSchemaResponseSchema = z
  .object({
    tables: z
      .array(OnchainDataTableSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema information for available blockchain data tables.' })
  .meta({ ref: 'OnchainDataSchemaResponse' })

export type OnchainDataSchemaResponse = z.infer<typeof OnchainDataSchemaResponseSchema>

export const AccountTokenAddressesResponseSchema = z
  .object({
    accountAddress: z
      .string()
      .meta({
        description: 'The account address that was queried.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      })
      .exactOptional(),
    tokenAddresses: z
      .array(
        z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({ description: 'Token contract address.' }),
      )
      .meta({
        description: 'List of token contract addresses that the account has received.',
        examples: [
          [
            '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
            '0x4200000000000000000000000000000000000006',
            '0x0000000000000000000000000000000000000000',
          ],
        ],
      })
      .exactOptional(),
    totalCount: z
      .int()
      .min(0)
      .meta({ description: 'Total number of unique token addresses discovered.', examples: [15] })
      .exactOptional(),
  })
  .meta({ description: 'Response containing token addresses that an account has received.' })
  .meta({ ref: 'AccountTokenAddressesResponse' })

export type AccountTokenAddressesResponse = z.infer<typeof AccountTokenAddressesResponseSchema>

export const OnchainActivityWebhookResponseLabelsSchema = z
  .looseObject({
    network: z
      .enum(['base-mainnet', 'base-sepolia'])
      .meta({ description: 'Blockchain network being monitored.', examples: ['base-mainnet'] }),
    contract_address: z
      .string()
      .meta({
        description: 'Smart contract address being monitored.',
        examples: ['0xcd1f9777571493aeacb7eae45cd30a226d3e612d'],
      }),
    event_name: z
      .string()
      .meta({ description: 'Decoded contract event name being matched.', examples: ['Burn'] })
      .exactOptional(),
    event_signature: z
      .string()
      .meta({
        description: 'Canonical event signature being matched.',
        examples: ['Transfer(address,address,uint256)'],
      })
      .exactOptional(),
    transaction_from: z
      .string()
      .meta({
        description: 'Transaction sender address being matched.',
        examples: ['0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD'],
      })
      .exactOptional(),
    transaction_to: z
      .string()
      .meta({
        description: 'Transaction recipient address being matched.',
        examples: ['0x61040E143A77F165Ba44543AF4A079F2C809D14b'],
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        !new RegExp('^params\\.').test(key) ||
        z.string().meta({ description: 'Event parameter value being matched.' }).safeParse(value)
          .success,
    ),
  )
  .refine((val) =>
    Object.keys(val).every(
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
  .meta({ description: 'Effective labels returned for `onchain.activity.detected` subscriptions.' })
  .meta({ ref: 'OnchainActivityWebhookResponseLabels' })

export type OnchainActivityWebhookResponseLabels = z.infer<
  typeof OnchainActivityWebhookResponseLabelsSchema
>

export const WalletActivityDetectedWebhookResponseLabelsSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'Effective labels returned for `wallet.activity.detected` subscriptions.' })
  .meta({ ref: 'WalletActivityDetectedWebhookResponseLabels' })

export type WalletActivityDetectedWebhookResponseLabels = z.infer<
  typeof WalletActivityDetectedWebhookResponseLabelsSchema
>

export const WalletActivityMultiWebhookResponseLabelsSchema = z
  .strictObject({
    network: z
      .enum(['base-mainnet', 'base-sepolia'])
      .meta({ description: 'Blockchain network being monitored.', examples: ['base-mainnet'] }),
    wallet_addresses: z
      .string()
      .meta({
        description: 'Comma-separated EVM wallet addresses being monitored.',
        examples: ['0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd'],
      }),
  })
  .meta({ description: 'Effective labels returned for `wallet.activity.multi` subscriptions.' })
  .meta({ ref: 'WalletActivityMultiWebhookResponseLabels' })

export type WalletActivityMultiWebhookResponseLabels = z.infer<
  typeof WalletActivityMultiWebhookResponseLabelsSchema
>

export const HealthServiceSchema = z
  .enum(['payments_acceptance', 'webhooks'])
  .meta({
    description: 'A CDP service whose health and maintenance status are tracked here.',
    examples: ['payments_acceptance'],
  })
  .meta({ ref: 'HealthService' })

export type HealthService = z.infer<typeof HealthServiceSchema>

export const HealthWebhookResponseLabelsSchema = z
  .strictObject({
    service: HealthServiceSchema.meta({
      description: 'Service whose health events are delivered.',
      examples: ['webhooks'],
    }),
  })
  .meta({ description: 'Effective labels returned for `health.*` subscriptions.' })
  .meta({ ref: 'HealthWebhookResponseLabels' })

export type HealthWebhookResponseLabels = z.infer<typeof HealthWebhookResponseLabelsSchema>

export const EntityWebhookResponseLabelsSchema = z
  .strictObject({
    entity: z
      .string()
      .meta({
        description: 'Authenticated entity that owns the subscription.',
        examples: ['entity_123e4567-e89b-12d3-a456-426614174000'],
      }),
  })
  .meta({ description: 'Server-injected labels returned for entity-scoped subscriptions.' })
  .meta({ ref: 'EntityWebhookResponseLabels' })

export type EntityWebhookResponseLabels = z.infer<typeof EntityWebhookResponseLabelsSchema>

export const UserWebhookResponseLabelsSchema = z
  .strictObject({
    user_uuid: z
      .string()
      .meta({
        description: 'Authenticated user whose events are delivered.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    sandbox: z
      .enum(['true', 'false'])
      .meta({
        description:
          'Stringified boolean indicating whether the subscription receives sandbox user events.',
        examples: ['false'],
      }),
  })
  .meta({
    description:
      'Labels returned for user-scoped subscriptions, including the server-injected user UUID.',
  })
  .meta({ ref: 'UserWebhookResponseLabels' })

export type UserWebhookResponseLabels = z.infer<typeof UserWebhookResponseLabelsSchema>

export const ProjectWebhookResponseLabelsSchema = z
  .strictObject({
    project: z
      .string()
      .meta({
        description: 'Authenticated project that owns the subscription.',
        examples: ['project_123e4567-e89b-12d3-a456-426614174000'],
      }),
  })
  .meta({ description: 'Server-injected labels returned for project-scoped subscriptions.' })
  .meta({ ref: 'ProjectWebhookResponseLabels' })

export type ProjectWebhookResponseLabels = z.infer<typeof ProjectWebhookResponseLabelsSchema>

export const WebhookDescriptionSchema = z
  .string()
  .min(0)
  .max(100)
  .meta({
    description:
      'A human-readable description of the webhook subscription.\nMust be at most 100 characters.\n',
    examples: ['Subscription for token transfer events'],
  })
  .meta({ ref: 'WebhookDescription' })

export type WebhookDescription = z.infer<typeof WebhookDescriptionSchema>

export const EventTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'A webhook event type identifier following dot-separated format:\n`<domain>.<entity>.<verb>` (e.g., "onchain.activity.detected").\n',
    examples: ['onchain.activity.detected'],
  })
  .meta({ ref: 'EventType' })

export type EventType = z.infer<typeof EventTypeSchema>

export const WebhookTargetSchema = z
  .object({
    url: UrlSchema.meta({
      description:
        "The webhook URL to deliver events to.\n\nMust be a publicly accessible HTTPS URL that responds to HEAD requests with a 200 status code.\n\nIf the URL is not publicly accessible or doesn't respond to HEAD requests with a 200 status code, the URL will be rejected with a 400.\n",
      examples: ['https://api.example.com/webhooks'],
    }),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional headers to include in webhook requests.',
        examples: [{ Authorization: 'Bearer token123', 'Content-Type': 'application/json' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Target configuration for webhook delivery.\nSpecifies the destination URL and any custom headers to include in webhook requests.\n',
    examples: [
      {
        url: 'https://api.example.com/webhooks',
        headers: { Authorization: 'Bearer token123', 'Content-Type': 'application/json' },
      },
    ],
  })
  .meta({ ref: 'WebhookTarget' })

export type WebhookTarget = z.infer<typeof WebhookTargetSchema>

export const WebhookResponseLabelsSchema = z
  .record(z.string(), z.string())
  .meta({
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
  .meta({ ref: 'WebhookResponseLabels' })

export type WebhookResponseLabels = z.infer<typeof WebhookResponseLabelsSchema>

export const WebhookSubscriptionResponseSchema = z
  .looseObject({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the subscription was created.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the subscription was last updated.',
        examples: ['2025-01-16T14:00:00Z'],
      })
      .exactOptional(),
    description: WebhookDescriptionSchema.exactOptional(),
    eventTypes: z
      .array(EventTypeSchema)
      .meta({
        description:
          'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\n',
        examples: [['onchain.activity.detected']],
      }),
    isEnabled: z
      .boolean()
      .meta({ description: 'Whether the subscription is enabled.', examples: [true] }),
    metadata: z
      .intersection(
        MetadataSchema,
        z.object({
          secret: z
            .uuid()
            .meta({
              description:
                'Use the root-level `secret` field instead. Maintained for backward compatibility only.',
              examples: ['123e4567-e89b-12d3-a456-426614174000'],
              deprecated: true,
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Additional metadata for the subscription.',
        examples: [{ secret: '123e4567-e89b-12d3-a456-426614174000' }],
      })
      .exactOptional(),
    secret: z
      .uuid()
      .meta({
        description: 'Secret for webhook signature validation.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    subscriptionId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the subscription.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    target: WebhookTargetSchema,
    labels: WebhookResponseLabelsSchema.exactOptional(),
  })
  .refine(
    (val) =>
      !z.object({ eventTypes: z.any().exactOptional() }).safeParse(val).success ||
      z.object({ labels: OnchainActivityWebhookResponseLabelsSchema }).safeParse(val).success,
  )
  .refine(
    (val) =>
      z.object({ eventTypes: z.any().exactOptional() }).safeParse(val).success ||
      z.any().safeParse(val).success,
  )
  .meta({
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
  })
  .meta({ ref: 'WebhookSubscriptionResponse' })

export type WebhookSubscriptionResponse = z.infer<typeof WebhookSubscriptionResponseSchema>

export const WebhookSubscriptionListResponseSchema = z
  .intersection(
    z
      .object({
        subscriptions: z
          .array(WebhookSubscriptionResponseSchema)
          .meta({ description: 'The list of webhook subscriptions.' }),
      })
      .meta({ description: 'Response containing a list of webhook subscriptions.' }),
    ListResponseSchema,
  )
  .meta({ ref: 'WebhookSubscriptionListResponse' })

export type WebhookSubscriptionListResponse = z.infer<typeof WebhookSubscriptionListResponseSchema>

export const OnchainActivityWebhookLabelsSchema = z
  .looseObject({
    network: z
      .enum(['base-mainnet', 'base-sepolia'])
      .meta({ description: 'Blockchain network to monitor.', examples: ['base-mainnet'] })
      .exactOptional(),
    contract_address: z
      .string()
      .meta({
        description: 'Smart contract address to monitor.',
        examples: ['0xcd1f9777571493aeacb7eae45cd30a226d3e612d'],
      }),
    event_name: z
      .string()
      .meta({ description: 'Decoded contract event name to match.', examples: ['Burn'] })
      .exactOptional(),
    event_signature: z
      .string()
      .meta({
        description: 'Canonical event signature to match.',
        examples: ['Transfer(address,address,uint256)'],
      })
      .exactOptional(),
    transaction_from: z
      .string()
      .meta({
        description: 'Transaction sender address to match.',
        examples: ['0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD'],
      })
      .exactOptional(),
    transaction_to: z
      .string()
      .meta({
        description: 'Transaction recipient address to match.',
        examples: ['0x61040E143A77F165Ba44543AF4A079F2C809D14b'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length <= 20)
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        !new RegExp('^params\\.').test(key) ||
        z.string().meta({ description: 'Event parameter value to match.' }).safeParse(value)
          .success,
    ),
  )
  .refine((val) =>
    Object.keys(val).every(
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
  .meta({
    description: 'Labels accepted for `onchain.activity.detected` subscriptions.',
    examples: [
      {
        network: 'base-mainnet',
        contract_address: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
        event_name: 'Burn',
      },
    ],
  })
  .meta({ ref: 'OnchainActivityWebhookLabels' })

export type OnchainActivityWebhookLabels = z.infer<typeof OnchainActivityWebhookLabelsSchema>

export const WalletActivityDetectedWebhookLabelsSchema = z
  .union([z.any(), z.any()])
  .meta({
    description: 'Labels accepted for `wallet.activity.detected` subscriptions.',
    examples: [
      { network: 'base-mainnet', 'params.from': '0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD' },
    ],
  })
  .meta({ ref: 'WalletActivityDetectedWebhookLabels' })

export type WalletActivityDetectedWebhookLabels = z.infer<
  typeof WalletActivityDetectedWebhookLabelsSchema
>

export const WalletActivityMultiWebhookLabelsSchema = z
  .strictObject({
    network: z
      .enum(['base-mainnet', 'base-sepolia'])
      .meta({ description: 'Blockchain network to monitor.', examples: ['base-mainnet'] })
      .exactOptional(),
    wallet_addresses: z
      .string()
      .regex(/^0x[0-9a-fA-F]{40}(,0x[0-9a-fA-F]{40})*$/)
      .min(42)
      .max(4299)
      .meta({
        description:
          'Comma-separated EVM wallet addresses to monitor. Each address must be `0x`-prefixed and contain 40 hexadecimal characters. Maximum 100 addresses.',
        examples: [
          '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd,0x61040e143a77f165ba44543af4a079f2c809d14b',
        ],
      }),
  })
  .refine((val) => Object.keys(val).length <= 20)
  .meta({
    description: 'Labels accepted for `wallet.activity.multi` subscriptions.',
    examples: [
      { network: 'base-mainnet', wallet_addresses: '0x3e16d476d8df15e3e776eaa5a46f37ec44c830cd' },
    ],
  })
  .meta({ ref: 'WalletActivityMultiWebhookLabels' })

export type WalletActivityMultiWebhookLabels = z.infer<
  typeof WalletActivityMultiWebhookLabelsSchema
>

export const HealthWebhookLabelsSchema = z
  .strictObject({
    service: HealthServiceSchema.meta({
      description: 'Service whose health events should be delivered.',
      examples: ['webhooks'],
    }),
  })
  .refine((val) => Object.keys(val).length <= 20)
  .meta({
    description: 'Labels accepted for `health.*` subscriptions.',
    examples: [{ service: 'webhooks' }],
  })
  .meta({ ref: 'HealthWebhookLabels' })

export type HealthWebhookLabels = z.infer<typeof HealthWebhookLabelsSchema>

export const UserWebhookLabelsSchema = z
  .strictObject({
    sandbox: z
      .enum(['true', 'false'])
      .meta({
        description: 'Whether to receive sandbox events. Defaults to `"false"` when omitted.',
        examples: ['true'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Labels accepted for `payment_link.*`, `invoicing.*`, and `checkout.*` subscriptions.\nOmit labels or use an empty object to receive production events by default.\nThe `sandbox` label must be supplied if you'd like to receive sandbox events.\n",
    examples: [{ sandbox: 'true' }],
  })
  .meta({ ref: 'UserWebhookLabels' })

export type UserWebhookLabels = z.infer<typeof UserWebhookLabelsSchema>

export const WebhookMetadataSchema = z
  .record(z.string(), z.string().min(1).max(50))
  .meta({
    description:
      'Optional subscription metadata. Up to 10 key/value pairs may be provided. Keys and values must each contain between 1 and 50 characters.',
    examples: [{ foo: 'bar', baz: 'qux' }],
  })
  .meta({ ref: 'WebhookMetadata' })

export type WebhookMetadata = z.infer<typeof WebhookMetadataSchema>

export const WebhookRequestLabelsSchema = z
  .record(z.string(), z.string())
  .meta({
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
  .meta({ ref: 'WebhookRequestLabels' })

export type WebhookRequestLabels = z.infer<typeof WebhookRequestLabelsSchema>

export const WebhookSubscriptionRequestSchema = z
  .looseObject({
    description: WebhookDescriptionSchema.exactOptional(),
    eventTypes: z
      .array(EventTypeSchema)
      .meta({
        description:
          'Types of events to subscribe to. Event types follow a dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created",\n"acceptance.payment_session.authorization_succeeded").\nThe subscription will only receive events matching these types AND the label filter(s).\n',
        examples: [['onchain.activity.detected']],
      }),
    isEnabled: z
      .boolean()
      .meta({ description: 'Whether the subscription is enabled.', examples: [true] }),
    target: WebhookTargetSchema,
    metadata: WebhookMetadataSchema.exactOptional(),
    labels: WebhookRequestLabelsSchema.exactOptional(),
  })
  .refine(
    (val) =>
      !z.object({ eventTypes: z.any().exactOptional() }).safeParse(val).success ||
      z.object({ labels: OnchainActivityWebhookLabelsSchema }).safeParse(val).success,
  )
  .refine(
    (val) =>
      z.object({ eventTypes: z.any().exactOptional() }).safeParse(val).success ||
      z.any().safeParse(val).success,
  )
  .meta({
    description:
      'Request to create a new webhook subscription with support for multi-label filtering.\n',
  })
  .meta({ ref: 'WebhookSubscriptionRequest' })

export type WebhookSubscriptionRequest = z.infer<typeof WebhookSubscriptionRequestSchema>

export const WebhookSubscriptionUpdateRequestSchema = z
  .looseObject({
    description: WebhookDescriptionSchema.exactOptional(),
    eventTypes: z
      .array(EventTypeSchema)
      .meta({
        description:
          'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
        examples: [['onchain.activity.detected']],
      }),
    isEnabled: z
      .boolean()
      .meta({ description: 'Whether the subscription is enabled.', examples: [false] }),
    target: WebhookTargetSchema,
    metadata: WebhookMetadataSchema.exactOptional(),
    labels: WebhookRequestLabelsSchema.meta({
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
    }).exactOptional(),
  })
  .refine(
    (val) =>
      !z.object({ eventTypes: z.any().exactOptional() }).safeParse(val).success ||
      z.object({ labels: OnchainActivityWebhookLabelsSchema }).safeParse(val).success,
  )
  .refine(
    (val) =>
      z.object({ eventTypes: z.any().exactOptional() }).safeParse(val).success ||
      z.any().safeParse(val).success,
  )
  .meta({ description: 'Request to update an existing webhook subscription.\n' })
  .meta({ ref: 'WebhookSubscriptionUpdateRequest' })

export type WebhookSubscriptionUpdateRequest = z.infer<
  typeof WebhookSubscriptionUpdateRequestSchema
>

export const WebhookEventResponseDetailSchema = z
  .object({
    httpCode: z
      .int()
      .meta({ description: 'HTTP status code returned by the webhook target.', examples: [200] })
      .exactOptional(),
    elapsedTimeMs: z
      .int()
      .meta({
        description: 'Round-trip time of the webhook delivery in milliseconds.',
        examples: [142],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'Response body returned by the webhook target.', examples: ['ok'] })
      .exactOptional(),
    errorName: z
      .string()
      .meta({
        description: 'Error name if the delivery failed (e.g., timeout, connection_refused).',
        examples: ['timeout'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Details of the HTTP response received from the webhook target.',
    examples: [{ httpCode: 200, elapsedTimeMs: 142, body: 'ok' }],
  })
  .meta({ ref: 'WebhookEventResponseDetail' })

export type WebhookEventResponseDetail = z.infer<typeof WebhookEventResponseDetailSchema>

export const WebhookEventResponseSchema = z
  .object({
    eventId: z
      .string()
      .meta({
        description: 'Unique identifier for the webhook event.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    eventTypeName: z
      .string()
      .meta({
        description: 'The type of event that was delivered (e.g., "onchain.activity.detected").',
        examples: ['onchain.activity.detected'],
      }),
    status: z
      .enum(['pending', 'processing', 'succeeded', 'failed', 'retrying'])
      .meta({ description: 'Current delivery status of the event.', examples: ['succeeded'] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the event delivery attempt was created.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    succeededAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when the event was successfully delivered. Only present if status is "succeeded".',
        examples: ['2025-01-15T10:30:02Z'],
      })
      .exactOptional(),
    retryCount: z
      .int()
      .meta({ description: 'Number of delivery retry attempts so far.', examples: [0] }),
    response: WebhookEventResponseDetailSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WebhookEventResponse' })

export type WebhookEventResponse = z.infer<typeof WebhookEventResponseSchema>

export const WebhookEventListResponseSchema = z
  .object({
    events: z
      .array(WebhookEventResponseSchema)
      .meta({ description: 'The list of webhook event delivery attempts.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'WebhookEventListResponse' })

export type WebhookEventListResponse = z.infer<typeof WebhookEventListResponseSchema>

export const WebhookMatchStatusSchema = z
  .enum(['retrying', 'abandoned', 'succeeded', 'failed'])
  .meta({
    description:
      'Current state of the matched event.\n\n- `retrying`: The event is currently being retried. For when the next attempt will occur, see `nextAttemptAt`.\n- `abandoned`: The event was abandoned. This means the subscription was disabled during the retry lifecycle.\n- `succeeded`: The event was successfully delivered to the `target` URL.\n- `failed`: The event delivery failed due to reaching the maximum number of retry attempts or other non-retryable failure such as a subscription misconfiguration.',
    examples: ['succeeded'],
  })
  .meta({ ref: 'WebhookMatchStatus' })

export type WebhookMatchStatus = z.infer<typeof WebhookMatchStatusSchema>

export const WebhookDeliveryAttemptSchema = z
  .object({
    result: z
      .enum(['success', 'retryable_failure', 'permanent_failure'])
      .meta({
        description:
          'Outcome of the delivery attempt. The `result` indicates what the webhook system will do next.\n\n- `success`: The delivery succeeded.\n- `retryable_failure`: The delivery encountered a failure that is retryable, such as a timeout, 4xx or 5xx status code, or a transient connection error.\n- `permanent_failure`: The delivery encountered a non-retryable failure, such as a subscription configuration error or a disabled subscription. It will not be retried.\n',
        examples: ['success'],
      }),
    errorMessage: z
      .string()
      .meta({
        description: 'Error message describing the failure, when available.',
        examples: ['Connection timed out.'],
      })
      .exactOptional(),
    attemptedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when this delivery was attempted.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    statusCode: z
      .int32()
      .meta({
        description:
          'HTTP status code returned by the webhook target. This is helpful for debugging delivery attempt errors.\n\nThis value is only supplied if there was a completed outgoing request to the `target` URL and a valid HTTP response was received.\n\nIf the delivery attempt experienced a network error, subscription configuration error, or other error that prevented a status code from being received, this field is omitted.\n',
        examples: [200],
      })
      .exactOptional(),
    attemptNumber: z
      .int32()
      .min(1)
      .meta({
        description:
          'Monotonically increasing attempt number for this matched event. The initial attempt is 1.\n\nA replayed match will have the same `eventId`, a new `matchId`, and a reset `attemptNumber` to 1.\n',
        examples: [1],
      }),
    requestHeaders: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'Name of the header.', examples: ['Authorization'] }),
          value: z
            .string()
            .meta({
              description:
                'Header value. User-supplied headers are always redacted. System-supplied headers are redacted only when sensitive.\n',
              examples: ['********'],
            }),
        }),
      )
      .meta({
        description:
          "Redacted list of headers sent in the request to the `target` URL.\n\nThis list contains both:\n  * The list of headers supplied by the user in the subscription's `headers` field (redacted).\n  * The headers added by the system, such as `Content-Type`, `X-Webhook-Auth`, etc.\n",
        examples: [
          [
            { name: 'Content-Type', value: 'application/json' },
            { name: 'X-Webhook-Auth', value: '********' },
          ],
        ],
      })
      .exactOptional(),
    targetUrl: z
      .string()
      .meta({
        description: 'URL of the webhook target.',
        examples: ['https://example.com/webhook'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Outcome and timing of a single webhook delivery attempt.' })
  .meta({ ref: 'WebhookDeliveryAttempt' })

export type WebhookDeliveryAttempt = z.infer<typeof WebhookDeliveryAttemptSchema>

export const WebhookMatchResponseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the webhook event.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    matchId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the webhook match.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    subscriptionId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the webhook subscription.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    eventType: z
      .string()
      .meta({
        description: 'The type of event that was delivered (e.g., "onchain.activity.detected").',
        examples: ['onchain.activity.detected'],
      }),
    status: WebhookMatchStatusSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when the underlying event was processed by the webhook system.\n\nIf an event is replayed, a new `createdAt` will be recorded at the time of replay.',
        examples: ['2025-01-15T10:30:00Z'],
      }),
    occurredAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when the underlying event actually occurred.\n\nThis is different from `createdAt`, which is the timestamp the event reached the webhook system and matched the subscription.\n\nIf an event is replayed, the `occurredAt` timestamp will remain the same.',
        examples: ['2025-01-15T10:29:58Z'],
      }),
    succeededAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when the matched event was successfully delivered to the `target` URL. Only present if `status` is `succeeded`.',
        examples: ['2025-01-15T10:30:02Z'],
      })
      .exactOptional(),
    attemptCount: z
      .int()
      .meta({
        description:
          'Number of delivery attempts so far.\n\nIncludes the initial attempt and all retry attempts.',
        examples: [1],
      }),
    payload: z
      .object({})
      .meta({
        description: 'The payload of the event.',
        examples: [
          {
            eventId: '00000000-0000-0000-0000-000000000000',
            eventType: 'onchain.activity.detected',
            data: { foo: 'bar' },
          },
        ],
      })
      .exactOptional(),
    latestAttempt: WebhookDeliveryAttemptSchema.exactOptional(),
    nextAttemptAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Timestamp when the matched event will be retried. Only supplied if the matched event's `status` is `retrying`.",
        examples: ['2025-01-15T10:30:02Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WebhookMatchResponse' })

export type WebhookMatchResponse = z.infer<typeof WebhookMatchResponseSchema>

export const WebhookMatchListResponseSchema = z
  .intersection(
    z.object({
      matches: z
        .array(WebhookMatchResponseSchema)
        .meta({
          description:
            'The list of webhook events that match the `subscriptionId` specified.\n\nEvents are sorted by `createdAt` in descending order (most recent first).',
        }),
    }),
    ListResponseSchema,
  )
  .meta({
    description:
      'Response containing a list of webhook events that match the `subscriptionId` specified.',
  })
  .meta({ ref: 'WebhookMatchListResponse' })

export type WebhookMatchListResponse = z.infer<typeof WebhookMatchListResponseSchema>

export const WebhookDeliveryResponseSchema = z
  .object({
    deliveryId: z
      .string()
      .meta({
        description: 'Unique identifier for this delivery attempt.',
        examples: ['507f1f77bcf86cd799439011'],
      }),
    matchId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the webhook match.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the matched webhook event.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    subscriptionId: z
      .uuid()
      .meta({
        description: 'Unique identifier for the webhook subscription.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    attempt: WebhookDeliveryAttemptSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'WebhookDeliveryResponse' })

export type WebhookDeliveryResponse = z.infer<typeof WebhookDeliveryResponseSchema>

export const WebhookDeliveryListResponseSchema = z
  .intersection(
    z.object({
      deliveries: z
        .array(WebhookDeliveryResponseSchema)
        .meta({
          description:
            'The webhook delivery attempts, ordered by attemptedAt in descending order (most recent first).',
        }),
    }),
    ListResponseSchema,
  )
  .meta({ description: 'Response containing a paginated list of webhook delivery attempts.' })
  .meta({ ref: 'WebhookDeliveryListResponse' })

export type WebhookDeliveryListResponse = z.infer<typeof WebhookDeliveryListResponseSchema>

export const X402VerifyInvalidReasonSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The reason the payment is invalid on the x402 protocol.',
    examples: ['insufficient_funds'],
  })
  .meta({ ref: 'x402VerifyInvalidReason' })

export type X402VerifyInvalidReason = z.infer<typeof X402VerifyInvalidReasonSchema>

export const X402VerifyPaymentRejectionSchema = z
  .object({
    isValid: z
      .boolean()
      .meta({ description: 'Indicates whether the payment is valid.', examples: [false] }),
    invalidReason: X402VerifyInvalidReasonSchema,
    invalidMessage: z
      .string()
      .meta({
        description: 'The message describing the invalid reason.',
        examples: ['Insufficient funds'],
      })
      .exactOptional(),
    payer: BlockchainAddressSchema.meta({
      description:
        'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }).exactOptional(),
  })
  .meta({
    description: 'The result when x402 payment verification fails.',
    examples: [
      {
        isValid: false,
        invalidReason: 'insufficient_funds',
        invalidMessage: 'Insufficient funds',
        payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      },
    ],
  })
  .meta({ ref: 'x402VerifyPaymentRejection' })

export type X402VerifyPaymentRejection = z.infer<typeof X402VerifyPaymentRejectionSchema>

export const X402SettleErrorReasonSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The reason the payment settlement errored on the x402 protocol.',
    examples: ['insufficient_funds'],
  })
  .meta({ ref: 'x402SettleErrorReason' })

export type X402SettleErrorReason = z.infer<typeof X402SettleErrorReasonSchema>

export const X402SettlePaymentRejectionSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the payment settlement is successful.',
        examples: [false],
      }),
    errorReason: X402SettleErrorReasonSchema,
    errorMessage: z
      .string()
      .meta({
        description: 'The message describing the error reason.',
        examples: ['Insufficient funds'],
      })
      .exactOptional(),
    payer: BlockchainAddressSchema.meta({
      description:
        'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }).exactOptional(),
    transaction: z
      .string()
      .regex(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
      .meta({
        description:
          'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.\nPopulated even though `success` is `false` when `errorReason` is `settlement_pending`: the transaction broadcast successfully but its receipt could not be retrieved, so the hash is returned for the caller to reconcile before retrying.',
        examples: ['0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9'],
      })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'The network where the settlement occurred.', examples: ['base'] })
      .exactOptional(),
  })
  .meta({
    description: 'The result when x402 payment settlement fails.',
    examples: [
      {
        success: false,
        errorReason: 'insufficient_funds',
        payer: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      },
    ],
  })
  .meta({ ref: 'x402SettlePaymentRejection' })

export type X402SettlePaymentRejection = z.infer<typeof X402SettlePaymentRejectionSchema>

export const X402SupportedPaymentKindSchema = z
  .object({
    x402Version: X402VersionSchema,
    scheme: z
      .enum(['exact', 'upto', 'batch-settlement'])
      .meta({
        description:
          'The scheme of the payment protocol.\n\n- `exact`: pays exactly the amount the payment requirements ask for.\n- `upto`: authorizes a maximum amount and lets the facilitator settle for the actual amount used.\n- `batch-settlement`: uses pre-funded payment channels with off-chain vouchers that servers batch-claim in one on-chain transaction.',
        examples: ['exact'],
      }),
    network: z
      .enum([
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
      ])
      .meta({
        description:
          'The network of the blockchain. The format corresponds to the `x402Version` of the enclosing `x402SupportedPaymentKind`: v1 uses human-readable names (see `X402V1Network`); v2 uses CAIP-2 chain IDs (see `X402V2Network`).',
        examples: ['base'],
      }),
    extra: z
      .any()
      .meta({
        description:
          'The optional additional scheme-specific payment info.\nCommon scheme-specific fields:\n  - `exact` on Solana: `feePayer` (the base58-encoded Solana address that pays transaction fees) and `transactionVersions` (the Solana transaction message versions the facilitator settles, as JSON numbers; currently `[0]`, version 0).\n  - `upto` on EVM: `facilitatorAddress` — the EVM address of the facilitator that the client must bind into the Permit2 witness when constructing the payment payload.\n  - `batch-settlement` on EVM: `receiverAuthorizer` (the EVM address authorized to sign claim batches) and `delegatedRefund` (`true` when cooperative refunds are bound to the authenticated caller).',
        examples: [{ feePayer: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The supported payment kind for the x402 protocol. A kind is comprised of a scheme and a network, which together uniquely identify a way to move money on the x402 protocol. For more details, please see [x402 Schemes](https://github.com/coinbase/x402?tab=readme-ov-file#schemes).',
  })
  .meta({ ref: 'x402SupportedPaymentKind' })

export type X402SupportedPaymentKind = z.infer<typeof X402SupportedPaymentKindSchema>

export const X402ResourceQualitySchema = z
  .object({
    l30DaysTotalCalls: z
      .int()
      .meta({
        description: 'Total number of paid calls to a resource in the last 30 days.',
        examples: [42],
      })
      .exactOptional(),
    l30DaysUniquePayers: z
      .int()
      .meta({
        description: 'Number of unique payers to a resource in the last 30 days.',
        examples: [15],
      })
      .exactOptional(),
    lastCalledAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of the most recent paid call to a resource.',
        examples: ['2024-01-15T10:30:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Quality metrics for a discovered x402 resource.',
    examples: [
      { l30DaysTotalCalls: 42, l30DaysUniquePayers: 15, lastCalledAt: '2024-01-15T10:30:00Z' },
    ],
  })
  .meta({ ref: 'x402ResourceQuality' })

export type X402ResourceQuality = z.infer<typeof X402ResourceQualitySchema>

export const X402DiscoveryResourceSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description: 'The URL of the resource.',
        examples: ['https://api.example.com/weather/forecast'],
      }),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of the resource.',
        examples: ['Real-time weather forecast data'],
      })
      .exactOptional(),
    type: z
      .enum(['http', 'mcp'])
      .meta({ description: 'Communication protocol (e.g., "http", "mcp").', examples: ['http'] }),
    x402Version: X402VersionSchema,
    lastUpdated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last update.', examples: ['2024-01-15T10:30:00Z'] })
      .exactOptional(),
    accepts: z
      .array(X402PaymentRequirementsSchema)
      .meta({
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
      })
      .exactOptional(),
    extensions: z
      .any()
      .meta({
        description:
          'Map of x402 protocol extensions supported by the resource, keyed by extension name.',
        examples: [{ bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} } }],
      })
      .exactOptional(),
    quality: X402ResourceQualitySchema.exactOptional(),
    serviceName: z
      .string()
      .meta({
        description:
          'Display name of the service this resource belongs to. This is a free-form\nlabel for grouping and presentation only — it is not a stable identifier, and two resources\nsharing the same `serviceName` are not guaranteed to belong to the same logical service.\n',
        examples: ['Weather API'],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Low-cardinality string labels associated with the resource for client-side\nfiltering and display. Values are free-form (no controlled vocabulary) and case-sensitive.\nOrder is not significant and duplicates are not expected.\n',
        examples: [['weather', 'data']],
      })
      .exactOptional(),
    bundleSlugs: z
      .array(
        z
          .string()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .max(64),
      )
      .max(50)
      .meta({
        description:
          'Slugs of the curated x402 bundles this resource belongs to. A bundle is an ordered, named grouping of curated resources covering a common agent workflow. Present only for Coinbase-curated resources (`curated: true`); omitted when the resource is not curated or is not a member of any bundle.',
        examples: [['defi-trading']],
      })
      .exactOptional(),
    iconUrl: UrlSchema.meta({
      description:
        'URL of a square icon representing the service this resource belongs to. Distinct from a\nbrand logo: this is intended for compact, list-view rendering (favicon-style) and is\nnormalized to a square aspect ratio at ingestion. The image is moderated and re-hosted by\nCoinbase, so the URL is stable and safe to render directly in clients. Omitted when the\nprovider did not supply an icon, when the supplied icon failed moderation, or when image\nprocessing was unavailable at ingestion time.\n',
      examples: ['https://res.cloudinary.com/bdb-prod/image/upload/...'],
    }).exactOptional(),
    curated: z
      .boolean()
      .meta({
        description:
          'Whether this resource is a Coinbase-curated endpoint. Curated endpoints have passed the\npartner-admission and verification bar and surface higher in search and listing results.\nOmitted (treated as `false`) when the resource is not curated.\n',
        examples: [true],
      })
      .exactOptional(),
    skillUrl: UrlSchema.meta({
      description:
        'URL of the SKILL.md document describing how to use this resource. Omitted when the resource\nhas no associated skill document.\n',
      examples: ['https://skills.cdp.coinbase.com/weather-api/SKILL.md'],
    }).exactOptional(),
  })
  .meta({
    description:
      "A single discovered x402 resource. Its fields come from three sources:\n\n- **x402 protocol** — negotiated from the resource's payment-required response: `resource`,\n  `type`, `x402Version`, `accepts`, `extensions`.\n- **Provider-supplied** — metadata published by the resource owner: `description`,\n  `serviceName`, `tags`.\n- **Coinbase-derived** — added during ingestion and curation: `iconUrl`, `quality`,\n  `lastUpdated`, and (for Coinbase-curated endpoints only) `curated`, `skillUrl` (a\n  Coinbase-authored SKILL.md), and `bundleSlugs`.\n",
  })
  .meta({ ref: 'x402DiscoveryResource' })

export type X402DiscoveryResource = z.infer<typeof X402DiscoveryResourceSchema>

export const X402DiscoveryResourcesResponseSchema = z
  .object({
    x402Version: X402VersionSchema,
    items: z
      .array(X402DiscoveryResourceSchema)
      .meta({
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
    pagination: z
      .object({
        limit: z
          .int()
          .meta({
            description: 'The number of discovered x402 resources to return per page.',
            examples: [100],
          })
          .exactOptional(),
        offset: z
          .int()
          .meta({
            description: 'The offset of the first discovered x402 resource to return.',
            examples: [0],
          })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'The total number of discovered x402 resources.', examples: [1000] })
          .exactOptional(),
      })
      .meta({
        description: 'Pagination information for the response.',
        examples: [{ limit: 100, offset: 0, total: 1000 }],
      }),
  })
  .meta({ description: 'Response containing discovered x402 resources.' })
  .meta({ ref: 'x402DiscoveryResourcesResponse' })

export type X402DiscoveryResourcesResponse = z.infer<typeof X402DiscoveryResourcesResponseSchema>

export const X402DiscoveryMerchantResponseSchema = z
  .object({
    x402Version: X402VersionSchema,
    payTo: BlockchainAddressSchema,
    resources: z
      .array(X402DiscoveryResourceSchema)
      .meta({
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
    pagination: z
      .object({
        limit: z
          .int()
          .meta({ description: 'The number of resources returned per page.', examples: [20] })
          .exactOptional(),
        offset: z
          .int()
          .meta({ description: 'The offset of the first resource returned.', examples: [0] })
          .exactOptional(),
        total: z
          .int()
          .meta({
            description:
              "The total number of resources associated with the merchant's payTo address.",
            examples: [10],
          })
          .exactOptional(),
      })
      .meta({
        description: 'Pagination information for the response.',
        examples: [{ limit: 20, offset: 0, total: 10 }],
      }),
  })
  .meta({
    description:
      'Response containing x402 resources associated with a merchant payment address. The resources list is empty when no active resources are found.',
  })
  .meta({ ref: 'x402DiscoveryMerchantResponse' })

export type X402DiscoveryMerchantResponse = z.infer<typeof X402DiscoveryMerchantResponseSchema>

export const X402SearchResourcesResponseSchema = z
  .object({
    resources: z
      .array(X402DiscoveryResourceSchema)
      .meta({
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
    partialResults: z
      .boolean()
      .meta({
        description:
          'Indicates whether the result set was truncated because there were more results than the requested limit.',
        examples: [false],
      }),
    searchMethod: z
      .enum(['text', 'vector', 'hybrid'])
      .meta({
        description:
          'The search method used to retrieve the results (e.g., "text", "vector", "hybrid").',
        examples: ['text'],
      })
      .exactOptional(),
    x402Version: X402VersionSchema,
  })
  .meta({ description: 'Response from a search for x402 resources.' })
  .meta({ ref: 'x402SearchResourcesResponse' })

export type X402SearchResourcesResponse = z.infer<typeof X402SearchResourcesResponseSchema>

export const X402McpRequestSchema = z
  .object({
    jsonrpc: z
      .literal('2.0')
      .meta({ description: 'JSON-RPC version, must be "2.0".', examples: ['2.0'] }),
    id: z
      .xor([z.string(), z.int()])
      .meta({ description: 'Request identifier.', examples: [1] })
      .exactOptional(),
    method: z.string().meta({ description: 'The MCP method to invoke.', examples: ['tools/list'] }),
    params: z
      .any()
      .meta({ description: 'Optional parameters for the method.', examples: [{}] })
      .exactOptional(),
  })
  .meta({ description: 'A JSON-RPC 2.0 request for the Model Context Protocol.' })
  .meta({ ref: 'x402McpRequest' })

export type X402McpRequest = z.infer<typeof X402McpRequestSchema>

export const X402McpErrorSchema = z
  .object({
    code: z.int().meta({ description: 'Error code.', examples: [-32600] }),
    message: z.string().meta({ description: 'Error message.', examples: ['Invalid Request'] }),
    data: z
      .any()
      .meta({ description: 'Additional error data.', examples: [{}] })
      .exactOptional(),
  })
  .meta({
    description: 'JSON-RPC 2.0 error object.',
    examples: [{ code: -32600, message: 'Invalid Request', data: {} }],
  })
  .meta({ ref: 'x402McpError' })

export type X402McpError = z.infer<typeof X402McpErrorSchema>

export const X402McpResponseSchema = z
  .object({
    jsonrpc: z.literal('2.0').meta({ description: 'JSON-RPC version.', examples: ['2.0'] }),
    id: z
      .xor([z.string(), z.int()])
      .nullable()
      .meta({
        description: 'Request identifier (matches the request ID, null for notifications).',
        examples: [1],
      })
      .exactOptional(),
    result: z
      .any()
      .meta({
        description: 'The result of the method call (present on success).',
        examples: [{ tools: [] }],
      })
      .exactOptional(),
    error: X402McpErrorSchema.exactOptional(),
  })
  .meta({ description: 'A JSON-RPC 2.0 response for the Model Context Protocol.' })
  .meta({ ref: 'x402McpResponse' })

export type X402McpResponse = z.infer<typeof X402McpResponseSchema>

export const X402BundleSchema = z
  .object({
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .max(64)
      .meta({
        description:
          'The stable, unique, URL-safe identifier for the bundle. Used as the path segment in `GET /v2/x402/discovery/bundles/{bundleSlug}`.',
        examples: ['defi-trading'],
      }),
    name: z
      .string()
      .meta({
        description: 'The human-readable display name of the bundle.',
        examples: ['DeFi Trading'],
      }),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of the workflow the bundle covers.',
        examples: ['Endpoints for discovering prices, routing swaps, and settling trades onchain.'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A curated workflow bundle: an ordered, named grouping of curated x402 resources that together cover a common agent workflow. This metadata shape is returned by the bundle list endpoint; the per-bundle detail endpoint additionally returns the joined member resources.',
  })
  .meta({ ref: 'x402Bundle' })

export type X402Bundle = z.infer<typeof X402BundleSchema>

export const X402BundlesResponseSchema = z
  .object({
    bundles: z
      .array(X402BundleSchema)
      .max(50)
      .meta({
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
  })
  .meta({
    description:
      'Response containing the available curated x402 bundles. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.',
  })
  .meta({ ref: 'x402BundlesResponse' })

export type X402BundlesResponse = z.infer<typeof X402BundlesResponseSchema>

export const X402BundleResponseSchema = z
  .intersection(
    X402BundleSchema,
    z.object({
      resources: z
        .array(X402DiscoveryResourceSchema)
        .max(50)
        .meta({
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
  )
  .meta({
    description:
      "Response containing a single curated bundle's metadata and its ordered member resources. Members are the bundle's curated endpoints joined to their full discovery metadata, in bundle-defined order. Unlike x402 protocol discovery and search responses, bundle responses omit `x402Version` because bundles are CDP-curated metadata, not protocol negotiation payloads.",
  })
  .meta({ ref: 'x402BundleResponse' })

export type X402BundleResponse = z.infer<typeof X402BundleResponseSchema>

export const X402ValidateRequestSchema = z
  .object({
    resource: HttpsUrlSchema.meta({
      description: 'HTTPS URL of the x402 endpoint to validate. Must use the `https://` scheme.',
      examples: ['https://api.example.com/weather/forecast'],
    }),
    method: z
      .enum(['GET', 'POST'])
      .default('GET')
      .meta({
        description:
          'The HTTP method used to probe the endpoint. Only GET and POST are supported; other verbs are intentionally rejected because x402 resources are expected to respond to these methods.',
        examples: ['GET'],
      })
      .exactOptional(),
  })
  .meta({
    description: "Request to validate an x402 endpoint's bazaar-discovery configuration.",
    examples: [{ resource: 'https://api.example.com/weather/forecast', method: 'GET' }],
  })
  .meta({ ref: 'x402ValidateRequest' })

export type X402ValidateRequest = z.infer<typeof X402ValidateRequestSchema>

export const X402ValidateCheckSchema = z
  .object({
    check: z
      .enum(['reachable', 'returns_402', 'has_bazaar_extension', 'parse'])
      .meta({
        description:
          'The name of the preflight check. New values may be added in future versions; clients should handle unknown values gracefully.',
        examples: ['returns_402'],
      }),
    passed: z.boolean().meta({ description: 'Whether the check passed.', examples: [true] }),
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation of the check result.',
        examples: ['Endpoint responded with HTTP 402 Payment Required.'],
      }),
    expected: z
      .string()
      .meta({ description: 'The value the check expected, when applicable.', examples: ['402'] })
      .exactOptional(),
    actual: z
      .string()
      .meta({ description: 'The value the check observed, when applicable.', examples: ['402'] })
      .exactOptional(),
    severity: z
      .enum(['required', 'advisory'])
      .meta({
        description:
          'Whether this check is a hard indexing requirement or a quality recommendation. A `required` check affects validity when it fails. An `advisory` check (for example, a missing output schema) is a suggestion to improve discoverability and does not make the endpoint invalid.',
        examples: ['required'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402ValidateCheck' })

export type X402ValidateCheck = z.infer<typeof X402ValidateCheckSchema>

export const X402ValidateSimulationSchema = z
  .object({
    outcome: z
      .enum(['accepted', 'rejected'])
      .meta({
        description:
          'The simulated facilitator outcome: `accepted` if the facilitator would index the resource, or `rejected` if it would reject it.',
        examples: ['accepted'],
      }),
    rejectionReason: z
      .string()
      .meta({
        description:
          'The reason the resource would be rejected, present only when `outcome` is `rejected`.',
        examples: ['Resource is missing a supported payment scheme.'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The simulated facilitator decision for the x402 endpoint.',
    examples: [{ outcome: 'accepted' }],
  })
  .meta({ ref: 'x402ValidateSimulation' })

export type X402ValidateSimulation = z.infer<typeof X402ValidateSimulationSchema>

export const X402ValidateIndexSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'Whether the indexed resource is active and served in discovery results.',
        examples: [true],
      }),
    lastCrawledAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the endpoint was last crawled, or `null` if it has been indexed but not yet crawled.',
        examples: ['2026-06-01T12:00:00Z'],
      }),
    quality: X402ResourceQualitySchema.meta({
      description:
        'Quality metrics for the indexed resource, present only when the endpoint has call history.',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'x402ValidateIndex' })

export type X402ValidateIndex = z.infer<typeof X402ValidateIndexSchema>

export const X402ValidateResponseSchema = z
  .object({
    valid: z
      .boolean()
      .meta({
        description:
          'Whether the endpoint is valid: all preflight checks passed and the facilitator would index the resource.',
        examples: [true],
      }),
    statusCode: z
      .int()
      .nullable()
      .meta({
        description:
          'The HTTP status code returned by the endpoint, or `null` if the endpoint was not reachable.',
        examples: [402],
      }),
    x402Version: z
      .int()
      .nullable()
      .meta({
        description:
          'The x402 protocol version advertised by the endpoint, or `null` if it could not be determined. Intentionally a bare integer rather than the `X402Version` enum so the validator can surface unsupported or malformed version values returned by non-conforming endpoints.',
        examples: [2],
      }),
    preflight: z
      .array(X402ValidateCheckSchema)
      .meta({
        description:
          'All check results in run order. Well-known check names are `reachable`, `returns_402`, `has_bazaar_extension`, and `parse`. Additional checks may be added in future versions.',
      }),
    paymentRequirements: X402PaymentRequirementsSchema.nullable().meta({
      description:
        'The raw decoded payment requirements returned by the endpoint, or `null` if the endpoint was not reachable or did not return a parseable 402 payload. Lets sellers inspect exactly what their endpoint is advertising.',
    }),
    bazaarExtension: z
      .any()
      .nullable()
      .meta({
        description:
          "The `extensions.bazaar` block from the endpoint's discovery metadata, or `null` if the bazaar extension was absent or the endpoint was not reachable. Lets sellers verify the discovery configuration their endpoint is advertising.",
        examples: [{ info: { input: { type: 'http', method: 'GET' } }, schema: {} }],
      }),
    simulation: X402ValidateSimulationSchema,
    index: X402ValidateIndexSchema.nullable().meta({
      description:
        'Bazaar index status for the endpoint, or `null` if the endpoint is not yet indexed. Present on every response regardless of simulation outcome.',
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'x402ValidateResponse' })

export type X402ValidateResponse = z.infer<typeof X402ValidateResponseSchema>

export const InitiateOnrampVerificationRequestSchema = z
  .object({
    channel: z
      .enum(['sms', 'email'])
      .meta({ description: 'The OTP delivery channel.', examples: ['sms'] }),
    destination: z
      .xor([PhoneNumberSchema, EmailSchema])
      .meta({
        description: 'The phone number or email address to send the OTP to.',
        examples: ['+12055555555'],
      }),
  })
  .meta({ description: 'Request body for initiating an onramp OTP verification.' })
  .meta({ ref: 'InitiateOnrampVerificationRequest' })

export type InitiateOnrampVerificationRequest = z.infer<
  typeof InitiateOnrampVerificationRequestSchema
>

export const OnrampVerificationIdSchema = z
  .string()
  .regex(/^onramp_verification_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .meta({
    description:
      'A unique identifier for an onramp verification record, in the format `onramp_verification_<uuid>`.',
    examples: ['onramp_verification_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
  })
  .meta({ ref: 'OnrampVerificationId' })

export type OnrampVerificationId = z.infer<typeof OnrampVerificationIdSchema>

export const OnrampVerificationInitiationSchema = z
  .object({
    verificationId: OnrampVerificationIdSchema.meta({
      description:
        'Identifier returned by this endpoint. Pass to the Submit Onramp Verification endpoint along with the OTP code within 10 minutes.',
      examples: ['onramp_verification_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    otpExpiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The deadline for submitting the OTP code (10 minutes from now).',
        examples: ['2025-04-24T00:10:00Z'],
      }),
  })
  .meta({ description: 'The result of initiating an onramp OTP verification.' })
  .meta({ ref: 'OnrampVerificationInitiation' })

export type OnrampVerificationInitiation = z.infer<typeof OnrampVerificationInitiationSchema>

export const SubmitOnrampVerificationRequestSchema = z
  .object({
    otpCode: z
      .string()
      .regex(/^\d{6}$/)
      .meta({ description: 'The 6-digit OTP code the user received.', examples: ['123456'] }),
  })
  .meta({
    description: 'Request body for submitting an OTP code to complete an onramp verification.',
  })
  .meta({ ref: 'SubmitOnrampVerificationRequest' })

export type SubmitOnrampVerificationRequest = z.infer<typeof SubmitOnrampVerificationRequestSchema>

export const OnrampVerificationConfirmationSchema = z
  .object({
    verificationId: OnrampVerificationIdSchema.meta({
      description:
        "The same verification ID. Store on the user's device and pass to the Create Onramp Order endpoint. Valid for 60 days.",
      examples: ['onramp_verification_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
    verificationExpiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this verification expires for order placement.',
        examples: ['2025-06-23T00:00:00Z'],
      }),
  })
  .meta({ description: 'The result of successfully submitting an onramp OTP verification.' })
  .meta({ ref: 'OnrampVerificationConfirmation' })

export type OnrampVerificationConfirmation = z.infer<typeof OnrampVerificationConfirmationSchema>

export const OnrampOrderPaymentMethodTypeIdSchema = z
  .enum(['GUEST_CHECKOUT_APPLE_PAY', 'GUEST_CHECKOUT_GOOGLE_PAY'])
  .meta({
    description: 'The type of payment method to be used to complete an onramp order.',
    examples: ['GUEST_CHECKOUT_APPLE_PAY'],
  })
  .meta({ ref: 'OnrampOrderPaymentMethodTypeId' })

export type OnrampOrderPaymentMethodTypeId = z.infer<typeof OnrampOrderPaymentMethodTypeIdSchema>

export const OnrampUserAuthTokenSchema = z
  .string()
  .meta({
    description:
      'A reusable, PII-free token issued after a user completes verification in the embedded onramp flow. It encodes only the underlying verification IDs, no personal information. Pass it on subsequent orders to take a returning user straight to the pay button, skipping OTP when checking out to the same wallet.\n\nIn the embedded flow, `phoneNumber`, `email`, `phoneNumberVerifiedAt`, and `agreementAcceptedAt` are handled by Coinbase in the hosted popup and may be omitted from the request even though they are required for the standard partner-verified flow. Reuse is best-effort: an invalid, expired, or different-wallet token still requires the user to verify. Valid for 60 days.',
    examples: ['eyJ2ZXJpZmljYXRpb25JZHMiOlsidl9hYmMxMjMiLCJ2X2RlZjQ1NiJdfQ=='],
  })
  .meta({ ref: 'OnrampUserAuthToken' })

export type OnrampUserAuthToken = z.infer<typeof OnrampUserAuthTokenSchema>

export const OnrampOrderFeeSchema = z
  .object({
    type: z
      .enum(['FEE_TYPE_NETWORK', 'FEE_TYPE_EXCHANGE'])
      .meta({ description: 'The type of fee.', examples: ['FEE_TYPE_NETWORK'] }),
    amount: z.string().meta({ description: 'The amount of the fee.', examples: ['0.95'] }),
    currency: z.string().meta({ description: 'The currency of the fee.', examples: ['USDC'] }),
  })
  .meta({ description: 'A fee associated with an order.' })
  .meta({ ref: 'OnrampOrderFee' })

export type OnrampOrderFee = z.infer<typeof OnrampOrderFeeSchema>

export const OnrampOrderStatusSchema = z
  .enum([
    'ONRAMP_ORDER_STATUS_PENDING_AUTH',
    'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION',
    'ONRAMP_ORDER_STATUS_PENDING_PAYMENT',
    'ONRAMP_ORDER_STATUS_PROCESSING',
    'ONRAMP_ORDER_STATUS_COMPLETED',
    'ONRAMP_ORDER_STATUS_FAILED',
  ])
  .meta({
    description: 'The status of an onramp order.',
    examples: ['ONRAMP_ORDER_STATUS_COMPLETED'],
  })
  .meta({ ref: 'OnrampOrderStatus' })

export type OnrampOrderStatus = z.infer<typeof OnrampOrderStatusSchema>

export const OnrampOrderSchema = z
  .object({
    orderId: z
      .string()
      .meta({
        description: 'The ID of the onramp order.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    paymentTotal: z
      .string()
      .meta({
        description: 'The total amount of fiat to be paid, inclusive of any fees.',
        examples: ['100.75'],
      }),
    paymentSubtotal: z
      .string()
      .meta({ description: 'The amount of fiat to be converted to crypto.', examples: ['100'] }),
    paymentCurrency: z
      .string()
      .meta({ description: 'The fiat currency to be converted to crypto.', examples: ['USD'] }),
    paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
    purchaseAmount: z
      .string()
      .meta({ description: 'The amount of crypto to be purchased.', examples: ['100.000000'] }),
    purchaseCurrency: z
      .string()
      .meta({ description: 'The crypto currency to be purchased.', examples: ['USDC'] }),
    fees: z.array(OnrampOrderFeeSchema).meta({
      description: 'The fees associated with the order.',
      examples: [
        [
          { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
          { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
        ],
      ],
    }),
    exchangeRate: z
      .string()
      .meta({
        description:
          'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
        examples: ['1'],
      }),
    destinationAddress: BlockchainAddressSchema.meta({
      description: 'The destination address to send the crypto to.',
      examples: ['0x71C7656EC7ab88b098defB751B7401B5f6d8976F'],
    }),
    destinationNetwork: z
      .string()
      .meta({ description: 'The network to send the crypto on.', examples: ['base'] }),
    status: OnrampOrderStatusSchema,
    txHash: z
      .string()
      .meta({
        description:
          'The transaction hash of the order (only available once crypto has been sent).',
        examples: ['0x363cd3b3d4f49497cf5076150cd709307b90e9fc897fdd623546ea7b9313cecb'],
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'The date and time the order was created.',
        examples: ['2025-04-24T00:00:00Z'],
      }),
    updatedAt: z
      .string()
      .meta({
        description: 'The date and time the order was last updated.',
        examples: ['2025-04-24T00:00:00Z'],
      }),
    partnerUserRef: z
      .string()
      .meta({ description: 'The partner user reference ID.', examples: ['user123'] })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description:
          'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
        examples: ['1f1c19e8-d0e9-6443-b706-92a4d033d043'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An Onramp order.' })
  .meta({ ref: 'OnrampOrder' })

export type OnrampOrder = z.infer<typeof OnrampOrderSchema>

export const OnrampPaymentLinkTypeSchema = z
  .enum([
    'PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON',
    'PAYMENT_LINK_TYPE_GOOGLE_PAY_BUTTON',
    'PAYMENT_LINK_TYPE_EMBEDDED_ORDER',
  ])
  .meta({
    description: 'The type of payment link.',
    examples: ['PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON'],
  })
  .meta({ ref: 'OnrampPaymentLinkType' })

export type OnrampPaymentLinkType = z.infer<typeof OnrampPaymentLinkTypeSchema>

export const OnrampPaymentLinkSchema = z
  .object({
    url: UrlSchema.meta({
      description:
        'The URL to the hosted widget the user should be redirected to. For certain payment link types you can append your own redirect_url query parameter to this URL to ensure the user is redirected back to your app after the widget completes.',
      examples: [
        'https://pay.coinbase.com/v2/api-onramp/apple-pay?sessionToken=MWYwNWQwODktZTZlYy02OTdlLTgzZTYtMTI3NzcyOWJhNjM3',
      ],
    }),
    paymentLinkType: OnrampPaymentLinkTypeSchema,
  })
  .meta({
    description:
      'A payment link to pay for an order.\n\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp-&-offramp/onramp-apis/onramp-overview) for details on how to integrate with the different payment link types.',
  })
  .meta({ ref: 'OnrampPaymentLink' })

export type OnrampPaymentLink = z.infer<typeof OnrampPaymentLinkSchema>

export const OnrampQuotePaymentMethodTypeIdSchema = z
  .enum(['CARD', 'ACH', 'APPLE_PAY', 'GOOGLE_PAY', 'PAYPAL', 'FIAT_WALLET', 'CRYPTO_WALLET'])
  .meta({
    description: 'The type of payment method used to generate the onramp quote.',
    examples: ['CARD'],
  })
  .meta({ ref: 'OnrampQuotePaymentMethodTypeId' })

export type OnrampQuotePaymentMethodTypeId = z.infer<typeof OnrampQuotePaymentMethodTypeIdSchema>

export const UriSchema = z
  .url()
  .regex(/^.*:\/\/.*$/)
  .min(5)
  .max(2048)
  .meta({ description: 'A valid URI.', examples: ['foo://bar'] })
  .meta({ ref: 'Uri' })

export type Uri = z.infer<typeof UriSchema>

export const OnrampSessionRequestSchema = z
  .object({
    purchaseCurrency: z
      .string()
      .meta({
        description:
          "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`) of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
        examples: ['USDC'],
      }),
    destinationNetwork: z
      .string()
      .meta({
        description:
          "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
        examples: ['base'],
      }),
    destinationAddress: BlockchainAddressSchema.meta({
      description: 'The address the purchased crypto will be sent to.',
      examples: ['0x1234567890abcdef1234567890abcdef12345678'],
    }),
    paymentAmount: z
      .string()
      .meta({
        description:
          'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount of the payment currency.',
        examples: ['100.00'],
      })
      .exactOptional(),
    purchaseAmount: z
      .string()
      .meta({
        description:
          'A string representing the amount of crypto the user wishes to purchase. When using this parameter, the returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase currency.',
        examples: ['10.000000'],
      })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .meta({ description: 'The fiat currency to be converted to crypto.', examples: ['USD'] })
      .exactOptional(),
    paymentMethod: OnrampQuotePaymentMethodTypeIdSchema.exactOptional(),
    country: z
      .string()
      .meta({ description: 'The ISO 3166-1 two letter country code (e.g. US).', examples: ['US'] })
      .exactOptional(),
    subdivision: z
      .string()
      .meta({
        description: 'The ISO 3166-2 two letter state code (e.g. NY). Only required for US.',
        examples: ['NY'],
      })
      .exactOptional(),
    redirectUrl: UriSchema.meta({
      description:
        'URI to redirect the user to after they complete or dismiss the transaction. Embedded in the returned onramp URL as a query parameter.',
      examples: ['https://example.com/success'],
    }).exactOptional(),
    clientIp: z
      .string()
      .meta({
        description: 'The IP address of the end user requesting the onramp transaction.',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    partnerUserRef: z
      .string()
      .meta({
        description:
          'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
        examples: ['user-1234'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Common request parameters shared by [Create Onramp Session](#operation/createOnrampSession) and [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge).',
  })
  .meta({ ref: 'OnrampSessionRequest' })

export type OnrampSessionRequest = z.infer<typeof OnrampSessionRequestSchema>

export const OnrampSessionSchema = z
  .object({
    onrampUrl: UrlSchema.meta({
      description: 'Ready-to-use onramp URL.',
      examples: ['https://pay.coinbase.com/buy?sessionToken=abc123F'],
    }),
  })
  .meta({
    description: 'An onramp session containing a ready-to-use onramp URL.',
    examples: [{ onrampUrl: 'https://pay.coinbase.com/buy?sessionToken=abc123F' }],
  })
  .meta({ ref: 'OnrampSession' })

export type OnrampSession = z.infer<typeof OnrampSessionSchema>

export const OnrampQuoteSchema = z
  .object({
    paymentTotal: z
      .string()
      .meta({
        description: 'The total amount of fiat to be paid, inclusive of any fees.',
        examples: ['100.75'],
      }),
    paymentSubtotal: z
      .string()
      .meta({ description: 'The amount of fiat to be converted to crypto.', examples: ['100.00'] }),
    paymentCurrency: z
      .string()
      .meta({ description: 'The fiat currency to be converted to crypto.', examples: ['USD'] }),
    purchaseAmount: z
      .string()
      .meta({ description: 'The amount of crypto to be purchased.', examples: ['100.000000'] }),
    purchaseCurrency: z
      .string()
      .meta({ description: 'The crypto currency to be purchased.', examples: ['USDC'] }),
    destinationNetwork: z
      .string()
      .meta({ description: 'The network to send the crypto on.', examples: ['base'] }),
    fees: z.array(OnrampOrderFeeSchema).meta({
      description: 'The fees associated with the quote.',
      examples: [
        [
          { type: 'FEE_TYPE_EXCHANGE', amount: '0.5', currency: 'USD' },
          { type: 'FEE_TYPE_NETWORK', amount: '0.25', currency: 'USD' },
        ],
      ],
    }),
    exchangeRate: z
      .string()
      .meta({
        description:
          'The exchange rate used to convert fiat to crypto i.e. the crypto value of one fiat.',
        examples: ['1'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'OnrampQuote' })

export type OnrampQuote = z.infer<typeof OnrampQuoteSchema>

export const OnrampMobileChallengeTokenSchema = z
  .string()
  .min(16)
  .max(2048)
  .meta({
    description:
      'An opaque server-issued token used in the App2App onramp handoff. Treat it as an opaque string — do not attempt to parse or decode its contents.',
    examples: ['MWYwNWQwODktZTZlYy02OTdlLTgzZTYtMTI3NzcyOWJhNjM3'],
  })
  .meta({ ref: 'OnrampMobileChallengeToken' })

export type OnrampMobileChallengeToken = z.infer<typeof OnrampMobileChallengeTokenSchema>

export const OnrampMobileChallengeSchema = z
  .object({
    challenge: OnrampMobileChallengeTokenSchema.meta({
      description:
        'An opaque server-issued token to be used with platform attestation (iOS App Attest or Android Play Integrity Standard). Treat it as an opaque string — do not attempt to parse its contents. Pass this value along with the attestation payload to the [Create Onramp Mobile Session](#operation/createOnrampMobileSession) endpoint to complete the App2App handoff.\n\n**iOS**: pass this value directly to `DCAppAttestService.generateAssertion(keyId, clientDataHash: SHA256(challenge))`.\n\n**Android**: pass this value unchanged as `requestHash` to `StandardIntegrityManager.requestToken(requestHash)`. Do not hash it.',
      examples: ['MWYwNWQwODktZTZlYy02OTdlLTgzZTYtMTI3NzcyOWJhNjM3'],
    }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the challenge expires. Challenges are short-lived; submit the attestation to [Create Onramp Mobile Session](#operation/createOnrampMobileSession) before this time or request a new challenge.',
        examples: ['2025-04-24T00:05:00Z'],
      }),
  })
  .meta({
    description: 'A server-issued challenge for platform attestation in an App2App onramp handoff.',
  })
  .meta({ ref: 'OnrampMobileChallenge' })

export type OnrampMobileChallenge = z.infer<typeof OnrampMobileChallengeSchema>

export const IosAssertionPayloadSchema = z
  .object({
    keyId: z
      .string()
      .meta({
        description:
          'The key identifier of the iOS App Attest key previously registered via the attestation registration endpoint. This is the `keyId` returned by `DCAppAttestService.generateKey()`.',
        examples: ['abc123def456'],
      }),
    assertion: z
      .string()
      .meta({
        description:
          'Base64-encoded App Attest assertion generated by `DCAppAttestService.generateAssertion(keyId, clientDataHash: SHA256(challenge))`.',
        examples: ['eyJhbGci...'],
      }),
  })
  .meta({ description: 'iOS App Attest assertion payload for verifying a signed challenge.' })
  .meta({ ref: 'IosAssertionPayload' })

export type IosAssertionPayload = z.infer<typeof IosAssertionPayloadSchema>

export const AndroidIntegrityPayloadSchema = z
  .object({
    integrityToken: z
      .string()
      .meta({
        description:
          'Play Integrity token obtained from `StandardIntegrityManager.requestToken()`, proving this request originates from a genuine, unmodified installation of the partner app. Request the token with `requestHash` set to the challenge string returned by [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge). Pass that string through unchanged. Do not hash it.',
        examples: ['eyJhbGci...'],
      }),
  })
  .meta({
    description: 'Android Play Integrity Standard API payload for verifying a signed challenge.',
  })
  .meta({ ref: 'AndroidIntegrityPayload' })

export type AndroidIntegrityPayload = z.infer<typeof AndroidIntegrityPayloadSchema>

export const CreateOnrampMobileSessionRequestSchema = z
  .xor([z.any(), z.any()])
  .meta({ description: 'Request body for creating an onramp mobile session.' })
  .meta({ ref: 'CreateOnrampMobileSessionRequest' })

export type CreateOnrampMobileSessionRequest = z.infer<
  typeof CreateOnrampMobileSessionRequestSchema
>

export const IosAttestationChallengeSchema = z
  .object({
    challenge: z
      .string()
      .regex(/^[A-Za-z0-9+\/]+=*$/)
      .length(44)
      .meta({
        description:
          'Base64-encoded cryptographically secure random challenge (32 bytes). This challenge is one-time use and must be included in the iOS attestation request.',
        examples: ['YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY='],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the challenge expires. Challenges are valid for 5 minutes.',
        examples: ['2026-02-03T10:35:00Z'],
      }),
  })
  .meta({
    description:
      'A cryptographic challenge for iOS App Attest attestation. Used only by iOS clients - Android uses a different flow with Play Integrity Standard API tokens.',
  })
  .meta({ ref: 'IosAttestationChallenge' })

export type IosAttestationChallenge = z.infer<typeof IosAttestationChallengeSchema>

export const IosBundleIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9.-]+$/)
  .meta({
    description:
      "iOS application bundle identifier (`CFBundleIdentifier`), as configured in the app's Xcode project / Info.plist, or shown for the App ID in Apple Developer. Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), and periods (.), typically in reverse-DNS form (e.g. `com.example.app`). Underscores are not permitted.",
    examples: ['com.example.app'],
  })
  .meta({ ref: 'IosBundleId' })

export type IosBundleId = z.infer<typeof IosBundleIdSchema>

export const IosAttestationPayloadSchema = z
  .object({
    keyId: z
      .string()
      .meta({
        description: 'The key identifier generated by DCAppAttestService.',
        examples: ['abc123def456'],
      }),
    attestation: z
      .string()
      .regex(/^[A-Za-z0-9+\/]+=*$/)
      .meta({
        description: 'Base64-encoded attestation object from DCAppAttestService.attestKey().',
        examples: ['b2F1dGhEYXRhQUFDSmdhVWRpY0FBQ1VqZw=='],
      }),
    bundleId: IosBundleIdSchema,
  })
  .meta({
    description: 'iOS App Attest payload for verification.',
    examples: [
      {
        keyId: 'abc123def456',
        attestation: 'b2F1dGhEYXRhQUFDSmdhVWRpY0FBQ1VqZw==',
        bundleId: 'com.example.myapp',
      },
    ],
  })
  .meta({ ref: 'IosAttestationPayload' })

export type IosAttestationPayload = z.infer<typeof IosAttestationPayloadSchema>

export const IosAttestationRegistrationRequestSchema = z
  .object({
    challenge: z
      .string()
      .regex(/^[A-Za-z0-9+\/]+=*$/)
      .meta({
        description: 'The challenge received from the challenge endpoint.',
        examples: ['YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY='],
      }),
    ios: IosAttestationPayloadSchema,
  })
  .meta({
    description:
      'Request to register device public key for iOS App Attest attestation. This endpoint is iOS-only. Android devices use Play Integrity Standard API tokens sent directly in request headers instead.',
  })
  .meta({ ref: 'IosAttestationRegistrationRequest' })

export type IosAttestationRegistrationRequest = z.infer<
  typeof IosAttestationRegistrationRequestSchema
>

export const IosAttestationRegistrationResponseSchema = z
  .object({
    keyId: z
      .string()
      .meta({
        description:
          'The key identifier that was registered. Include this value in subsequent [Create Onramp Mobile Session](#operation/createOnrampMobileSession) requests as `ios.keyId`.',
        examples: ['abc123def456'],
      }),
    platform: z
      .literal('ios')
      .meta({
        description: 'The mobile platform that was attested (iOS only).',
        examples: ['ios'],
      }),
    appId: z
      .string()
      .meta({
        description:
          'The verified Apple application identifier in `teamID.bundleID` format. This is not a CDP project ID.',
        examples: ['ABCDE12345.com.example.myapp'],
      }),
    attestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the attestation was performed.',
        examples: ['2026-02-03T10:30:00Z'],
      }),
  })
  .meta({
    description:
      'Response confirming successful attestation verification and device key registration. The device public key is now stored for validating future assertion signatures.',
  })
  .meta({ ref: 'IosAttestationRegistrationResponse' })

export type IosAttestationRegistrationResponse = z.infer<
  typeof IosAttestationRegistrationResponseSchema
>

export const OnrampUserIdTypeSchema = z
  .literal('phone_number')
  .meta({
    description:
      'The type of user identifier:\n- `phone_number`: A phone number in E.164 format associated with an onramp user.\n',
    examples: ['phone_number'],
  })
  .meta({ ref: 'OnrampUserIdType' })

export type OnrampUserIdType = z.infer<typeof OnrampUserIdTypeSchema>

export const OnrampLimitTypeSchema = z
  .enum(['weekly_spending', 'lifetime_transactions'])
  .meta({
    description:
      "The type of limit:\n- `weekly_spending`: Rolling 7-day spending limit. The limit applies to the sum of all completed transactions \n  within a sliding 168-hour (7-day) window. As time passes, older transactions naturally expire from the window. \n  $500 is the default limit.\n- `lifetime_transactions`: All-time transaction count limit. Tracks the total number of completed transactions \n  across the user's entire history with no time-based expiration. Once the limit is reached, no further \n  transactions are allowed. 15 is the default limit.\n",
    examples: ['weekly_spending'],
  })
  .meta({ ref: 'OnrampLimitType' })

export type OnrampLimitType = z.infer<typeof OnrampLimitTypeSchema>

export const OnrampUserLimitSchema = z
  .object({
    limitType: OnrampLimitTypeSchema,
    currency: z
      .string()
      .meta({
        description:
          'The currency of the limit amounts. Only present for spending limits, not for count-based limits.',
        examples: ['USD'],
      })
      .exactOptional(),
    limit: z.string().meta({ description: 'The maximum limit value.', examples: ['2500'] }),
    remaining: z
      .string()
      .meta({ description: 'The remaining amount or count available.', examples: ['2000'] }),
  })
  .meta({ description: 'A single limit with remaining capacity.' })
  .meta({ ref: 'OnrampUserLimit' })

export type OnrampUserLimit = z.infer<typeof OnrampUserLimitSchema>

export const OnrampLimitUpgradeStatusSchema = z
  .enum(['unrequested', 'resubmit', 'pending', 'active', 'inactive'])
  .meta({
    description:
      'The status of verification:\n- `unrequested`: The limit upgrade has not been submitted.\n- `resubmit`: One or more identity fields must be resubmitted.\n- `pending`: The submitted identity fields are pending review.\n- `active`: The limit upgrade is active.\n- `inactive`: The limit upgrade was rejected and cannot be resubmitted.\n',
    examples: ['unrequested'],
  })
  .meta({ ref: 'OnrampLimitUpgradeStatus' })

export type OnrampLimitUpgradeStatus = z.infer<typeof OnrampLimitUpgradeStatusSchema>

export const OnrampLimitUpgradeIdentityFieldKeySchema = z
  .enum(['ssnLast4', 'dateOfBirth'])
  .meta({
    description:
      'The identity field key for limit upgrades. These keys correspond to the fields\nin the limits upgrade request:\n- `ssnLast4`: Last 4 digits of the Social Security Number\n- `dateOfBirth`: Date of birth\n',
    examples: ['ssnLast4'],
  })
  .meta({ ref: 'OnrampLimitUpgradeIdentityFieldKey' })

export type OnrampLimitUpgradeIdentityFieldKey = z.infer<
  typeof OnrampLimitUpgradeIdentityFieldKeySchema
>

export const OnrampLimitUpgradeSchema = z
  .object({
    limitType: OnrampLimitTypeSchema,
    maxUpgrade: z
      .string()
      .meta({
        description:
          'The maximum limit value possible after completing the upgrade. Risk factors may impact the actual limit value that takes effect. For `lifetime_transactions`, `2147483647` represents an unlimited number of transactions.',
        examples: ['2500'],
      }),
  })
  .meta({ description: 'Describes a limit value associated with an upgrade.' })
  .meta({ ref: 'OnrampLimitUpgrade' })

export type OnrampLimitUpgrade = z.infer<typeof OnrampLimitUpgradeSchema>

export const OnrampLimitUpgradeOptionSchema = z
  .object({
    status: OnrampLimitUpgradeStatusSchema,
    fields: z
      .array(OnrampLimitUpgradeIdentityFieldKeySchema)
      .meta({
        description:
          'The identity fields associated with the current status. Contains fields to submit for `unrequested` and `resubmit`, fields pending review for `pending`, and is empty for `active` and `inactive`.',
        examples: [['ssnLast4', 'dateOfBirth']],
      }),
    limitUpgrades: z.array(OnrampLimitUpgradeSchema).meta({
      description: 'The limit values associated with this upgrade.',
      examples: [
        [
          { limitType: 'weekly_spending', maxUpgrade: '2500' },
          { limitType: 'lifetime_transactions', maxUpgrade: '2147483647' },
        ],
      ],
    }),
  })
  .meta({
    description: 'Describes the current status and potential limit changes for a limit upgrade.',
  })
  .meta({ ref: 'OnrampLimitUpgradeOption' })

export type OnrampLimitUpgradeOption = z.infer<typeof OnrampLimitUpgradeOptionSchema>

export const OnrampLimitUpgradeInteractionModeSchema = z
  .enum(['api', 'embedded'])
  .meta({
    description:
      'The interaction mode for the limit upgrade request:\n- `api`: Submit identity fields directly in the API request.\n- `embedded`: Return a Coinbase-hosted URL where the user enters identity fields.\n',
    examples: ['api'],
  })
  .meta({ ref: 'OnrampLimitUpgradeInteractionMode' })

export type OnrampLimitUpgradeInteractionMode = z.infer<
  typeof OnrampLimitUpgradeInteractionModeSchema
>

export const OnrampLimitUpgradeIdentityFieldsSchema = z
  .object({
    ssnLast4: z
      .string()
      .meta({
        description: 'Last 4 digits of the Social Security Number (no dashes or spaces).',
        examples: ['5678'],
      })
      .exactOptional(),
    dateOfBirth: DateOfBirthSchema.meta({ description: 'Date of birth.' }).exactOptional(),
  })
  .meta({
    description:
      "Populate the properties that correspond to the `fields` array from the user's `OnrampLimitUpgradeOption`.",
    examples: [{ ssnLast4: '5678', dateOfBirth: { day: '15', month: '08', year: '1990' } }],
  })
  .meta({ ref: 'OnrampLimitUpgradeIdentityFields' })

export type OnrampLimitUpgradeIdentityFields = z.infer<
  typeof OnrampLimitUpgradeIdentityFieldsSchema
>

export const OnrampLimitUpgradeRequestSchema = z
  .object({
    userId: z
      .string()
      .meta({
        description:
          'The user identifier value. For `phone_number` type, this must be in E.164 format.',
        examples: ['+12055555555'],
      }),
    userIdType: OnrampUserIdTypeSchema,
    interactionMode: OnrampLimitUpgradeInteractionModeSchema.default('api')
      .meta({
        description: 'The interaction mode for the limit upgrade request. Defaults to `api`.',
        examples: ['api'],
      })
      .exactOptional(),
    fields: OnrampLimitUpgradeIdentityFieldsSchema.meta({
      description:
        "Populate the properties that correspond to the `fields` array from the user's `OnrampLimitUpgradeOption`. Required in `api` mode. Omit in `embedded` mode — the user enters their identity information on the Coinbase-hosted upgrade page (see `interactionMode`), so any value sent here is rejected.",
    }).exactOptional(),
  })
  .meta({
    description: 'Request to request a limits upgrade for a user.',
    examples: [
      {
        userId: '+12055555555',
        userIdType: 'phone_number',
        fields: { ssnLast4: '5678', dateOfBirth: { day: '15', month: '08', year: '1990' } },
      },
    ],
  })
  .meta({ ref: 'OnrampLimitUpgradeRequest' })

export type OnrampLimitUpgradeRequest = z.infer<typeof OnrampLimitUpgradeRequestSchema>

export const OnrampLimitUpgradeEmbeddedResponseSchema = z
  .object({
    upgradeUrl: UrlSchema.meta({
      description:
        'The Coinbase-hosted URL where the user enters identity information for the limit upgrade. Treat the session token in this URL as opaque.',
      examples: [
        'https://pay.coinbase.com/v2/api-onramp/upgrade-limits?sessionToken=MWYwNWQwODktZTZlYy02OTdlLTgzZTYtMTI3NzcyOWJhNjM3',
      ],
    }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the hosted limit upgrade URL expires. Request a new upgrade URL after this time.',
        examples: ['2026-06-21T00:05:00Z'],
      }),
  })
  .meta({ description: 'A Coinbase-hosted URL for collecting limit upgrade identity fields.' })
  .meta({ ref: 'OnrampLimitUpgradeEmbeddedResponse' })

export type OnrampLimitUpgradeEmbeddedResponse = z.infer<
  typeof OnrampLimitUpgradeEmbeddedResponseSchema
>

export const PaymentMethodBaseSchema = z
  .object({
    paymentMethodId: PaymentMethodIdSchema,
    active: z
      .boolean()
      .meta({
        description: 'Whether the payment method is active and can be used in transfers.',
        examples: [true],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the payment method was created.',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the payment method was last updated.',
        examples: ['2024-01-15T10:30:00Z'],
      }),
  })
  .meta({ description: 'Common properties shared by all payment method types.' })
  .meta({ ref: 'PaymentMethodBase' })

export type PaymentMethodBase = z.infer<typeof PaymentMethodBaseSchema>

export const FedwireDetailsSchema = z
  .object({
    asset: z
      .string()
      .meta({
        description: 'The asset for this payment method. Always `usd` for Fedwire.',
        examples: ['usd'],
      }),
    bankName: z.string().meta({ description: 'The name of the bank.', examples: ['ALLY BANK'] }),
    accountLast4: z
      .string()
      .regex(/^[0-9]{4}$/)
      .meta({ description: 'The last 4 digits of the bank account number.', examples: ['1234'] }),
    routingNumber: z
      .string()
      .regex(/^[0-9]{9}$/)
      .meta({ description: 'The ABA routing number of the bank.', examples: ['124003116'] }),
  })
  .meta({
    description: 'Details specific to Fedwire (domestic USD wire) payment methods.',
    examples: [
      { asset: 'usd', bankName: 'ALLY BANK', accountLast4: '1234', routingNumber: '124003116' },
    ],
  })
  .meta({ ref: 'FedwireDetails' })

export type FedwireDetails = z.infer<typeof FedwireDetailsSchema>

export const FedwirePaymentMethodSchema = z
  .intersection(
    PaymentMethodBaseSchema,
    z.object({
      paymentRail: z
        .literal('fedwire')
        .meta({ description: 'The payment rail for this payment method.', examples: ['fedwire'] }),
      fedwire: FedwireDetailsSchema.meta({ description: 'Fedwire (domestic USD wire) details.' }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'FedwirePaymentMethod' })

export type FedwirePaymentMethod = z.infer<typeof FedwirePaymentMethodSchema>

export const SwiftDetailsSchema = z
  .object({
    asset: z
      .string()
      .meta({
        description: 'The asset for this payment method (e.g., `eur`, `gbp`).',
        examples: ['eur'],
      }),
    bankName: z
      .string()
      .meta({ description: 'The name of the bank.', examples: ['Deutsche Bank'] }),
    accountLast4: z
      .string()
      .regex(/^[A-Z0-9]{4}$/)
      .meta({
        description:
          'The last 4 characters of the account identifier. For IBAN-based accounts (e.g., EU), this is the last 4 characters of the IBAN. For account number-based accounts (e.g., US), this is the last 4 digits of the account number.',
        examples: ['5678'],
      }),
    ibanLast4: z
      .string()
      .regex(/^[A-Z0-9]{4}$/)
      .meta({
        description:
          'Deprecated: use `accountLast4` instead. The last 4 characters of the account identifier.',
        examples: ['5678'],
        deprecated: true,
      })
      .exactOptional(),
    bic: z
      .string()
      .regex(/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/)
      .meta({
        description: 'The Bank Identifier Code (BIC) / SWIFT code.',
        examples: ['DEUTDEFF'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'SwiftDetails' })

export type SwiftDetails = z.infer<typeof SwiftDetailsSchema>

export const SwiftPaymentMethodSchema = z
  .intersection(
    PaymentMethodBaseSchema,
    z.object({
      paymentRail: z
        .literal('swift')
        .meta({ description: 'The payment rail for this payment method.', examples: ['swift'] }),
      swift: SwiftDetailsSchema.meta({ description: 'SWIFT (international wire) details.' }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'SwiftPaymentMethod' })

export type SwiftPaymentMethod = z.infer<typeof SwiftPaymentMethodSchema>

export const SepaDetailsSchema = z
  .object({
    asset: z
      .string()
      .meta({
        description: 'The asset for this payment method. Always `eur` for SEPA.',
        examples: ['eur'],
      }),
    bankName: z.string().meta({ description: 'The name of the bank.', examples: ['ING Bank'] }),
    ibanLast4: z
      .string()
      .regex(/^[A-Z0-9]{4}$/)
      .meta({ description: 'The last 4 characters of the IBAN.', examples: ['4300'] }),
    bic: z
      .string()
      .regex(/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/)
      .meta({
        description: 'The Bank Identifier Code (BIC) / SWIFT code.',
        examples: ['INGBNL2A'],
      }),
  })
  .meta({
    description: 'Details specific to SEPA (Single Euro Payments Area) payment methods.',
    examples: [{ asset: 'eur', bankName: 'ING Bank', ibanLast4: '4300', bic: 'INGBNL2A' }],
  })
  .meta({ ref: 'SepaDetails' })

export type SepaDetails = z.infer<typeof SepaDetailsSchema>

export const SepaPaymentMethodSchema = z
  .intersection(
    PaymentMethodBaseSchema,
    z.object({
      paymentRail: z
        .literal('sepa')
        .meta({ description: 'The payment rail for this payment method.', examples: ['sepa'] }),
      sepa: SepaDetailsSchema.meta({ description: 'SEPA (Single Euro Payments Area) details.' }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'SepaPaymentMethod' })

export type SepaPaymentMethod = z.infer<typeof SepaPaymentMethodSchema>

export const PaymentMethodsPaymentMethodSchema = z
  .xor([
    z.intersection(FedwirePaymentMethodSchema, z.object({ paymentRail: z.literal('fedwire') })),
    z.intersection(SwiftPaymentMethodSchema, z.object({ paymentRail: z.literal('swift') })),
    z.intersection(SepaPaymentMethodSchema, z.object({ paymentRail: z.literal('sepa') })),
  ])
  .meta({
    description:
      'A payment method linked to your entity. Payment methods represent external financial instruments that can be used as a target for transfers.\n\nThe `paymentRail` field indicates which type-specific details object is present. Type-specific fields are nested under a key matching the rail name (e.g., `fedwire`, `swift`).',
  })
  .meta({ ref: 'payment-methods_PaymentMethod' })

export type PaymentMethodsPaymentMethod = z.infer<typeof PaymentMethodsPaymentMethodSchema>

export const OnchainActivityEventParametersSchema = z
  .record(z.string(), z.string())
  .meta({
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
  .meta({ ref: 'OnchainActivityEventParameters' })

export type OnchainActivityEventParameters = z.infer<typeof OnchainActivityEventParametersSchema>

export const OnchainActivityDetectedEventSchema = z
  .object({
    block_number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The block number containing the transaction that emitted the event.',
        examples: [46218191],
      }),
    contract_address: z
      .string()
      .meta({
        description: 'The contract address that emitted the event.',
        examples: ['0x940181a94A35A4569E4529A3CDfB74e38FD98631'],
      }),
    event_name: z
      .string()
      .meta({ description: 'The name of the decoded contract event.', examples: ['Transfer'] }),
    event_signature: z
      .string()
      .meta({
        description:
          'The canonical event signature used to decode the log, including parameter types (e.g., `Transfer(address,address,uint256)`).',
        examples: ['Transfer(address,address,uint256)'],
      }),
    log_index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The zero-based index of the log within the transaction.',
        examples: [29],
      }),
    network: z
      .string()
      .meta({
        description: 'The blockchain network where the activity was detected.',
        examples: ['base-mainnet'],
      }),
    parameters: OnchainActivityEventParametersSchema,
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The block timestamp of the transaction (ISO 8601 format).',
        examples: ['2026-05-19T21:22:10Z'],
      }),
    transaction_from: z
      .string()
      .meta({
        description: 'The address that initiated the transaction (the transaction sender).',
        examples: ['0x3E16D476D8Df15e3E776EAa5A46f37EC44C830cD'],
      }),
    transaction_hash: z
      .string()
      .meta({
        description: 'The hash of the transaction that emitted the event.',
        examples: ['0xa58e4471bcce875b1ea49cc0864a620d3a484b9b7c1b0b4fd18ce83f5b30e5e0'],
      }),
    transaction_to: z
      .string()
      .meta({
        description: 'The address the transaction was sent to (typically a contract address).',
        examples: ['0x61040E143A77F165Ba44543AF4A079F2C809D14b'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'OnchainActivityDetectedEvent' })

export type OnchainActivityDetectedEvent = z.infer<typeof OnchainActivityDetectedEventSchema>

export const OnchainActivityEventDataSchema = z
  .looseObject({
    network: z
      .string()
      .meta({
        description: 'The blockchain network where the activity was detected.',
        examples: ['base-mainnet'],
      }),
    blockNumber: z
      .string()
      .meta({ description: 'The block number containing the transaction.', examples: ['12345678'] })
      .exactOptional(),
    blockTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the block.', examples: ['2025-06-01T11:59:55Z'] })
      .exactOptional(),
    transactionHash: z
      .string()
      .meta({
        description: 'The transaction hash of the detected activity.',
        examples: ['0xabc123def456789012345678901234567890abcdef1234567890abcdef123456'],
      }),
    logIndex: z
      .string()
      .meta({ description: 'The log index within the transaction.', examples: ['0'] })
      .exactOptional(),
    contractAddress: z
      .string()
      .meta({
        description: 'The contract address that emitted the event.',
        examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
      })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the decoded contract event.', examples: ['Transfer'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OnchainActivityEventData' })

export type OnchainActivityEventData = z.infer<typeof OnchainActivityEventDataSchema>

export const WalletActivityEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for this webhook event. Use this for idempotency.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this event occurred (ISO 8601 format).',
        examples: ['2025-06-01T12:00:00Z'],
      }),
    data: OnchainActivityEventDataSchema,
  })
  .meta({ description: 'Common fields included in every wallet activity webhook event payload.' })
  .meta({ ref: 'WalletActivityEventBase' })

export type WalletActivityEventBase = z.infer<typeof WalletActivityEventBaseSchema>

export const WalletActivityDetectedEventSchema = z
  .intersection(
    WalletActivityEventBaseSchema,
    z.object({
      eventType: z
        .literal('wallet.activity.detected')
        .meta({
          description: 'The type of webhook event.',
          examples: ['wallet.activity.detected'],
        }),
    }),
  )
  .meta({ ref: 'WalletActivityDetectedEvent' })

export type WalletActivityDetectedEvent = z.infer<typeof WalletActivityDetectedEventSchema>

export const WalletActivityMultiEventSchema = z
  .intersection(
    WalletActivityEventBaseSchema,
    z.object({
      eventType: z
        .literal('wallet.activity.multi')
        .meta({ description: 'The type of webhook event.', examples: ['wallet.activity.multi'] }),
    }),
  )
  .meta({ ref: 'WalletActivityMultiEvent' })

export type WalletActivityMultiEvent = z.infer<typeof WalletActivityMultiEventSchema>

export const WalletEvmTransactionCreatedPayloadSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address that created the transaction.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['base'],
    }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was created (ISO 8601 format).',
        examples: ['2025-06-01T10:00:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.created` on EVM networks. Includes the originating `address`.',
  })
  .meta({ ref: 'WalletEvmTransactionCreatedPayload' })

export type WalletEvmTransactionCreatedPayload = z.infer<
  typeof WalletEvmTransactionCreatedPayloadSchema
>

export const WalletApiKeyEventPayloadSchema = z
  .object({})
  .meta({
    description:
      'Payload for API Key Wallet events. These events carry no end-user payload fields, so neither `user_id` nor `delegation_id` is present.',
  })
  .refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success)
  .meta({ ref: 'WalletApiKeyEventPayload' })

export type WalletApiKeyEventPayload = z.infer<typeof WalletApiKeyEventPayloadSchema>

export const WalletSolanaTransactionCreatedPayloadSchema = z
  .object({
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['solana'],
    }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was created (ISO 8601 format).',
        examples: ['2025-06-01T10:00:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.created` on Solana. Solana transaction events do not include an `address`.',
  })
  .meta({ ref: 'WalletSolanaTransactionCreatedPayload' })

export type WalletSolanaTransactionCreatedPayload = z.infer<
  typeof WalletSolanaTransactionCreatedPayloadSchema
>

export const WalletUserEventPayloadSchema = z
  .object({
    user_id: z
      .string()
      .meta({ description: 'The user ID that owns the User Wallet.', examples: ['user_12345'] }),
  })
  .meta({
    description:
      'Payload for User Wallet events. The wallet is owned by an end user, identified by `user_id`. User Wallet actions do not include `delegation_id`.',
  })
  .meta({ ref: 'WalletUserEventPayload' })

export type WalletUserEventPayload = z.infer<typeof WalletUserEventPayloadSchema>

export const WalletDelegatedEventPayloadSchema = z
  .object({
    user_id: z
      .string()
      .meta({ description: 'The user ID that owns the User Wallet.', examples: ['user_12345'] }),
    delegation_id: z
      .string()
      .meta({
        description: 'The delegation grant ID used to authorize the action.',
        examples: ['delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
  })
  .meta({
    description:
      'Payload for delegated User Wallet events, where a User Wallet action was authorized via a delegation grant. Includes `user_id` and the `delegation_id` of the active grant.',
  })
  .meta({ ref: 'WalletDelegatedEventPayload' })

export type WalletDelegatedEventPayload = z.infer<typeof WalletDelegatedEventPayloadSchema>

export const WalletTransactionCreatedEventSchema = z
  .xor([
    z.intersection(WalletEvmTransactionCreatedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaTransactionCreatedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmTransactionCreatedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaTransactionCreatedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmTransactionCreatedPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(WalletSolanaTransactionCreatedPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a transaction is created. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletTransactionCreatedEvent' })

export type WalletTransactionCreatedEvent = z.infer<typeof WalletTransactionCreatedEventSchema>

export const WalletEvmSigningPayloadSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address that performed the signing.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    signed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the signing occurred (ISO 8601 format).',
        examples: ['2025-06-01T10:01:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for EVM wallet signing events. Carries the EVM signing `address` and timestamp; no network or transaction identifier.',
  })
  .meta({ ref: 'WalletEvmSigningPayload' })

export type WalletEvmSigningPayload = z.infer<typeof WalletEvmSigningPayloadSchema>

export const WalletSolanaSigningPayloadSchema = z
  .object({
    address: BlockchainAddressSchema.meta({
      description: 'The Solana wallet address that performed the signing.',
      examples: ['HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH'],
    }),
    signed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the signing occurred (ISO 8601 format).',
        examples: ['2025-06-01T10:01:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for Solana wallet signing events. Carries the Solana signing `address` and timestamp; no network or transaction identifier.',
  })
  .meta({ ref: 'WalletSolanaSigningPayload' })

export type WalletSolanaSigningPayload = z.infer<typeof WalletSolanaSigningPayloadSchema>

export const WalletTransactionSignedEventSchema = z
  .xor([
    z.intersection(WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a transaction is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletTransactionSignedEvent' })

export type WalletTransactionSignedEvent = z.infer<typeof WalletTransactionSignedEventSchema>

export const WalletEvmTransactionBroadcastPayloadSchema = z
  .object({
    transaction_hash: z
      .string()
      .meta({
        description: 'The onchain transaction hash.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address that broadcast the transaction.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['base'],
    }),
    broadcast_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was broadcast (ISO 8601 format).',
        examples: ['2025-06-01T10:02:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.broadcast` on EVM networks. Includes `transaction_hash` and `address`.',
  })
  .meta({ ref: 'WalletEvmTransactionBroadcastPayload' })

export type WalletEvmTransactionBroadcastPayload = z.infer<
  typeof WalletEvmTransactionBroadcastPayloadSchema
>

export const WalletSolanaTransactionBroadcastPayloadSchema = z
  .object({
    transaction_signature: z
      .string()
      .meta({
        description: 'The Solana transaction signature.',
        examples: [
          '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
        ],
      }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['solana'],
    }),
    broadcast_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was broadcast (ISO 8601 format).',
        examples: ['2025-06-01T10:02:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.broadcast` on Solana. Includes `transaction_signature` and omits `address`.',
  })
  .meta({ ref: 'WalletSolanaTransactionBroadcastPayload' })

export type WalletSolanaTransactionBroadcastPayload = z.infer<
  typeof WalletSolanaTransactionBroadcastPayloadSchema
>

export const WalletTransactionBroadcastEventSchema = z
  .xor([
    z.intersection(WalletEvmTransactionBroadcastPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaTransactionBroadcastPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmTransactionBroadcastPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaTransactionBroadcastPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmTransactionBroadcastPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(
      WalletSolanaTransactionBroadcastPayloadSchema,
      WalletDelegatedEventPayloadSchema,
    ),
  ])
  .meta({
    description:
      'Delivered when a transaction is broadcast to the network. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletTransactionBroadcastEvent' })

export type WalletTransactionBroadcastEvent = z.infer<typeof WalletTransactionBroadcastEventSchema>

export const WalletTransactionReplacedPayloadSchema = z
  .object({
    transaction_hash: z
      .string()
      .meta({
        description: 'The onchain transaction hash of the replaced transaction.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address whose transaction was replaced.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['base'],
    }),
    replaced_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was replaced (ISO 8601 format).',
        examples: ['2025-06-01T10:03:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.replaced`. EVM-only; Solana transactions are not replaceable.',
  })
  .meta({ ref: 'WalletTransactionReplacedPayload' })

export type WalletTransactionReplacedPayload = z.infer<
  typeof WalletTransactionReplacedPayloadSchema
>

export const WalletTransactionReplacedEventSchema = z
  .xor([
    z.intersection(WalletTransactionReplacedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletTransactionReplacedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletTransactionReplacedPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a pending transaction is replaced (e.g. a fee bump). EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  })
  .meta({ ref: 'WalletTransactionReplacedEvent' })

export type WalletTransactionReplacedEvent = z.infer<typeof WalletTransactionReplacedEventSchema>

export const WalletTransactionPendingPayloadSchema = z
  .object({
    transaction_hash: z
      .string()
      .meta({
        description: 'The onchain transaction hash.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address whose transaction is pending.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['base'],
    }),
    pending_since: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction entered the pending state (ISO 8601 format).',
        examples: ['2025-06-01T10:04:00Z'],
      }),
    max_fee_per_gas: z
      .string()
      .meta({ description: 'EIP-1559 max fee per gas in wei.', examples: ['30000000000'] }),
    max_priority_fee_per_gas: z
      .string()
      .meta({ description: 'EIP-1559 max priority fee per gas in wei.', examples: ['1500000000'] }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.pending`. EVM-only. EIP-1559 fee fields are included.',
  })
  .meta({ ref: 'WalletTransactionPendingPayload' })

export type WalletTransactionPendingPayload = z.infer<typeof WalletTransactionPendingPayloadSchema>

export const WalletTransactionPendingEventSchema = z
  .xor([
    z.intersection(WalletTransactionPendingPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletTransactionPendingPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletTransactionPendingPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a transaction enters the pending state. EVM-only. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  })
  .meta({ ref: 'WalletTransactionPendingEvent' })

export type WalletTransactionPendingEvent = z.infer<typeof WalletTransactionPendingEventSchema>

export const WalletEvmTransactionConfirmedPayloadSchema = z
  .object({
    transaction_hash: z
      .string()
      .meta({
        description: 'The onchain transaction hash.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address that submitted the transaction.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['base'],
    }),
    confirmed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was confirmed (ISO 8601 format).',
        examples: ['2025-06-01T10:05:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.confirmed` on EVM networks. Includes `transaction_hash` and `address`.',
  })
  .meta({ ref: 'WalletEvmTransactionConfirmedPayload' })

export type WalletEvmTransactionConfirmedPayload = z.infer<
  typeof WalletEvmTransactionConfirmedPayloadSchema
>

export const WalletSolanaTransactionConfirmedPayloadSchema = z
  .object({
    transaction_signature: z
      .string()
      .meta({
        description: 'The Solana transaction signature.',
        examples: [
          '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
        ],
      }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['solana'],
    }),
    confirmed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was confirmed (ISO 8601 format).',
        examples: ['2025-06-01T10:05:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.confirmed` on Solana. Includes `transaction_signature` and omits `address`.',
  })
  .meta({ ref: 'WalletSolanaTransactionConfirmedPayload' })

export type WalletSolanaTransactionConfirmedPayload = z.infer<
  typeof WalletSolanaTransactionConfirmedPayloadSchema
>

export const WalletTransactionConfirmedEventSchema = z
  .xor([
    z.intersection(WalletEvmTransactionConfirmedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaTransactionConfirmedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmTransactionConfirmedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaTransactionConfirmedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmTransactionConfirmedPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(
      WalletSolanaTransactionConfirmedPayloadSchema,
      WalletDelegatedEventPayloadSchema,
    ),
  ])
  .meta({
    description:
      'Delivered when a transaction is confirmed onchain. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletTransactionConfirmedEvent' })

export type WalletTransactionConfirmedEvent = z.infer<typeof WalletTransactionConfirmedEventSchema>

export const WalletEvmTransactionFailedPayloadSchema = z
  .object({
    transaction_hash: z
      .string()
      .meta({
        description: 'The onchain transaction hash.',
        examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
      }),
    address: BlockchainAddressSchema.meta({
      description: 'The EVM wallet address that submitted the transaction.',
      examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
    }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['base'],
    }),
    failed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction failed (ISO 8601 format).',
        examples: ['2025-06-01T10:06:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.failed` on EVM networks. Includes `transaction_hash` and `address`.',
  })
  .meta({ ref: 'WalletEvmTransactionFailedPayload' })

export type WalletEvmTransactionFailedPayload = z.infer<
  typeof WalletEvmTransactionFailedPayloadSchema
>

export const WalletSolanaTransactionFailedPayloadSchema = z
  .object({
    transaction_signature: z
      .string()
      .meta({
        description: 'The Solana transaction signature.',
        examples: [
          '5KtPn1LGuxhFiwjxErkxTb3BeHaGShVbirtk7vrWgEiaTaKKQSGkLmMX7vLBMA4oL9pGikhmL6K2Uf4VNBLEmmnF',
        ],
      }),
    network: NetworkSchema.meta({
      description: 'The blockchain network identifier.',
      examples: ['solana'],
    }),
    failed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction failed (ISO 8601 format).',
        examples: ['2025-06-01T10:06:00Z'],
      }),
  })
  .meta({
    description:
      'Payload for `wallet.transaction.failed` on Solana. Includes `transaction_signature` and omits `address`.',
  })
  .meta({ ref: 'WalletSolanaTransactionFailedPayload' })

export type WalletSolanaTransactionFailedPayload = z.infer<
  typeof WalletSolanaTransactionFailedPayloadSchema
>

export const WalletTransactionFailedEventSchema = z
  .xor([
    z.intersection(WalletEvmTransactionFailedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaTransactionFailedPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmTransactionFailedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaTransactionFailedPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmTransactionFailedPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(WalletSolanaTransactionFailedPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a transaction fails. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletTransactionFailedEvent' })

export type WalletTransactionFailedEvent = z.infer<typeof WalletTransactionFailedEventSchema>

export const WalletDelegationCreatedEventSchema = z
  .object({
    delegation_id: z
      .string()
      .meta({
        description: 'The unique identifier for the delegation grant.',
        examples: ['delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    user_id: z
      .string()
      .meta({ description: 'The user ID that owns the delegation.', examples: ['user_12345'] }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the delegation expires (ISO 8601 format).',
        examples: ['2025-07-01T10:00:00Z'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the delegation was created (ISO 8601 format).',
        examples: ['2025-06-01T10:00:00Z'],
      }),
  })
  .meta({
    description: 'Delivered when a delegation grant is created for a User Wallet.',
    examples: [
      {
        delegation_id: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        user_id: 'user_12345',
        expires_at: '2025-07-01T10:00:00Z',
        created_at: '2025-06-01T10:00:00Z',
      },
    ],
  })
  .meta({ ref: 'WalletDelegationCreatedEvent' })

export type WalletDelegationCreatedEvent = z.infer<typeof WalletDelegationCreatedEventSchema>

export const WalletDelegationRevokedEventSchema = z
  .object({
    delegation_id: z
      .string()
      .meta({
        description: 'The unique identifier for the delegation grant.',
        examples: ['delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    user_id: z
      .string()
      .meta({ description: 'The user ID that owns the delegation.', examples: ['user_12345'] }),
    revoked_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the delegation was revoked (ISO 8601 format).',
        examples: ['2025-06-01T11:00:00Z'],
      }),
  })
  .meta({
    description: 'Delivered when a delegation grant is revoked.',
    examples: [
      {
        delegation_id: 'delegation_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        user_id: 'user_12345',
        revoked_at: '2025-06-01T11:00:00Z',
      },
    ],
  })
  .meta({ ref: 'WalletDelegationRevokedEvent' })

export type WalletDelegationRevokedEvent = z.infer<typeof WalletDelegationRevokedEventSchema>

export const WalletTypedDataSignedEventSchema = z
  .xor([
    z.intersection(WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when EIP-712 typed data is signed. EVM-only. Uses the EVM signing payload. The payload is one of three EVM wallet-type variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing).',
  })
  .meta({ ref: 'WalletTypedDataSignedEvent' })

export type WalletTypedDataSignedEvent = z.infer<typeof WalletTypedDataSignedEventSchema>

export const WalletMessageSignedEventSchema = z
  .xor([
    z.intersection(WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a message is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletMessageSignedEvent' })

export type WalletMessageSignedEvent = z.infer<typeof WalletMessageSignedEventSchema>

export const WalletHashSignedEventSchema = z
  .xor([
    z.intersection(WalletEvmSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletApiKeyEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletUserEventPayloadSchema),
    z.intersection(WalletEvmSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
    z.intersection(WalletSolanaSigningPayloadSchema, WalletDelegatedEventPayloadSchema),
  ])
  .meta({
    description:
      'Delivered when a raw hash is signed. Emitted for both EVM and Solana wallets. The payload is one of six variants: API Key Wallet, User Wallet, or User Wallet (Delegated Signing), each delivered as an EVM or Solana variant.',
  })
  .meta({ ref: 'WalletHashSignedEvent' })

export type WalletHashSignedEvent = z.infer<typeof WalletHashSignedEventSchema>

export const PaymentsTransfersEventBaseSchema = z
  .object({
    eventID: z
      .uuid()
      .meta({
        description: 'Unique identifier for this webhook event. Use this for idempotency.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    eventType: z
      .string()
      .meta({
        description: 'The type of webhook event.',
        examples: ['payments.transfers.completed'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
        examples: ['2026-01-01T00:05:00Z'],
      }),
    data: TransferSchema,
  })
  .meta({
    description:
      'Common envelope fields included in every payments transfers webhook event payload.',
  })
  .meta({ ref: 'PaymentsTransfersEventBase' })

export type PaymentsTransfersEventBase = z.infer<typeof PaymentsTransfersEventBaseSchema>

export const PaymentsTransfersQuotedEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.quoted')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.quoted'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsTransfersQuotedEvent' })

export type PaymentsTransfersQuotedEvent = z.infer<typeof PaymentsTransfersQuotedEventSchema>

export const PaymentsTransfersProcessingEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.processing')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.processing'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsTransfersProcessingEvent' })

export type PaymentsTransfersProcessingEvent = z.infer<
  typeof PaymentsTransfersProcessingEventSchema
>

export const PaymentsTransfersCompletedEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.completed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.completed'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsTransfersCompletedEvent' })

export type PaymentsTransfersCompletedEvent = z.infer<typeof PaymentsTransfersCompletedEventSchema>

export const PaymentsTransfersFailedEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PaymentsTransfersFailedEvent' })

export type PaymentsTransfersFailedEvent = z.infer<typeof PaymentsTransfersFailedEventSchema>

export const PaymentsTransfersExpiredEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.expired')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.expired'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsTransfersExpiredEvent' })

export type PaymentsTransfersExpiredEvent = z.infer<typeof PaymentsTransfersExpiredEventSchema>

export const PaymentsTransfersTravelRuleIncompleteEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.travel_rule_incomplete')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.travel_rule_incomplete'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsTransfersTravelRuleIncompleteEvent' })

export type PaymentsTransfersTravelRuleIncompleteEvent = z.infer<
  typeof PaymentsTransfersTravelRuleIncompleteEventSchema
>

export const PaymentsTransfersTravelRuleCompletedEventSchema = z
  .intersection(
    PaymentsTransfersEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.transfers.travel_rule_completed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.transfers.travel_rule_completed'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsTransfersTravelRuleCompletedEvent' })

export type PaymentsTransfersTravelRuleCompletedEvent = z.infer<
  typeof PaymentsTransfersTravelRuleCompletedEventSchema
>

export const PaymentsDepositDestinationsEventDataSchema = z
  .strictObject({ depositDestinationId: DepositDestinationIdSchema })
  .meta({
    description:
      'The ID of the deposit destination associated with this event. Use the ID to retrieve the full destination details.',
    examples: [{ depositDestinationId: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114' }],
  })
  .meta({ ref: 'PaymentsDepositDestinationsEventData' })

export type PaymentsDepositDestinationsEventData = z.infer<
  typeof PaymentsDepositDestinationsEventDataSchema
>

export const PaymentsDepositDestinationsEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for this webhook event. Use this for idempotency.',
        examples: ['123e4567-e89b-42d3-a456-426614174000'],
      }),
    eventType: z
      .string()
      .meta({
        description: 'The type of webhook event.',
        examples: ['payments.deposit_destinations.initiated'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp at which the underlying lifecycle transition occurred, not the time at which this webhook was delivered.',
        examples: ['2026-01-01T00:05:00Z'],
      }),
    data: PaymentsDepositDestinationsEventDataSchema,
  })
  .meta({
    description:
      'Common envelope fields included in every payments deposit destinations webhook event payload.',
  })
  .meta({ ref: 'PaymentsDepositDestinationsEventBase' })

export type PaymentsDepositDestinationsEventBase = z.infer<
  typeof PaymentsDepositDestinationsEventBaseSchema
>

export const PaymentsDepositDestinationsInitiatedEventSchema = z
  .intersection(
    PaymentsDepositDestinationsEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.deposit_destinations.initiated')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.deposit_destinations.initiated'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsDepositDestinationsInitiatedEvent' })

export type PaymentsDepositDestinationsInitiatedEvent = z.infer<
  typeof PaymentsDepositDestinationsInitiatedEventSchema
>

export const PaymentsDepositDestinationsActivatedEventSchema = z
  .intersection(
    PaymentsDepositDestinationsEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.deposit_destinations.activated')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.deposit_destinations.activated'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsDepositDestinationsActivatedEvent' })

export type PaymentsDepositDestinationsActivatedEvent = z.infer<
  typeof PaymentsDepositDestinationsActivatedEventSchema
>

export const PaymentsDepositDestinationsDeactivatedEventSchema = z
  .intersection(
    PaymentsDepositDestinationsEventBaseSchema,
    z.object({
      eventType: z
        .literal('payments.deposit_destinations.deactivated')
        .meta({
          description: 'The type of webhook event.',
          examples: ['payments.deposit_destinations.deactivated'],
        }),
    }),
  )
  .meta({ ref: 'PaymentsDepositDestinationsDeactivatedEvent' })

export type PaymentsDepositDestinationsDeactivatedEvent = z.infer<
  typeof PaymentsDepositDestinationsDeactivatedEventSchema
>

export const MoneyAmountSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'Currency code (e.g., "USD", "USDC", "ETH").', examples: ['USD'] }),
    value: z.string().meta({ description: 'The amount as a string.', examples: ['100.00'] }),
  })
  .meta({
    description: 'A monetary amount with currency.',
    examples: [{ currency: 'USD', value: '5.00' }],
  })
  .meta({ ref: 'MoneyAmount' })

export type MoneyAmount = z.infer<typeof MoneyAmountSchema>

export const OnrampTransactionPayloadSchema = z
  .object({
    eventType: z
      .string()
      .meta({ description: 'The webhook event type.', examples: ['onramp.transaction.updated'] }),
    transactionId: z
      .string()
      .meta({
        description: 'Unique transaction identifier.',
        examples: ['1f087a54-ff1f-62e8-9f85-aa77ac0499a5'],
      }),
    status: z
      .enum([
        'ONRAMP_TRANSACTION_STATUS_UNSPECIFIED',
        'ONRAMP_TRANSACTION_STATUS_CREATED',
        'ONRAMP_TRANSACTION_STATUS_IN_PROGRESS',
        'ONRAMP_TRANSACTION_STATUS_SUCCESS',
        'ONRAMP_TRANSACTION_STATUS_FAILED',
        'ONRAMP_TRANSACTION_STATUS_AWAITING_AUTH',
        'ONRAMP_TRANSACTION_STATUS_AWAITING_PAYMENT',
      ])
      .meta({
        description: 'Current status of the transaction.',
        examples: ['ONRAMP_TRANSACTION_STATUS_IN_PROGRESS'],
      }),
    purchaseCurrency: z
      .string()
      .meta({
        description: 'The crypto currency purchased (e.g., "USDC", "ETH").',
        examples: ['USDC'],
      })
      .exactOptional(),
    purchaseNetwork: z
      .string()
      .meta({
        description: 'The blockchain network for the purchase (e.g., "ethereum", "base").',
        examples: ['ethereum'],
      })
      .exactOptional(),
    purchaseAmount: MoneyAmountSchema.exactOptional(),
    paymentTotal: MoneyAmountSchema.exactOptional(),
    paymentTotalUsd: MoneyAmountSchema.exactOptional(),
    paymentSubtotal: MoneyAmountSchema.exactOptional(),
    coinbaseFee: MoneyAmountSchema.exactOptional(),
    networkFee: MoneyAmountSchema.exactOptional(),
    exchangeRate: MoneyAmountSchema.exactOptional(),
    txHash: z
      .string()
      .meta({
        description: 'The onchain transaction hash of the send (0x-prefixed for EVM).',
        examples: ['0x'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was created.',
        examples: ['2025-09-02T02:34:13Z'],
      })
      .exactOptional(),
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction completed (uses send_started_at for early success).',
        examples: ['0001-01-01T00:00:00Z'],
      })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: "The user's country code.", examples: ['US'] })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description: 'Hashed user identifier (entity hash for guest, user ID for authed).',
        examples: ['4132b63ee21128686458155b28570289'],
      })
      .exactOptional(),
    paymentMethod: z
      .enum([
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
      ])
      .meta({ description: 'The payment method used.', examples: ['CARD'] })
      .exactOptional(),
    walletAddress: z
      .string()
      .meta({
        description: 'The destination wallet address.',
        examples: ['0xe0512E358C347cc2b1A42d057065CE642068b7Ba'],
      })
      .exactOptional(),
    type: z
      .enum([
        'ONRAMP_TRANSACTION_TYPE_UNSPECIFIED',
        'ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND',
        'ONRAMP_TRANSACTION_TYPE_SEND',
      ])
      .meta({
        description: 'The type of onramp transaction.',
        examples: ['ONRAMP_TRANSACTION_TYPE_BUY_AND_SEND'],
      })
      .exactOptional(),
    userType: z
      .enum(['USER_TYPE_UNSPECIFIED', 'USER_TYPE_AUTHED', 'USER_TYPE_GUEST'])
      .meta({ description: 'Whether the user is authed or guest.', examples: ['USER_TYPE_GUEST'] })
      .exactOptional(),
    partnerUserRef: z
      .string()
      .meta({
        description: 'The partnerUserId provided when initializing the onramp session.',
        examples: ['example_user_ref'],
      })
      .exactOptional(),
    contractAddress: z
      .string()
      .meta({
        description: 'The token contract address (populated when asset metadata is available).',
        examples: [''],
      })
      .exactOptional(),
    failureReason: z
      .enum([
        'FAILURE_REASON_UNSPECIFIED',
        'FAILURE_REASON_BUY_FAILED',
        'FAILURE_REASON_SEND_FAILED',
      ])
      .meta({
        description: 'The reason for failure (if applicable).',
        examples: ['FAILURE_REASON_UNSPECIFIED'],
      })
      .exactOptional(),
    endPartnerName: z
      .string()
      .meta({ description: 'The name of the developer app.', examples: [''] })
      .exactOptional(),
    errorCode: z
      .string()
      .meta({
        description: 'Error code for the transaction failure (if applicable).',
        examples: ['ERROR_CODE_UNSPECIFIED'],
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description:
          'The Onramp-issued identifier of the end partner this transaction was scoped to via the X-Onramp-Partner-Id header on the session that initiated it. Only present for transactions created by an aggregator on behalf of a registered end partner.',
        examples: ['1f1c19e8-d0e9-6443-b706-92a4d033d043'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Webhook payload for standard onramp transactions (guest checkout and authed flow). Serialized from the OnrampTransaction proto via protojson with eventType appended.',
  })
  .meta({ ref: 'OnrampTransactionPayload' })

export type OnrampTransactionPayload = z.infer<typeof OnrampTransactionPayloadSchema>

export const OrderFeeSchema = z
  .object({
    feeType: z
      .enum(['FEE_TYPE_UNSPECIFIED', 'FEE_TYPE_NETWORK', 'FEE_TYPE_EXCHANGE'])
      .meta({ description: 'The type of fee.', examples: ['FEE_TYPE_NETWORK'] })
      .exactOptional(),
    feeAmount: z
      .string()
      .meta({ description: 'The amount of the fee.', examples: ['0.5'] })
      .exactOptional(),
    feeCurrency: z
      .string()
      .meta({ description: 'The currency of the fee.', examples: ['USD'] })
      .exactOptional(),
  })
  .meta({ description: 'A fee associated with a Headless Onramp API order.' })
  .meta({ ref: 'OrderFee' })

export type OrderFee = z.infer<typeof OrderFeeSchema>

export const OnrampOrderPayloadSchema = z
  .object({
    eventType: z
      .string()
      .meta({ description: 'The webhook event type.', examples: ['onramp.transaction.success'] }),
    orderId: z
      .uuid()
      .meta({
        description: 'Unique order identifier.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    paymentTotal: z
      .string()
      .meta({ description: 'The total fiat amount paid.', examples: ['100.75'] })
      .exactOptional(),
    paymentSubtotal: z
      .string()
      .meta({
        description: 'The fiat amount converted to crypto (excluding fees).',
        examples: ['100'],
      })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .meta({ description: 'The fiat currency used for payment.', examples: ['USD'] })
      .exactOptional(),
    paymentMethod: z
      .enum([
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
      ])
      .meta({ description: 'The payment method used.', examples: ['GUEST_CHECKOUT_APPLE_PAY'] })
      .exactOptional(),
    purchaseAmount: z
      .string()
      .meta({ description: 'The amount of crypto purchased.', examples: ['100.000000'] })
      .exactOptional(),
    purchaseCurrency: z
      .string()
      .meta({ description: 'The crypto currency purchased.', examples: ['USDC'] })
      .exactOptional(),
    fees: z
      .array(OrderFeeSchema)
      .meta({
        description: 'Breakdown of fees for the order.',
        examples: [
          [
            { feeType: 'FEE_TYPE_NETWORK', feeAmount: '0.5', feeCurrency: 'USD' },
            { feeType: 'FEE_TYPE_EXCHANGE', feeAmount: '0.25', feeCurrency: 'USD' },
          ],
        ],
      })
      .exactOptional(),
    exchangeRate: z
      .string()
      .meta({ description: 'The exchange rate used for conversion.', examples: ['1'] })
      .exactOptional(),
    destinationAddress: z
      .string()
      .meta({
        description: 'The destination wallet address.',
        examples: ['0x1234567890abcdef1234567890abcdef12345678'],
      })
      .exactOptional(),
    destinationNetwork: z
      .string()
      .meta({ description: 'The blockchain network for delivery.', examples: ['base'] })
      .exactOptional(),
    status: z
      .enum([
        'ONRAMP_ORDER_STATUS_UNSPECIFIED',
        'ONRAMP_ORDER_STATUS_PENDING_AUTH',
        'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION',
        'ONRAMP_ORDER_STATUS_PENDING_PAYMENT',
        'ONRAMP_ORDER_STATUS_PROCESSING',
        'ONRAMP_ORDER_STATUS_COMPLETED',
        'ONRAMP_ORDER_STATUS_FAILED',
      ])
      .meta({
        description: 'The status of the order.',
        examples: ['ONRAMP_ORDER_STATUS_COMPLETED'],
      }),
    txHash: z
      .string()
      .meta({
        description: 'The onchain transaction hash (available once crypto is sent).',
        examples: ['0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the order was created.', examples: ['2025-09-10T10:30:00Z'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the order was last updated.', examples: ['2025-09-10T10:35:00Z'] })
      .exactOptional(),
    partnerUserRef: z
      .string()
      .meta({ description: 'The partner user reference ID.', examples: ['example_user_ref'] })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description:
          'The Onramp-issued identifier of the end partner this order was scoped to via the X-Onramp-Partner-Id header. Only present for orders created by an aggregator on behalf of a registered end partner.',
        examples: ['1f1c19e8-d0e9-6443-b706-92a4d033d043'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Webhook payload for Headless Onramp API orders (Apple Pay / Google Pay). Serialized from the OnrampOrder proto via protojson with eventType appended.',
  })
  .meta({ ref: 'OnrampOrderPayload' })

export type OnrampOrderPayload = z.infer<typeof OnrampOrderPayloadSchema>

export const OnrampTransactionEventSchema = z
  .xor([OnrampTransactionPayloadSchema, OnrampOrderPayloadSchema])
  .meta({
    description:
      'Webhook payload for all onramp transaction events (created, updated, success, failed). Shape depends on transaction type — standard flow (guest checkout / authorized) uses OnrampTransactionPayload, Headless API (Apple Pay / Google Pay) uses OnrampOrderPayload. Distinguish by presence of `orderId` (Headless) vs `transactionId` (standard).',
  })
  .meta({ ref: 'OnrampTransactionEvent' })

export type OnrampTransactionEvent = z.infer<typeof OnrampTransactionEventSchema>

export const OnrampTransactionCreatedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionCreatedEvent = z.infer<typeof OnrampTransactionCreatedEventSchema>

export const OnrampTransactionUpdatedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionUpdatedEvent = z.infer<typeof OnrampTransactionUpdatedEventSchema>

export const OnrampTransactionSuccessEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionSuccessEvent = z.infer<typeof OnrampTransactionSuccessEventSchema>

export const OnrampTransactionFailedEventSchema = OnrampTransactionEventSchema

export type OnrampTransactionFailedEvent = z.infer<typeof OnrampTransactionFailedEventSchema>

export const OfframpTransactionPayloadSchema = z
  .object({
    eventType: z
      .string()
      .meta({ description: 'The webhook event type.', examples: ['offramp.transaction.updated'] }),
    transactionId: z
      .string()
      .meta({
        description: 'Unique transaction identifier.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    status: z
      .enum([
        'TRANSACTION_STATUS_UNSPECIFIED',
        'TRANSACTION_STATUS_CREATED',
        'TRANSACTION_STATUS_EXPIRED',
        'TRANSACTION_STATUS_STARTED',
        'TRANSACTION_STATUS_SUCCESS',
        'TRANSACTION_STATUS_FAILED',
      ])
      .meta({
        description: 'Current status of the offramp transaction.',
        examples: ['TRANSACTION_STATUS_STARTED'],
      }),
    asset: z
      .string()
      .meta({
        description: 'The crypto currency being sold (e.g., "ETH", "USDC").',
        examples: ['ETH'],
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description: 'The blockchain network (e.g., "ethereum", "base").',
        examples: ['ethereum'],
      })
      .exactOptional(),
    sellAmount: MoneyAmountSchema.exactOptional(),
    total: MoneyAmountSchema.exactOptional(),
    minimumTotal: MoneyAmountSchema.exactOptional(),
    subtotal: MoneyAmountSchema.exactOptional(),
    coinbaseFee: MoneyAmountSchema.exactOptional(),
    exchangeRate: MoneyAmountSchema.exactOptional(),
    unitPrice: MoneyAmountSchema.exactOptional(),
    fromAddress: z
      .string()
      .meta({
        description: 'The address crypto was received from.',
        examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
      })
      .exactOptional(),
    toAddress: z
      .string()
      .meta({
        description: 'The address crypto was sent to (Coinbase deposit address).',
        examples: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was created.',
        examples: ['2025-09-02T02:34:13Z'],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the transaction was last updated.',
        examples: ['2025-09-02T02:40:00Z'],
      })
      .exactOptional(),
    txHash: z
      .string()
      .meta({
        description: 'The onchain transaction hash of the crypto send.',
        examples: ['0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'],
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description: 'The URL the user was redirected to after confirming the offramp.',
        examples: ['https://partner.com/offramp/complete'],
      })
      .exactOptional(),
    paymentMethod: z
      .enum([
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
      ])
      .meta({
        description: 'The payment method type used for cashout.',
        examples: ['ACH_BANK_ACCOUNT'],
      })
      .exactOptional(),
    partnerUserRef: z
      .string()
      .meta({
        description: 'The partnerUserId provided when initializing the offramp session.',
        examples: ['example_user_ref'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Webhook payload for offramp transactions. Serialized from the OfframpTransaction proto via protojson with eventType appended.',
  })
  .meta({ ref: 'OfframpTransactionPayload' })

export type OfframpTransactionPayload = z.infer<typeof OfframpTransactionPayloadSchema>

export const OfframpTransactionCreatedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionCreatedEvent = z.infer<typeof OfframpTransactionCreatedEventSchema>

export const OfframpTransactionUpdatedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionUpdatedEvent = z.infer<typeof OfframpTransactionUpdatedEventSchema>

export const OfframpTransactionSuccessEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionSuccessEvent = z.infer<typeof OfframpTransactionSuccessEventSchema>

export const OfframpTransactionFailedEventSchema = OfframpTransactionPayloadSchema

export type OfframpTransactionFailedEvent = z.infer<typeof OfframpTransactionFailedEventSchema>

export const PaymentSessionSummarySchema = z
  .object({
    paymentSessionId: PaymentSessionIdSchema.meta({
      description: 'The unique identifier of the payment session.',
      examples: ['paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
    }),
    entityId: z
      .string()
      .meta({
        description: 'The ID of the entity that owns the payment session.',
        examples: ['entity_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
      }),
    amount: z
      .string()
      .meta({
        description: 'A decimal representation of the payment amount, denominated in `asset`.',
        examples: ['1.00'],
      }),
    asset: AssetSchema.meta({
      description: 'The symbol of the asset for the payment amount.',
      examples: ['usdc'],
    }),
    source: PaymentSessionSourceSchema.meta({
      description:
        "The payer's address and network. Set after a successful authorization. Not present before authorization.",
      examples: [
        { address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456', network: 'base', asset: 'usdc' },
      ],
    }).exactOptional(),
    target: PaymentSessionTargetSchema.meta({
      description: 'The recipient of the payment.',
      examples: [{ address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' }],
    }),
    autoCapture: z
      .boolean()
      .meta({
        description:
          'When true, a capture is automatically created after a successful authorization.',
        examples: [false],
      }),
    expiries: PaymentExpiriesSchema.meta({
      description: 'Deadline timestamps for authorization, capture, and refund windows.',
      examples: [
        {
          authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
          captureExpiresAt: '2026-01-15T23:59:59.000Z',
          refundExpiresAt: '2026-02-15T23:59:59.000Z',
        },
      ],
    }),
    status: PaymentSessionStatusSchema.meta({
      description: 'The current status of the payment session at the time the event was emitted.',
      examples: ['authorization_succeeded'],
    }),
    balances: PaymentSessionBalancesSchema.meta({
      description:
        'Running balance totals for the payment session at the time the event was emitted.',
      examples: [{ capturable: '1.00', captured: '0', refundable: '0', refunded: '0' }],
    }),
    externalReferenceId: z
      .string()
      .max(256)
      .meta({
        description:
          "A merchant-provided internal identifier for this payment session, from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
        examples: ['merchant-order-abc123'],
      })
      .exactOptional(),
    customerDisplay: CustomerDisplaySchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the payment session was created.',
        examples: ['2025-06-15T12:00:00.000Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp at which the payment session was last updated.',
        examples: ['2025-06-15T12:05:00.000Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'PaymentSessionSummary' })

export type PaymentSessionSummary = z.infer<typeof PaymentSessionSummarySchema>

export const PaymentSessionEventDataSchema = z
  .object({
    paymentSession: PaymentSessionSummarySchema,
    authorization: z
      .object({
        authorizationId: AuthorizationIdSchema.meta({
          description: 'The unique identifier of the authorization.',
          examples: ['authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
        }),
        status: PaymentActionStatusSchema.meta({
          description: 'The current status of the authorization.',
          examples: ['succeeded'],
        }),
        amount: z
          .string()
          .meta({
            description:
              "A decimal representation of the authorized amount, denominated in the session's `asset`.",
            examples: ['1.00'],
          }),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this authorization, from the merchant's own system—not visible to the payer. Present only when supplied on the authorization request.",
          examples: ['merchant-authorization-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Customer-facing display data for this authorization, shown to the payer. Present when supplied on the authorization request or when the session's `orderCode` fallback applies; otherwise omitted.",
        }).exactOptional(),
        error: PaymentErrorSchema.meta({
          description: 'Error details, present only when the authorization failed.',
          examples: [
            {
              code: 'insufficient_funds',
              message: 'The payer does not have sufficient funds.',
              occurredAt: '2025-06-15T12:01:00.000Z',
            },
          ],
        }).exactOptional(),
        onchainTransactions: z
          .array(OnchainTransactionSchema)
          .meta({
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
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        source: PaymentSessionSourceSchema.meta({
          description:
            'The payer for this authorization. For wallet authorizations, this is the blockchain address that signed the payloads. For Coinbase authorizations, this is the authenticated Coinbase account.',
          examples: [
            {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
          ],
        }).exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the authorization was created.',
            examples: ['2025-06-15T12:00:30.000Z'],
          }),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the authorization was last updated.',
            examples: ['2025-06-15T12:01:00.000Z'],
          }),
      })
      .meta({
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
      })
      .exactOptional(),
    capture: z
      .object({
        captureId: CaptureIdSchema.meta({
          description: 'The unique identifier of the capture.',
          examples: ['capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be'],
        }),
        status: PaymentActionStatusSchema.meta({
          description: 'The current status of the capture.',
          examples: ['succeeded'],
        }),
        amount: z
          .string()
          .meta({
            description:
              "A decimal representation of the captured amount, denominated in the session's `asset`.",
            examples: ['1.00'],
          }),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this capture, from the merchant's own system—not visible to the payer. For an auto-capture, it is copied from the authorization.",
          examples: ['merchant-capture-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Customer-facing display data for this capture, shown to the payer. An auto-capture reuses the authorization's `referenceCode`.",
        }).exactOptional(),
        finalCapture: z
          .boolean()
          .meta({
            description:
              'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
            examples: [true],
          }),
        error: PaymentErrorSchema.meta({
          description: 'Error details, present only when the capture failed.',
          examples: [
            {
              code: 'capture_failed',
              message: 'The capture could not be completed.',
              occurredAt: '2025-06-15T12:05:00.000Z',
            },
          ],
        }).exactOptional(),
        onchainTransactions: z
          .array(OnchainTransactionSchema)
          .meta({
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
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the capture was created.',
            examples: ['2025-06-15T12:04:30.000Z'],
          }),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the capture was last updated.',
            examples: ['2025-06-15T12:05:00.000Z'],
          }),
      })
      .meta({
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
      })
      .exactOptional(),
    void: z
      .object({
        voidId: VoidIdSchema.meta({
          description: 'The unique identifier of the void.',
          examples: ['void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
        }),
        status: PaymentActionStatusSchema.meta({
          description: 'The current status of the void.',
          examples: ['succeeded'],
        }),
        amount: z
          .string()
          .meta({
            description:
              "A decimal representation of the voided amount, denominated in the session's `asset`.",
            examples: ['1.00'],
          }),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer. Present only when supplied on the create void request.",
          examples: ['merchant-void-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Customer-facing display data for this void, shown to the payer. Present when supplied on the create void request or when the session's `orderCode` fallback applies; otherwise omitted.",
        }).exactOptional(),
        error: PaymentErrorSchema.meta({
          description: 'Error details, present only when the void failed.',
          examples: [
            {
              code: 'void_failed',
              message: 'The void could not be completed.',
              occurredAt: '2025-06-15T12:10:00.000Z',
            },
          ],
        }).exactOptional(),
        onchainTransactions: z
          .array(OnchainTransactionSchema)
          .meta({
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
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the void was created.',
            examples: ['2025-06-15T12:09:30.000Z'],
          }),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the void was last updated.',
            examples: ['2025-06-15T12:10:00.000Z'],
          }),
      })
      .meta({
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
      })
      .exactOptional(),
    refund: z
      .object({
        refundId: RefundIdSchema.meta({
          description: 'The unique identifier of the refund.',
          examples: ['refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
        }),
        status: PaymentActionStatusSchema.meta({
          description: 'The current status of the refund.',
          examples: ['succeeded'],
        }),
        amount: z
          .string()
          .meta({
            description:
              "A decimal representation of the refunded amount, denominated in the session's `asset`.",
            examples: ['0.50'],
          }),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer. Present only when supplied on the create refund request.",
          examples: ['merchant-refund-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Customer-facing display data for this refund, shown to the payer. Present when supplied on the create refund request or when the session's `orderCode` fallback applies; otherwise omitted.",
        }).exactOptional(),
        reason: z
          .string()
          .meta({
            description: 'The reason for the refund, if provided when the refund was created.',
            examples: ['Customer returned the item.'],
          })
          .exactOptional(),
        error: PaymentErrorSchema.meta({
          description: 'Error details, present only when the refund failed.',
          examples: [
            {
              code: 'refund_failed',
              message: 'The refund could not be completed.',
              occurredAt: '2025-06-15T12:15:00.000Z',
            },
          ],
        }).exactOptional(),
        onchainTransactions: z
          .array(OnchainTransactionSchema)
          .meta({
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
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the refund was created.',
            examples: ['2025-06-15T12:14:30.000Z'],
          }),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 timestamp at which the refund was last updated.',
            examples: ['2025-06-15T12:15:00.000Z'],
          }),
      })
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PaymentSessionEventData' })

export type PaymentSessionEventData = z.infer<typeof PaymentSessionEventDataSchema>

export const PaymentSessionEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for this webhook event. Use this for idempotency.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this event occurred (ISO 8601 format).',
        examples: ['2025-06-01T12:00:00Z'],
      }),
    data: PaymentSessionEventDataSchema,
  })
  .meta({ description: 'Common fields included in every PaymentSessionEvent payload.' })
  .meta({ ref: 'PaymentSessionEventBase' })

export type PaymentSessionEventBase = z.infer<typeof PaymentSessionEventBaseSchema>

export const AcceptancePaymentSessionCreatedEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.created')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.created'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionCreatedEvent' })

export type AcceptancePaymentSessionCreatedEvent = z.infer<
  typeof AcceptancePaymentSessionCreatedEventSchema
>

export const AcceptancePaymentSessionCanceledEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.canceled')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.canceled'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionCanceledEvent' })

export type AcceptancePaymentSessionCanceledEvent = z.infer<
  typeof AcceptancePaymentSessionCanceledEventSchema
>

export const AcceptancePaymentSessionAuthorizationPendingEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.authorization_pending')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.authorization_pending'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionAuthorizationPendingEvent' })

export type AcceptancePaymentSessionAuthorizationPendingEvent = z.infer<
  typeof AcceptancePaymentSessionAuthorizationPendingEventSchema
>

export const AcceptancePaymentSessionAuthorizationSucceededEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.authorization_succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.authorization_succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionAuthorizationSucceededEvent' })

export type AcceptancePaymentSessionAuthorizationSucceededEvent = z.infer<
  typeof AcceptancePaymentSessionAuthorizationSucceededEventSchema
>

export const AcceptancePaymentSessionAuthorizationFailedEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.authorization_failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.authorization_failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionAuthorizationFailedEvent' })

export type AcceptancePaymentSessionAuthorizationFailedEvent = z.infer<
  typeof AcceptancePaymentSessionAuthorizationFailedEventSchema
>

export const AcceptancePaymentSessionCapturePendingEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.capture_pending')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.capture_pending'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionCapturePendingEvent' })

export type AcceptancePaymentSessionCapturePendingEvent = z.infer<
  typeof AcceptancePaymentSessionCapturePendingEventSchema
>

export const AcceptancePaymentSessionCaptureSucceededEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.capture_succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.capture_succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionCaptureSucceededEvent' })

export type AcceptancePaymentSessionCaptureSucceededEvent = z.infer<
  typeof AcceptancePaymentSessionCaptureSucceededEventSchema
>

export const AcceptancePaymentSessionCaptureFailedEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.capture_failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.capture_failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionCaptureFailedEvent' })

export type AcceptancePaymentSessionCaptureFailedEvent = z.infer<
  typeof AcceptancePaymentSessionCaptureFailedEventSchema
>

export const AcceptancePaymentSessionRefundPendingEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.refund_pending')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.refund_pending'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionRefundPendingEvent' })

export type AcceptancePaymentSessionRefundPendingEvent = z.infer<
  typeof AcceptancePaymentSessionRefundPendingEventSchema
>

export const AcceptancePaymentSessionRefundSucceededEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.refund_succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.refund_succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionRefundSucceededEvent' })

export type AcceptancePaymentSessionRefundSucceededEvent = z.infer<
  typeof AcceptancePaymentSessionRefundSucceededEventSchema
>

export const AcceptancePaymentSessionRefundFailedEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.refund_failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.refund_failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionRefundFailedEvent' })

export type AcceptancePaymentSessionRefundFailedEvent = z.infer<
  typeof AcceptancePaymentSessionRefundFailedEventSchema
>

export const AcceptancePaymentSessionVoidPendingEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.void_pending')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.void_pending'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionVoidPendingEvent' })

export type AcceptancePaymentSessionVoidPendingEvent = z.infer<
  typeof AcceptancePaymentSessionVoidPendingEventSchema
>

export const AcceptancePaymentSessionVoidSucceededEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.void_succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.void_succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionVoidSucceededEvent' })

export type AcceptancePaymentSessionVoidSucceededEvent = z.infer<
  typeof AcceptancePaymentSessionVoidSucceededEventSchema
>

export const AcceptancePaymentSessionVoidFailedEventSchema = z
  .intersection(
    PaymentSessionEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.payment_session.void_failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.payment_session.void_failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptancePaymentSessionVoidFailedEvent' })

export type AcceptancePaymentSessionVoidFailedEvent = z.infer<
  typeof AcceptancePaymentSessionVoidFailedEventSchema
>

export const MandateEventDataSchema = z
  .object({
    mandate: MandateSchema,
    approval: ApprovalSchema.meta({
      description:
        'The approval attempt this event concerns. Present only on the approval events (`acceptance.mandate.approval_initiated`, `acceptance.mandate.approval_succeeded`, and `acceptance.mandate.approval_failed`); absent on all other events. A `failed` approval carries an `error`.',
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
    }).exactOptional(),
    revocation: RevocationSchema.meta({
      description:
        'The wallet revocation this event concerns. Present only on revocation events (`revocation_initiated`, `revocation_succeeded`, `revocation_failed`); absent on all others. A `failed` revocation carries an `error`.',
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
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MandateEventData' })

export type MandateEventData = z.infer<typeof MandateEventDataSchema>

export const MandateEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for this webhook event. Use this for idempotency.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this event occurred (ISO 8601 format).',
        examples: ['2025-06-01T12:00:00Z'],
      }),
    data: MandateEventDataSchema,
  })
  .meta({ description: 'Common fields included in every mandate webhook event payload.' })
  .meta({ ref: 'MandateEventBase' })

export type MandateEventBase = z.infer<typeof MandateEventBaseSchema>

export const AcceptanceMandateCreatedEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.created')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.created'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateCreatedEvent' })

export type AcceptanceMandateCreatedEvent = z.infer<typeof AcceptanceMandateCreatedEventSchema>

export const AcceptanceMandateCanceledEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.canceled')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.canceled'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateCanceledEvent' })

export type AcceptanceMandateCanceledEvent = z.infer<typeof AcceptanceMandateCanceledEventSchema>

export const AcceptanceMandateApprovalInitiatedEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.approval_initiated')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.approval_initiated'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateApprovalInitiatedEvent' })

export type AcceptanceMandateApprovalInitiatedEvent = z.infer<
  typeof AcceptanceMandateApprovalInitiatedEventSchema
>

export const AcceptanceMandateApprovalSucceededEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.approval_succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.approval_succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateApprovalSucceededEvent' })

export type AcceptanceMandateApprovalSucceededEvent = z.infer<
  typeof AcceptanceMandateApprovalSucceededEventSchema
>

export const AcceptanceMandateApprovalFailedEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.approval_failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.approval_failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateApprovalFailedEvent' })

export type AcceptanceMandateApprovalFailedEvent = z.infer<
  typeof AcceptanceMandateApprovalFailedEventSchema
>

export const AcceptanceMandateRevocationInitiatedEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.revocation_initiated')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.revocation_initiated'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateRevocationInitiatedEvent' })

export type AcceptanceMandateRevocationInitiatedEvent = z.infer<
  typeof AcceptanceMandateRevocationInitiatedEventSchema
>

export const AcceptanceMandateRevocationSucceededEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.revocation_succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.revocation_succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateRevocationSucceededEvent' })

export type AcceptanceMandateRevocationSucceededEvent = z.infer<
  typeof AcceptanceMandateRevocationSucceededEventSchema
>

export const AcceptanceMandateRevocationFailedEventSchema = z
  .intersection(
    MandateEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.mandate.revocation_failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.mandate.revocation_failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceMandateRevocationFailedEvent' })

export type AcceptanceMandateRevocationFailedEvent = z.infer<
  typeof AcceptanceMandateRevocationFailedEventSchema
>

export const DisbursementEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description:
          'The unique identifier for this webhook event. Use it to deduplicate deliveries.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC ISO 8601 timestamp when the event occurred.',
        examples: ['2025-06-01T12:00:00Z'],
      }),
    data: DisbursementSchema,
  })
  .meta({ description: 'Fields shared by disbursement webhook events.' })
  .meta({ ref: 'DisbursementEventBase' })

export type DisbursementEventBase = z.infer<typeof DisbursementEventBaseSchema>

export const AcceptanceDisbursementPendingEventSchema = z
  .intersection(
    DisbursementEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.disbursement.pending')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.disbursement.pending'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceDisbursementPendingEvent' })

export type AcceptanceDisbursementPendingEvent = z.infer<
  typeof AcceptanceDisbursementPendingEventSchema
>

export const AcceptanceDisbursementSucceededEventSchema = z
  .intersection(
    DisbursementEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.disbursement.succeeded')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.disbursement.succeeded'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceDisbursementSucceededEvent' })

export type AcceptanceDisbursementSucceededEvent = z.infer<
  typeof AcceptanceDisbursementSucceededEventSchema
>

export const AcceptanceDisbursementFailedEventSchema = z
  .intersection(
    DisbursementEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.disbursement.failed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.disbursement.failed'],
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceDisbursementFailedEvent' })

export type AcceptanceDisbursementFailedEvent = z.infer<
  typeof AcceptanceDisbursementFailedEventSchema
>

export const TopUpLinkEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description: 'Unique identifier for this webhook event. Use this for idempotency.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this event occurred (ISO 8601 format).',
        examples: ['2026-09-11T20:00:00Z'],
      }),
  })
  .meta({ description: 'Common fields included in every Top-Up Link webhook event payload.' })
  .meta({ ref: 'TopUpLinkEventBase' })

export type TopUpLinkEventBase = z.infer<typeof TopUpLinkEventBaseSchema>

export const TopUpLinkCreatedEventDataSchema = z
  .object({ topUpLink: TopUpLinkSchema })
  .meta({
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
  })
  .meta({ ref: 'TopUpLinkCreatedEventData' })

export type TopUpLinkCreatedEventData = z.infer<typeof TopUpLinkCreatedEventDataSchema>

export const AcceptanceTopUpLinkCreatedEventSchema = z
  .intersection(
    TopUpLinkEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.top_up_link.created')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.top_up_link.created'],
        }),
      data: TopUpLinkCreatedEventDataSchema,
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceTopUpLinkCreatedEvent' })

export type AcceptanceTopUpLinkCreatedEvent = z.infer<typeof AcceptanceTopUpLinkCreatedEventSchema>

export const TopUpLinkFundsAddedEventDataSchema = z
  .object({
    topUpLinkId: TopUpLinkIdSchema,
    toppedUpAmount: TopUpLinkAmountSchema.meta({
      description:
        "The actual net amount credited by this purchase, denominated in `asset`. Never cumulative and independent of the link's suggested amounts.",
      examples: ['100.00'],
    }),
    asset: TopUpLinkAssetSchema.meta({
      description: 'The asset credited by this purchase. Currently, only `usdc` is supported.',
      examples: ['usdc'],
    }),
  })
  .meta({
    description:
      'The `data` payload for the `acceptance.top_up_link.funds_added` event. The event reports the purchase that spent the link. `eventId` (from `TopUpLinkEventBase`) uniquely identifies and deduplicates this event; `topUpLinkId` associates it with the link the purchase spent.',
    examples: [
      {
        topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
        toppedUpAmount: '100.00',
        asset: 'usdc',
      },
    ],
  })
  .meta({ ref: 'TopUpLinkFundsAddedEventData' })

export type TopUpLinkFundsAddedEventData = z.infer<typeof TopUpLinkFundsAddedEventDataSchema>

export const AcceptanceTopUpLinkFundsAddedEventSchema = z
  .intersection(
    TopUpLinkEventBaseSchema,
    z.object({
      eventType: z
        .literal('acceptance.top_up_link.funds_added')
        .meta({
          description: 'The type of webhook event.',
          examples: ['acceptance.top_up_link.funds_added'],
        }),
      data: TopUpLinkFundsAddedEventDataSchema,
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'AcceptanceTopUpLinkFundsAddedEvent' })

export type AcceptanceTopUpLinkFundsAddedEvent = z.infer<
  typeof AcceptanceTopUpLinkFundsAddedEventSchema
>

export const HealthOperationSchema = z
  .enum([
    'payment_session_authorize_wallet',
    'payment_session_authorize_coinbase',
    'payment_session_authorize_x402',
    'payment_session_capture',
    'payment_session_void',
    'payment_session_refund',
    'disbursement',
    'account_linking',
  ])
  .meta({
    description:
      'A finer-grained operation within a service. Optional — omitted when a health status or maintenance window applies to the service as a whole.',
    examples: ['payment_session_capture'],
  })
  .meta({ ref: 'HealthOperation' })

export type HealthOperation = z.infer<typeof HealthOperationSchema>

export const HealthStatusValueSchema = z
  .enum([
    'operational',
    'degraded_performance',
    'partial_outage',
    'major_outage',
    'under_maintenance',
  ])
  .meta({
    description:
      'The operational status of a service or operation. `operational`, `degraded_performance`, `partial_outage`, and `major_outage` form a severity ladder that can move up or down between adjacent levels as an organic issue develops or recovers.',
    examples: ['major_outage'],
  })
  .meta({ ref: 'HealthStatusValue' })

export type HealthStatusValue = z.infer<typeof HealthStatusValueSchema>

export const HealthStatusSchema = z
  .object({
    service: HealthServiceSchema.meta({ description: 'The service this status applies to.' }),
    operation: HealthOperationSchema.meta({
      description:
        'The operation this status applies to. Omitted when the status applies to the service as a whole.',
    }).exactOptional(),
    status: HealthStatusValueSchema.meta({ description: 'The current health status.' }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this status took effect.',
        examples: ['2026-04-21T14:30:00.000Z'],
      }),
    message: z
      .string()
      .meta({
        description: 'A human-readable description of the status.',
        examples: ['Elevated error rates observed.'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'HealthStatus' })

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const HealthStatusUpdatedEventSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description:
          'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
        examples: ['9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
        examples: ['2026-04-21T14:32:00.000Z'],
      }),
    eventType: z
      .literal('health.status.updated')
      .meta({ description: 'The type of webhook event.', examples: ['health.status.updated'] }),
    data: HealthStatusSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'HealthStatusUpdatedEvent' })

export type HealthStatusUpdatedEvent = z.infer<typeof HealthStatusUpdatedEventSchema>

export const MaintenanceEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description:
          'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
        examples: ['9d3f2b1a-6e4c-4a8b-9f1d-2c7a5e8b4f60'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The UTC ISO 8601 timestamp at which this event's transition occurred, not the time at which this webhook was delivered.",
        examples: ['2026-04-21T14:32:00.000Z'],
      }),
  })
  .meta({ description: 'Common fields included in every maintenance event payload.' })
  .meta({ ref: 'MaintenanceEventBase' })

export type MaintenanceEventBase = z.infer<typeof MaintenanceEventBaseSchema>

export const MaintenanceStatusSchema = z
  .enum(['scheduled', 'started', 'completed', 'canceled'])
  .meta({
    description:
      'The lifecycle status of a maintenance window: `scheduled` → `started` → `completed`, or `scheduled` → `canceled`. `completed` and `canceled` are terminal.',
    examples: ['scheduled'],
  })
  .meta({ ref: 'MaintenanceStatus' })

export type MaintenanceStatus = z.infer<typeof MaintenanceStatusSchema>

export const MaintenanceWindowSchema = z
  .object({
    service: HealthServiceSchema.meta({
      description: 'The service this maintenance window applies to.',
    }),
    operation: HealthOperationSchema.meta({
      description:
        'The operation this maintenance window applies to. Omitted when the maintenance window applies to the service as a whole.',
    }).exactOptional(),
    startsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start time of the maintenance window: in the future for a `scheduled` window, in the past for one that has already `started`.',
        examples: ['2026-04-22T02:00:00.000Z'],
      }),
    expectedDurationSeconds: z
      .int()
      .min(0)
      .meta({
        description: 'The expected duration of the maintenance window, in seconds.',
        examples: [7200],
      })
      .exactOptional(),
    status: MaintenanceStatusSchema.meta({
      description: 'The current status of the maintenance window.',
    }),
    message: z
      .string()
      .meta({
        description: 'A human-readable description of the maintenance window.',
        examples: ['Scheduled maintenance window.'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MaintenanceWindow' })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const HealthMaintenanceScheduledEventSchema = z
  .intersection(
    MaintenanceEventBaseSchema,
    z.object({
      eventType: z
        .literal('health.maintenance.scheduled')
        .meta({
          description: 'The type of webhook event.',
          examples: ['health.maintenance.scheduled'],
        }),
      data: z
        .intersection(
          MaintenanceWindowSchema,
          z.object({ status: z.literal('scheduled').exactOptional() }),
        )
        .meta({
          description:
            "Announces a future maintenance window. Does not change the affected service's or operation's current recorded status.",
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'HealthMaintenanceScheduledEvent' })

export type HealthMaintenanceScheduledEvent = z.infer<typeof HealthMaintenanceScheduledEventSchema>

export const HealthMaintenanceStartedEventSchema = z
  .intersection(
    MaintenanceEventBaseSchema,
    z.object({
      eventType: z
        .literal('health.maintenance.started')
        .meta({
          description: 'The type of webhook event.',
          examples: ['health.maintenance.started'],
        }),
      data: z
        .intersection(
          MaintenanceWindowSchema,
          z.object({ status: z.literal('started').exactOptional() }),
        )
        .meta({
          description:
            "Fired when a previously scheduled maintenance window begins. The affected service's or operation's effective health status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority.",
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'HealthMaintenanceStartedEvent' })

export type HealthMaintenanceStartedEvent = z.infer<typeof HealthMaintenanceStartedEventSchema>

export const HealthMaintenanceCompletedEventSchema = z
  .intersection(
    MaintenanceEventBaseSchema,
    z.object({
      eventType: z
        .literal('health.maintenance.completed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['health.maintenance.completed'],
        }),
      data: z
        .intersection(
          MaintenanceWindowSchema,
          z.object({ status: z.literal('completed').exactOptional() }),
        )
        .meta({
          description:
            "Fired when a maintenance window ends normally. The affected service's or operation's effective health status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'HealthMaintenanceCompletedEvent' })

export type HealthMaintenanceCompletedEvent = z.infer<typeof HealthMaintenanceCompletedEventSchema>

export const HealthMaintenanceCanceledEventSchema = z
  .intersection(
    MaintenanceEventBaseSchema,
    z.object({
      eventType: z
        .literal('health.maintenance.canceled')
        .meta({
          description: 'The type of webhook event.',
          examples: ['health.maintenance.canceled'],
        }),
      data: z
        .intersection(
          MaintenanceWindowSchema,
          z.object({ status: z.literal('canceled').exactOptional() }),
        )
        .meta({
          description:
            'Fired when a previously scheduled maintenance window is canceled before it starts.',
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'HealthMaintenanceCanceledEvent' })

export type HealthMaintenanceCanceledEvent = z.infer<typeof HealthMaintenanceCanceledEventSchema>

export const CustomersEventBaseSchema = z
  .object({
    eventId: z
      .uuid()
      .meta({
        description:
          'Unique identifier for this logical webhook event. Webhooks are delivered at least once, so your endpoint may receive duplicate deliveries for the same event. Use this `eventId` as the idempotency/deduplication key.',
        examples: ['3a7f8b2e-1c4d-4e9a-b5f6-d8a2c0e7f194'],
      }),
    eventType: z
      .string()
      .meta({
        description: 'The type of webhook event.',
        examples: ['customers.customer.deleted'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp at which the underlying state change occurred, not the time at which this webhook was delivered.',
        examples: ['2026-04-01T12:00:02Z'],
      }),
  })
  .meta({
    description: 'Common envelope fields included in every Customers webhook event payload.',
  })
  .meta({ ref: 'CustomersEventBase' })

export type CustomersEventBase = z.infer<typeof CustomersEventBaseSchema>

export const CustomersCapabilityChangedEventSchema = z
  .intersection(
    CustomersEventBaseSchema,
    z.object({
      eventType: z
        .literal('customers.capability.changed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['customers.capability.changed'],
        }),
      data: z
        .object({
          customerId: CustomerIdSchema.meta({
            description: 'The CDP Customer ID the event applies to.',
            examples: ['customer_38d54acb-0868-431c-a88e-1ffcb62655eb'],
          }),
          capabilities: z
            .array(
              z
                .object({
                  code: CapabilityNameSchema.meta({
                    description: 'The capability whose status changed.',
                    examples: ['custodyFiat'],
                  }),
                  status: CapabilityStatusSchema.meta({
                    description: 'The new status of the capability after the change.',
                    examples: ['active'],
                  }),
                })
                .meta({
                  description:
                    'A single capability whose status changed. Carries only `{code, status}`.',
                  examples: [{ code: 'custodyFiat', status: 'active' }],
                }),
            )
            .min(1)
            .meta({
              description: 'The set of capabilities whose status changed in this event.',
              examples: [
                [
                  { code: 'custodyFiat', status: 'inactive' },
                  { code: 'custodyStablecoin', status: 'inactive' },
                  { code: 'transferFiat', status: 'inactive' },
                ],
              ],
            }),
        })
        .meta({
          description:
            'Payload body for the `customers.capability.changed` event. Emitted when the status of a capability changes. Several capabilities may change in a single event, with each change represented by a distinct entry in the `capabilities` array.',
          examples: [
            {
              customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb',
              capabilities: [{ code: 'custodyFiat', status: 'active' }],
            },
          ],
        }),
    }),
  )
  .meta({ ref: 'CustomersCapabilityChangedEvent' })

export type CustomersCapabilityChangedEvent = z.infer<typeof CustomersCapabilityChangedEventSchema>

export const CustomersCustomerDeletedEventSchema = z
  .intersection(
    CustomersEventBaseSchema,
    z.object({
      eventType: z
        .literal('customers.customer.deleted')
        .meta({
          description: 'The type of webhook event.',
          examples: ['customers.customer.deleted'],
        }),
      data: z
        .object({
          customerId: CustomerIdSchema.meta({
            description: 'The ID of the deleted Customer.',
            examples: ['customer_38d54acb-0868-431c-a88e-1ffcb62655eb'],
          }),
        })
        .meta({
          description:
            'Payload body for the `customers.customer.deleted` event. Emitted when the Customer record is deleted; this transition is terminal.',
          examples: [{ customerId: 'customer_38d54acb-0868-431c-a88e-1ffcb62655eb' }],
        }),
    }),
  )
  .meta({ ref: 'CustomersCustomerDeletedEvent' })

export type CustomersCustomerDeletedEvent = z.infer<typeof CustomersCustomerDeletedEventSchema>

export const RequirementFieldNameSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Flat camelCase field name of a customer data requirement\n(e.g., `ssnLast4`, `addressCity`).\n',
    examples: ['ssnLast4'],
  })
  .meta({ ref: 'RequirementFieldName' })

export type RequirementFieldName = z.infer<typeof RequirementFieldNameSchema>

export const CustomersRequirementChangedEventSchema = z
  .intersection(
    CustomersEventBaseSchema,
    z.object({
      eventType: z
        .literal('customers.requirement.changed')
        .meta({
          description: 'The type of webhook event.',
          examples: ['customers.requirement.changed'],
        }),
      data: z
        .object({
          customerId: CustomerIdSchema.meta({
            description: 'The CDP Customer ID the event applies to.',
            examples: ['customer_38d54acb-0868-431c-a88e-1ffcb62655eb'],
          }),
          requirements: z
            .array(
              z
                .object({
                  field: RequirementFieldNameSchema.meta({
                    description:
                      'The requirement that changed. Identical to the corresponding key of `requirements` on `GET /v2/customers/{customerId}`.',
                    examples: ['fullSsn'],
                  }),
                  status: z
                    .enum(['due', 'past_due', 'pending', 'rejected', 'cleared'])
                    .meta({
                      description:
                        'The new status of the requirement after the change. `due`, `past_due`, `pending`, and `rejected` match `RequirementStatus`. `cleared` means verification passed and the requirement no longer appears on `GET /v2/customers/{customerId}`. When `status` is `rejected`, resubmit that field on the Customer.',
                      examples: ['rejected'],
                    }),
                  impact: z
                    .array(CapabilityNameSchema)
                    .meta({
                      description:
                        'Capability codes gated by this requirement, sorted alphabetically. Matches `impact` on the corresponding `GET /v2/customers/{customerId}` requirement entry. Omit when `status` is `cleared`.',
                      examples: [['tradeCrypto']],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A single requirement whose status changed. Carries `{field, status}` and, when the requirement still gates capabilities, `impact`.',
                  examples: [{ field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] }],
                }),
            )
            .min(1)
            .meta({
              description: 'The set of requirements whose status changed in this event.',
              examples: [
                [
                  { field: 'fullSsn', status: 'rejected', impact: ['tradeCrypto'] },
                  { field: 'ssnLast4', status: 'cleared' },
                ],
              ],
            }),
        })
        .meta({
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
        }),
    }),
  )
  .meta({ ref: 'CustomersRequirementChangedEvent' })

export type CustomersRequirementChangedEvent = z.infer<
  typeof CustomersRequirementChangedEventSchema
>

export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(20),
)
export const PageTokenParamsSchema = resolver(z.string())
export const IdempotencyKeyParamsSchema = resolver(z.string().min(1).max(128))
export const XWalletAuthParamsSchema = resolver(z.string())
export const EndUserUserIdParamsSchema = resolver(z.string().regex(/^[a-zA-Z0-9-]{1,100}$/))
export const ProjectIDOptionalParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
)
export const XWalletAuthOptionalParamsSchema = resolver(z.string())
export const XDeveloperAuthParamsSchema = resolver(z.string())
export const PolicyGroupTypeParamsSchema = resolver(PolicyGroupTypeSchema)
export const OnrampPartnerIdParamsSchema = resolver(
  z.uuid().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
)
export const WebhookSignatureParamsSchema = resolver(z.string())
export const Hook0SignatureParamsSchema = resolver(z.string())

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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
      examples: { unauthorized: { $ref: '#/components/examples/Unauthorized' } },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'User forbidden from performing the action.',
  'x-error-types': ['forbidden'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      examples: { forbidden: { $ref: '#/components/examples/Forbidden' } },
    },
  },
}
export const RateLimitExceededResponse = {
  description: 'Rate limit exceeded.',
  'x-error-types': ['rate_limit_exceeded'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      examples: { rate_limit_exceeded: { $ref: '#/components/examples/RateLimitExceeded' } },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal server error.',
  'x-error-types': ['internal_server_error'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      examples: { internal_server_error: { $ref: '#/components/examples/InternalServerError' } },
    },
  },
}
export const BadGatewayErrorResponse = {
  description: 'Bad gateway.',
  'x-error-types': ['bad_gateway'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      examples: { bad_gateway: { $ref: '#/components/examples/BadGateway' } },
    },
  },
}
export const ServiceUnavailableErrorResponse = {
  description: 'Service unavailable.',
  'x-error-types': ['service_unavailable'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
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
      schema: resolver(z.string()),
      example:
        'eyJ4NDAyVmVyc2lvbiI6MiwiZXJyb3IiOiJQQVlNRU5ULVNJR05BVFVSRSBoZWFkZXIgaXMgcmVxdWlyZWQiLCJyZXNvdXJjZSI6eyJ1cmwiOiJodHRwczovL2FwaS5leGFtcGxlLmNvbS9wcmVtaXVtLWRhdGEiLCJkZXNjcmlwdGlvbiI6IkFjY2VzcyB0byBwcmVtaXVtIG1hcmtldCBkYXRhIiwibWltZVR5cGUiOiJhcHBsaWNhdGlvbi9qc29uIn0sImFjY2VwdHMiOlt7InNjaGVtZSI6ImV4YWN0IiwibmV0d29yayI6ImVpcDE1NTo4NDUzMiIsImFtb3VudCI6IjEwMDAwIiwiYXNzZXQiOiIweDAzNkNiRDUzODQyYzU0MjY2MzRlNzkyOTU0MWVDMjMxOGYzZENGN2UiLCJwYXlUbyI6IjB4MjA5NjkzQmM2YWZjMEM1MzI4YkEzNkZhRjAzQzUxNEVGMzEyMjg3QyIsIm1heFRpbWVvdXRTZWNvbmRzIjo2MCwiZXh0cmEiOnsibmFtZSI6IlVTREMiLCJ2ZXJzaW9uIjoiMiJ9fV19',
    },
  },
  'x-error-types': ['payment_required'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      examples: { payment_required: { $ref: '#/components/examples/PaymentRequired' } },
    },
  },
}
export const AlreadyExistsErrorResponse = {
  description: 'The resource already exists.',
  'x-error-types': ['already_exists'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
      examples: { timed_out: { $ref: '#/components/examples/TimedOut' } },
    },
  },
}
export const InvalidSQLQueryErrorResponse = {
  description: 'The underlying SQL string is invalid.',
  'x-error-types': ['invalid_sql_query'],
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
      examples: { client_closed_request: { $ref: '#/components/examples/ClientClosedRequest' } },
    },
  },
}
export const X402VerifyResponseResponse = {
  description: 'Successfully verified payment on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          isValid: z
            .boolean()
            .meta({ description: 'Indicates whether the payment is valid.', examples: [false] }),
          invalidReason: X402VerifyInvalidReasonSchema.exactOptional(),
          invalidMessage: z
            .string()
            .meta({
              description: 'The message describing the invalid reason.',
              examples: ['Insufficient funds'],
            })
            .exactOptional(),
          payer: BlockchainAddressSchema.meta({
            description:
              'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          extra: z
            .any()
            .meta({
              description: 'Optional scheme-specific verify metadata returned by the facilitator.',
              examples: [{}],
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const X402VerifyInvalidErrorResponse = {
  description: 'Invalid payment verification on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(X402VerifyPaymentRejectionSchema),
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
        z.object({
          success: z
            .boolean()
            .meta({
              description: 'Indicates whether the payment settlement is successful.',
              examples: [false],
            }),
          errorReason: X402SettleErrorReasonSchema.exactOptional(),
          errorMessage: z
            .string()
            .meta({
              description: 'The message describing the error reason.',
              examples: ['Insufficient funds'],
            })
            .exactOptional(),
          payer: BlockchainAddressSchema.meta({
            description:
              'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          transaction: z
            .string()
            .regex(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
            .meta({
              description:
                'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
              examples: ['0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9'],
            }),
          network: z
            .string()
            .meta({
              description: 'The network where the settlement occurred.',
              examples: ['base'],
            }),
          amount: z
            .string()
            .meta({
              description: 'The amount that was settled, in atomic units.',
              examples: ['1000000'],
            })
            .exactOptional(),
          extra: z
            .any()
            .meta({
              description: 'Optional scheme-specific success metadata returned by the facilitator.',
              examples: [
                {
                  chargedAmount: '1000000',
                  channelState: {
                    channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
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
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const X402SettleErrorResponse = {
  description: 'Unsuccessful payment settlement on the x402 protocol.',
  content: {
    'application/json': {
      schema: resolver(X402SettlePaymentRejectionSchema),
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
        z.object({
          kinds: z.array(X402SupportedPaymentKindSchema).meta({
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
          extensions: z
            .array(z.string())
            .meta({
              description: 'The list of supported x402 extensions.',
              examples: [['bazaar', 'builder-code', 'eip2612GasSponsoring']],
            }),
          signers: z
            .record(z.string(), z.array(z.string()))
            .meta({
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
