import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AccountTypeSchema,
  AccountIdSchema,
  UrlSchema,
  CapabilityNameSchema,
  CreateAccountRequestSchema,
  UpdateAccountPolicyRequestSchema,
  AssetSchema,
  CustomerIdSchema,
  CustomerTypeSchema,
  EmailSchema,
  CountryCodeSchema,
  PhoneNumberSchema,
  CreateCustomerRequestSchema,
  UpdateCustomerRequestSchema,
  DepositDestinationTypeSchema,
  DepositDestinationStatusSchema,
  DepositDestinationIdSchema,
  BlockchainAddressSchema,
  CreateDepositDestinationRequestSchema,
  TransferStatusSchema,
  PaymentMethodIdSchema,
  TransferRequestSchema,
  DepositTravelRuleRequestSchema,
  PaymentSessionIdSchema,
  PaymentSourceNetworkSchema,
  AuthorizationIdSchema,
  PaymentActionStatusSchema,
  ExternalReferenceIdSchema,
  CustomerReferenceCodeSchema,
  CaptureIdSchema,
  VoidIdSchema,
  RefundIdSchema,
  CreatePaymentSessionRequestSchema,
  CancelPaymentSessionRequestSchema,
  EIP712MessageSchema,
  WalletAuthorizationRequestSchema,
  CoinbaseAuthorizationRequestSchema,
  MandateIdSchema,
  MandateAuthorizationRequestSchema,
  CreateCaptureRequestSchema,
  CreateVoidRequestSchema,
  CreateRefundRequestSchema,
  MandateStatusSchema,
  CreateMandateRequestSchema,
  CancelMandateRequestSchema,
  RevocationIdSchema,
  WalletRevocationRequestSchema,
  ApprovalIdSchema,
  WalletApprovalRequestSchema,
  CreateTopUpLinkRequestSchema,
  DisbursementIdSchema,
  CreateDisbursementRequestSchema,
  OAuth2ProviderTypeSchema,
  AuthenticationMethodsSchema,
  BorrowProductNetworkSchema,
  BorrowProductProtocolSchema,
  BorrowProductIdSchema,
  PaymasterContextSchema,
  VaultIdSchema,
  EoaVaultDepositRequestSchema,
  EoaVaultWithdrawRequestSchema,
  RevokeDelegationRequestSchema,
  EvmEip7702DelegationNetworkSchema,
  EvmUserOperationNetworkSchema,
  EvmCallSchema,
  CreateBorrowPositionRequestSchema,
  AdjustBorrowPositionRequestSchema,
  CloseBorrowPositionRequestSchema,
  SmartAccountVaultDepositRequestSchema,
  SmartAccountVaultWithdrawRequestSchema,
  X402VersionSchema,
  X402PaymentRequirementsSchema,
  X402PaymentRequiredSchema,
  X402PaymentPayloadSchema,
  CreateSpendPermissionRequestSchema,
  RevokeSpendPermissionRequestSchema,
  EoaVaultRedeemFeesRequestSchema,
  SmartAccountVaultRedeemFeesRequestSchema,
  DepositToVaultWithEvmAccountRequestSchema,
  DepositToVaultWithEvmSmartAccountRequestSchema,
  WithdrawFromVaultWithEvmAccountRequestSchema,
  WithdrawFromVaultWithEvmSmartAccountRequestSchema,
  EvmSwapsNetworkSchema,
  ToTokenSchema,
  FromTokenSchema,
  FromAmountSchema,
  TakerSchema,
  SignerAddressSchema,
  GasPriceSchema,
  ListEvmTokenBalancesNetworkSchema,
  PolicyGroupTypeSchema,
  PolicyRulesSchema,
  SimulatePoliciesRequestSchema,
  PausePolicyRequestSchema,
  ListSolanaTokenBalancesNetworkSchema,
  OnchainDataQuerySchema,
  WebhookSubscriptionRequestSchema,
  WebhookSubscriptionUpdateRequestSchema,
  WebhookMatchStatusSchema,
  X402McpRequestSchema,
  X402ValidateRequestSchema,
  InitiateOnrampVerificationRequestSchema,
  OnrampVerificationIdSchema,
  SubmitOnrampVerificationRequestSchema,
  OnrampOrderPaymentMethodTypeIdSchema,
  OnrampUserAuthTokenSchema,
  OnrampSessionRequestSchema,
  CreateOnrampMobileSessionRequestSchema,
  IosAttestationRegistrationRequestSchema,
  OnrampUserIdTypeSchema,
  OnrampLimitUpgradeRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/accounts',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
        owner: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
                  ),
                ),
                v.description(
                  'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
                ),
              ),
            ),
          ),
        ),
        type: v.optional(AccountTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/accounts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId',
    sValidator('param', v.object({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/policy',
    sValidator('param', v.object({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:accountId/policy',
    sValidator('param', v.object({ accountId: AccountIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', UpdateAccountPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    sValidator('param', v.object({ accountId: AccountIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances',
    sValidator('param', v.object({ accountId: AccountIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances/:asset',
    sValidator('param', v.object({ accountId: AccountIdSchema, asset: AssetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/requirements',
    sValidator(
      'query',
      v.object({
        customerType: CustomerTypeSchema,
        capabilities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CapabilityNameSchema),
          v.minLength(1),
        ),
        countryCode: v.optional(CountryCodeSchema),
        citizenship: v.optional(CountryCodeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', v.object({ customerId: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId',
    sValidator('param', v.object({ customerId: CustomerIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', v.object({ customerId: CustomerIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations',
    sValidator(
      'query',
      v.object({
        accountId: v.optional(AccountIdSchema),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
            ),
          ),
        ),
        type: v.optional(DepositDestinationTypeSchema),
        network: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
            ),
          ),
        ),
        status: v.optional(DepositDestinationStatusSchema),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deposit-destinations',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateDepositDestinationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    sValidator('param', v.object({ depositDestinationId: DepositDestinationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers',
    sValidator(
      'query',
      v.object({
        status: v.optional(TransferStatusSchema),
        accountId: v.optional(AccountIdSchema),
        sourceAccountId: v.optional(AccountIdSchema),
        targetAccountId: v.optional(AccountIdSchema),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sourceAsset: v.optional(v.string()),
        targetAsset: v.optional(v.string()),
        sourceAddress: v.optional(BlockchainAddressSchema),
        targetAddress: v.optional(BlockchainAddressSchema),
        targetEmail: v.optional(EmailSchema),
        transferId: v.optional(v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/))),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers/:transferId',
    sValidator(
      'param',
      v.object({
        transferId: v.pipe(
          v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/)),
          v.metadata({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/execute',
    sValidator(
      'param',
      v.object({ transferId: v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/travel-rule',
    sValidator(
      'param',
      v.object({
        transferId: v.pipe(
          v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/)),
          v.metadata({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', DepositTravelRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreatePaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CancelPaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      v.object({
        addresses: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BlockchainAddressSchema),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
        network: v.optional(PaymentSourceNetworkSchema),
        asset: v.optional(AssetSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', WalletAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'payment-signature': v.string(),
          'x-external-reference-id': ExternalReferenceIdSchema,
          'x-customer-display-reference-code': CustomerReferenceCodeSchema,
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.object({
        'cb-authz-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', CoinbaseAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', MandateAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId',
    sValidator(
      'param',
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        authorizationId: AuthorizationIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    sValidator(
      'param',
      v.object({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateVoidRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    sValidator(
      'param',
      v.object({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator('param', v.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    sValidator(
      'param',
      v.object({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates',
    sValidator(
      'query',
      v.object({
        address: v.optional(BlockchainAddressSchema),
        network: v.optional(PaymentSourceNetworkSchema),
        status: v.optional(MandateStatusSchema),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CancelMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/:revocationId',
    sValidator('param', v.object({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', WalletRevocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/:approvalId',
    sValidator('param', v.object({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', WalletApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    sValidator('param', v.object({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      v.object({
        addresses: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BlockchainAddressSchema),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
        network: v.optional(PaymentSourceNetworkSchema),
        asset: v.optional(AssetSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/acceptance/top-up-links',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateTopUpLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
        status: v.optional(PaymentActionStatusSchema),
        sourceAccountId: v.optional(v.string()),
        externalReferenceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disbursements',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', CreateDisbursementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements/:disbursementId',
    sValidator('param', v.object({ disbursementId: DisbursementIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['createdAt=asc', 'createdAt=desc'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        userId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        authenticationMethods: AuthenticationMethodsSchema,
        evmAccount: v.optional(
          v.pipe(
            v.object({
              createSmartAccount: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
                ),
                v.metadata({ examples: [true] }),
              ),
              enableSpendPermissions: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('If true, enables spend permissions for the EVM smart account.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            }),
            v.description('Configuration for creating an EVM account for the end user.'),
          ),
        ),
        solanaAccount: v.optional(
          v.pipe(
            v.object({
              createSmartAccount: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Only false is a valid option since currently smart accounts on Solana are not supported.',
                ),
                v.metadata({ examples: [false] }),
              ),
            }),
            v.description('Configuration for creating a Solana account for the end user.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/auth/validate-token',
    sValidator(
      'json',
      v.pipe(
        v.object({
          accessToken: v.pipe(
            v.string(),
            v.description('The access token in JWT format to verify.'),
            v.metadata({
              examples: [
                'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
              ],
            }),
          ),
        }),
        v.description("The request body for a developer to verify an end user's access token."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/:userId',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/lookup',
    sValidator(
      'query',
      v.partial(
        v.object({
          email: EmailSchema,
          oauthProvider: OAuth2ProviderTypeSchema,
          oauthSubject: v.string(),
          phoneNumber: PhoneNumberSchema,
          siweAddress: BlockchainAddressSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        enableSpendPermissions: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, enables spend permissions for the EVM smart account.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/solana',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/import',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        authenticationMethods: AuthenticationMethodsSchema,
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
        keyType: v.pipe(
          v.picklist(['evm', 'solana']),
          v.description(
            'The type of key being imported. Determines what type of account will be associated for the end user.',
          ),
          v.metadata({ examples: ['evm'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products',
    sValidator(
      'query',
      v.object({
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        network: v.optional(BorrowProductNetworkSchema),
        protocol: v.optional(BorrowProductProtocolSchema),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId',
    sValidator('param', v.object({ borrowProductId: BorrowProductIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        transaction: v.pipe(
          v.string(),
          v.description('The RLP-encoded transaction to sign, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        network: v.pipe(
          v.picklist([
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
          ]),
          v.description('The network to send the transaction to.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
          ),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/send/:asset',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        to: v.pipe(
          BlockchainAddressSchema,
          v.description('The 0x-prefixed address of the recipient.'),
          v.metadata({ examples: ['0x1234567890123456789012345678901234567890'] }),
        ),
        amount: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
          v.metadata({ examples: ['1.50'] }),
        ),
        network: v.pipe(
          v.picklist([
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
          ]),
          v.description('The EVM network to send USDC on.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        useCdpPaymaster: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
            ),
            v.metadata({
              examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        vaultIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VaultIdSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', EoaVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', EoaVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The message to sign.'),
          v.metadata({ examples: ['Hello, world!'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        typedData: EIP712MessageSchema,
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-developer-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-developer-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date until which the delegation is valid.'),
          v.metadata({ examples: ['2026-02-03T10:35:00Z'] }),
        ),
        walletSecretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-developer-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-developer-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account to delegate.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        userOpHash: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{64}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-wallet-auth': v.string(),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        network: EvmUserOperationNetworkSchema,
        calls: v.pipe(
          v.array(EvmCallSchema),
          v.description('The list of calls to make from the Smart Account.'),
        ),
        useCdpPaymaster: v.pipe(
          v.boolean(),
          v.description('Whether to use the CDP Paymaster for the user operation.'),
          v.metadata({ examples: [true] }),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
            ),
            v.metadata({ examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'] }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        dataSuffix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]+$/)),
            v.description(
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            ),
            v.metadata({
              examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', CreateBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', AdjustBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', CloseBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', SmartAccountVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-wallet-auth': v.string() })),
    sValidator('json', SmartAccountVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            'The base58 encoded address of the Solana account belonging to the end user.',
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The base64 encoded arbitrary message to sign.'),
          v.metadata({ examples: ['SGVsbG8sIHdvcmxk'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            'The base58 encoded address of the Solana account belonging to the end user.',
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        network: v.optional(
          v.pipe(
            v.picklist(['solana', 'solana-devnet']),
            v.description(
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            ),
            v.metadata({ examples: ['solana-devnet'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description('The base64 encoded transaction to sign.'),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        paymentRequired: v.pipe(
          X402PaymentRequiredSchema,
          v.description(
            'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
          ),
        ),
        acceptsIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
          ),
          v.metadata({ examples: [0] }),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            "The base58 encoded address of the end user's Solana account to sign with.",
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            'The base58 encoded address of the Solana account belonging to the end user.',
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        network: v.pipe(
          v.picklist(['solana', 'solana-devnet']),
          v.description('The Solana network to send the transaction to.'),
          v.metadata({ examples: ['solana-devnet'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
          ),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
        useCdpSponsor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projectID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-wallet-auth': v.string(),
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          'x-developer-auth': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        to: v.pipe(
          BlockchainAddressSchema,
          v.description('The base58 encoded address of the recipient.'),
          v.metadata({ examples: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'] }),
        ),
        amount: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
          v.metadata({ examples: ['1.50'] }),
        ),
        network: v.pipe(
          v.picklist(['solana', 'solana-devnet']),
          v.description('The Solana network to send USDC on.'),
          v.metadata({ examples: ['solana-devnet'] }),
        ),
        createRecipientAta: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        useCdpSponsor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
          accountPolicy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description('The ID of the account-level policy to apply to the account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/:address',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/accounts/:address',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
          accountPolicy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ),
            v.description(
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/by-name/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        network: v.pipe(
          v.picklist([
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
          ]),
          v.description('The network to send the transaction to.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
          ),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/transaction',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        transaction: v.pipe(
          v.string(),
          v.description('The RLP-encoded transaction to sign, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The arbitrary 32 byte hash to sign.'),
          v.metadata({
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/message',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        message: v.pipe(
          v.string(),
          v.description('The message to sign.'),
          v.metadata({ examples: ['Hello, world!'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/typed-data',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', EIP712MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    sValidator(
      'param',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId',
    sValidator(
      'param',
      v.object({
        delegationOperationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        owners: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/))),
          v.description(
            'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
          ),
          v.metadata({ examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-smart-wallet'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/by-name/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/import',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
        ),
        accountPolicy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description('The ID of the account-level policy to apply to the account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/export',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/export/by-name/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-smart-account'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'json',
      v.object({
        network: EvmUserOperationNetworkSchema,
        calls: v.pipe(
          v.array(EvmCallSchema),
          v.description('The list of calls to make from the Smart Account.'),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The URL of the paymaster to use for the user operation.'),
            v.metadata({ examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'] }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
        dataSuffix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]+$/)),
            v.description(
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            ),
            v.metadata({
              examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        'x-wallet-auth': v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        network: EvmUserOperationNetworkSchema,
        calls: v.pipe(
          v.array(EvmCallSchema),
          v.description('The list of calls to make from the Smart Account.'),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The URL of the paymaster to use for the user operation.'),
            v.metadata({ examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'] }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        userOpHash: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{64}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send',
    sValidator(
      'param',
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        userOpHash: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{64}$/)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        signature: v.pipe(
          v.string(),
          v.description(
            'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
          ),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', CreateSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', RevokeSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults/:vaultId',
    sValidator('param', v.object({ vaultId: VaultIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/positions',
    sValidator(
      'query',
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        vaultIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VaultIdSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/redeem-fees',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', EoaVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', SmartAccountVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', DepositToVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', DepositToVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', WithdrawFromVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    sValidator('param', v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator('json', WithdrawFromVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/swaps/quote',
    sValidator(
      'query',
      v.object({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        signerAddress: v.optional(SignerAddressSchema),
        gasPrice: v.optional(GasPriceSchema),
        slippageBps: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.description(
            'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
          ),
          v.metadata({ examples: [100], default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/swaps',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        network: EvmSwapsNetworkSchema,
        toToken: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description('The 0x-prefixed contract address of the token to receive.'),
          v.metadata({ examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'] }),
        ),
        fromToken: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description('The 0x-prefixed contract address of the token to send.'),
          v.metadata({ examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'] }),
        ),
        fromAmount: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description(
            'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
          ),
          v.metadata({ examples: ['1000000000000000000'] }),
        ),
        taker: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description(
            'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
          ),
          v.metadata({ examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'] }),
        ),
        signerAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
            v.description(
              'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
            ),
            v.metadata({ examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'] }),
          ),
        ),
        gasPrice: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description(
              'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
            ),
            v.metadata({ examples: ['1000000000'] }),
          ),
        ),
        slippageBps: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 100),
          v.description(
            'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/token-balances/:network/:address',
    sValidator(
      'param',
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/faucet',
    sValidator(
      'json',
      v.object({
        network: v.pipe(
          v.picklist(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi']),
          v.description('The network to request funds from.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description(
            'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
          ),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        token: v.pipe(
          v.picklist(['eth', 'usdc', 'eurc', 'cbbtc']),
          v.description('The token to request funds for.'),
          v.metadata({ examples: ['eth'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies',
    sValidator(
      'query',
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
        scope: v.optional(v.picklist(['project', 'account'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies',
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        scope: v.pipe(
          v.picklist(['project', 'account']),
          v.description('The scope of the policy.'),
          v.metadata({ examples: ['project'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ,.]{1,50}$/)),
            v.description(
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            ),
            v.metadata({ examples: ['Default policy'] }),
          ),
        ),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/simulate',
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    sValidator('json', SimulatePoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ,.]{1,50}$/)),
            v.description(
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            ),
            v.metadata({ examples: ['Default policy'] }),
          ),
        ),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/pause',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', PausePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ groupType: PolicyGroupTypeSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
          accountPolicy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description('The ID of the account-level policy to apply to the account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/:address',
    sValidator(
      'param',
      v.object({ address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/solana/accounts/:address',
    sValidator(
      'param',
      v.object({ address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
          accountPolicy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ),
            v.description(
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/by-name/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/import',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-solana-wallet'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/export',
    sValidator(
      'param',
      v.object({ address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/export/by-name/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/transaction',
    sValidator(
      'param',
      v.object({ address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        network: v.optional(
          v.pipe(
            v.picklist(['solana', 'solana-devnet']),
            v.description(
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            ),
            v.metadata({ examples: ['solana-devnet'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description('The base64 encoded transaction to sign.'),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/message',
    sValidator(
      'param',
      v.object({ address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        message: v.pipe(
          v.string(),
          v.description('The arbitrary message to sign.'),
          v.metadata({ examples: ['Hello, world!'] }),
        ),
        encoding: v.optional(
          v.pipe(
            v.picklist(['utf8', 'base64']),
            v.description(
              'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
            ),
            v.metadata({ examples: ['utf8'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/send/transaction',
    sValidator(
      'header',
      v.object({
        'x-wallet-auth': v.string(),
        'x-idempotency-key': v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        network: v.pipe(
          v.picklist(['solana', 'solana-devnet']),
          v.description('The Solana network to send the transaction to.'),
          v.metadata({ examples: ['solana-devnet'] }),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
          ),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
        useCdpSponsor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/faucet',
    sValidator(
      'json',
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description('The address to request funds to, which is a base58-encoded string.'),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        token: v.pipe(
          v.picklist(['sol', 'usdc', 'cbtusd']),
          v.description('The token to request funds for.'),
          v.metadata({ examples: ['sol'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/token-balances/:network/:address',
    sValidator(
      'param',
      v.object({
        address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        network: ListSolanaTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/data/query/run', sValidator('json', OnchainDataQuerySchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/data/query/grammar', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/data/query/schema',
    sValidator(
      'query',
      v.object({
        database: v.optional(v.picklist(['base', 'base_sepolia', 'solana', 'hyperevm']), 'base'),
        table: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-ownership/:network/:address',
    sValidator(
      'param',
      v.object({
        network: v.picklist(['base', 'base-sepolia']),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-balances/:network/:address',
    sValidator(
      'param',
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/data/webhooks/subscriptions',
    sValidator('json', WebhookSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    sValidator('json', WebhookSubscriptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/events',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          eventId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          minCreatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          maxCreatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          eventTypeNames: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        pageToken: v.optional(v.string()),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(/^[a-f0-9\-]{36}$/),
          ),
        ),
        minCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        maxCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        eventTypes: v.optional(v.string()),
        status: v.optional(WebhookMatchStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        matchId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        pageToken: v.optional(v.string()),
        matchId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(/^[a-f0-9\-]{36}$/),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        deliveryId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/verify',
    sValidator(
      'json',
      v.object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/settle',
    sValidator(
      'json',
      v.object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/x402/supported', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/x402/discovery/resources',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['http'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/merchant',
    sValidator(
      'query',
      v.object({
        payTo: BlockchainAddressSchema,
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(400)),
            v.metadata({ examples: ['weather forecast'] }),
          ),
        ),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eip155:8453'] }))),
        asset: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'] }),
          ),
        ),
        scheme: v.optional(v.pipe(v.string(), v.metadata({ examples: ['exact'] }))),
        payTo: v.optional(
          v.pipe(
            BlockchainAddressSchema,
            v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
          ),
        ),
        urlSubstring: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
            v.metadata({ examples: ['api.example.com'] }),
          ),
        ),
        maxUsdPrice: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1.00'] }))),
        extensions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['bazaar']] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.maxLength(5),
            ),
            v.metadata({ examples: [['weather', 'data']] }),
          ),
        ),
        bundleSlugs: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.string(), v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), v.maxCodePoints(64)),
              ),
              v.maxLength(5),
            ),
            v.metadata({ examples: [['defi-trading', 'onchain-data']] }),
          ),
        ),
        curatedOnly: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/x402/discovery/mcp', sValidator('json', X402McpRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/x402/discovery/bundles', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/x402/discovery/bundles/:bundleSlug',
    sValidator(
      'param',
      v.object({
        bundleSlug: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), v.maxCodePoints(64)),
          v.metadata({ examples: ['defi-trading'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/x402/validate', sValidator('json', X402ValidateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/verifications',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', InitiateOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    sValidator('param', v.object({ verificationId: OnrampVerificationIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-idempotency-key': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        }),
      ),
    ),
    sValidator('json', SubmitOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/orders',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-onramp-partner-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        agreementAcceptedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
            ),
            v.metadata({ examples: ['2025-04-24T00:00:00Z'] }),
          ),
        ),
        destinationAddress: v.pipe(
          BlockchainAddressSchema,
          v.description('The address the purchased crypto will be sent to.'),
        ),
        destinationNetwork: v.pipe(
          v.string(),
          v.description(
            "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
          ),
          v.metadata({ examples: ['base'] }),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
            ),
            v.metadata({ examples: ['test@example.com'] }),
          ),
        ),
        isQuote: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, this API will return a quote without creating any transaction.'),
        ),
        partnerOrderRef: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional partner order reference ID.'),
            v.metadata({ examples: ['order-1234'] }),
          ),
        ),
        partnerUserRef: v.pipe(
          v.string(),
          v.description(
            'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
          ),
          v.metadata({ examples: ['user-1234'] }),
        ),
        paymentAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
            ),
            v.metadata({ examples: ['100.00'] }),
          ),
        ),
        paymentCurrency: v.pipe(
          v.string(),
          v.description('The fiat currency to be converted to crypto.'),
          v.metadata({ examples: ['USD'] }),
        ),
        paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
            ),
            v.metadata({ examples: ['+12055555555'] }),
          ),
        ),
        phoneNumberVerifiedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
            ),
            v.metadata({ examples: ['2025-04-24T00:00:00Z'] }),
          ),
        ),
        smsVerificationId: v.optional(
          v.pipe(
            OnrampVerificationIdSchema,
            v.description(
              "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
            ),
          ),
        ),
        emailVerificationId: v.optional(
          v.pipe(
            OnrampVerificationIdSchema,
            v.description(
              "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
            ),
          ),
        ),
        purchaseAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
            ),
            v.metadata({ examples: ['10.000000'] }),
          ),
        ),
        purchaseCurrency: v.pipe(
          v.string(),
          v.description(
            "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
          ),
          v.metadata({ examples: ['USDC'] }),
        ),
        clientIp: v.optional(
          v.pipe(
            v.string(),
            v.description('The IP address of the end user requesting the onramp transaction.'),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
            ),
            v.metadata({ examples: ['pay.coinbase.com'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)),
            v.description(
              "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
            ),
            v.metadata({ examples: ['es-ES'] }),
          ),
        ),
        userAuthToken: v.optional(
          v.pipe(
            OnrampUserAuthTokenSchema,
            v.description(
              'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onramp/orders/:orderId',
    sValidator('param', v.object({ orderId: v.pipe(v.string(), v.regex(/^[a-f0-9\-]{36}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/sessions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-onramp-partner-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
        }),
      ),
    ),
    sValidator('json', OnrampSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    sValidator(
      'json',
      v.intersect([
        OnrampSessionRequestSchema,
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['redirectUrl'].every((key) => key in input)),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions',
    sValidator('json', CreateOnrampMobileSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/onramp/mobile/attestation/challenges', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/mobile/attestation/registrations',
    sValidator('json', IosAttestationRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/limits',
    sValidator(
      'json',
      v.object({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: v.pipe(
          v.string(),
          v.description(
            'The user identifier value. For `phone_number` type, this must be in E.164 format.',
          ),
          v.metadata({ examples: ['+12055555555'] }),
        ),
        userIdType: OnrampUserIdTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/onramp/limits/upgrade', sValidator('json', OnrampLimitUpgradeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/payment-methods',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods/:paymentMethodId',
    sValidator('param', v.object({ paymentMethodId: PaymentMethodIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
