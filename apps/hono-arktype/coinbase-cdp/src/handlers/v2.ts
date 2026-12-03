import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/accounts',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId',
    sValidator('param', type({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/policy',
    sValidator('param', type({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:accountId/policy',
    sValidator('param', type({ accountId: AccountIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', UpdateAccountPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    sValidator('param', type({ accountId: AccountIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances',
    sValidator('param', type({ accountId: AccountIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances/:asset',
    sValidator('param', type({ accountId: AccountIdSchema, asset: AssetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/requirements',
    sValidator(
      'query',
      type({
        customerType: CustomerTypeSchema,
        capabilities: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CapabilityNameSchema).array()).and(type('unknown[] >= 1')),
        ),
        'countryCode?': CountryCodeSchema,
        'citizenship?': CountryCodeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', type({ customerId: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId',
    sValidator('param', type({ customerId: CustomerIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', type({ customerId: CustomerIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deposit-destinations',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateDepositDestinationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    sValidator('param', type({ depositDestinationId: DepositDestinationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers/:transferId',
    sValidator('param', type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/execute',
    sValidator('param', type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/travel-rule',
    sValidator('param', type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', DepositTravelRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreatePaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CancelPaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      type({
        addresses: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(BlockchainAddressSchema).array())
            .and(type('1 <= unknown[] <= 5'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', WalletAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'payment-signature?': 'string',
        'x-external-reference-id?': ExternalReferenceIdSchema,
        'x-customer-display-reference-code?': CustomerReferenceCodeSchema,
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'cb-authz-id': type('string.uuid')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CoinbaseAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', MandateAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId',
    sValidator(
      'param',
      type({ paymentSessionId: PaymentSessionIdSchema, authorizationId: AuthorizationIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    sValidator(
      'param',
      type({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateVoidRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator('param', type({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    sValidator(
      'param',
      type({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates',
    sValidator(
      'query',
      type({
        'address?': BlockchainAddressSchema,
        'network?': PaymentSourceNetworkSchema,
        'status?': MandateStatusSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CancelMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/:revocationId',
    sValidator('param', type({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', WalletRevocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/:approvalId',
    sValidator('param', type({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', WalletApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    sValidator('param', type({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      type({
        addresses: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(BlockchainAddressSchema).array())
            .and(type('1 <= unknown[] <= 5'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/acceptance/top-up-links',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateTopUpLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'status?': PaymentActionStatusSchema,
        'sourceAccountId?': 'string',
        'externalReferenceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disbursements',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateDisbursementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements/:disbursementId',
    sValidator('param', type({ disbursementId: DisbursementIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/auth/validate-token',
    sValidator(
      'json',
      type({
        accessToken: type('string').describe('The access token in JWT format to verify.'),
      }).describe("The request body for a developer to verify an end user's access token."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/:userId',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/lookup',
    sValidator(
      'query',
      type({
        'email?': EmailSchema,
        'oauthProvider?': OAuth2ProviderTypeSchema,
        'oauthSubject?': 'string',
        'phoneNumber?': PhoneNumberSchema,
        'siweAddress?': BlockchainAddressSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'enableSpendPermissions?': type('boolean').describe(
          'If true, enables spend permissions for the EVM smart account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/solana',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/import',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId',
    sValidator('param', type({ borrowProductId: BorrowProductIdSchema })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/send/:asset',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', EoaVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', EoaVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
        message: type('string').describe('The message to sign.'),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
        typedData: EIP712MessageSchema,
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
        walletSecretId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-wallet-auth?': 'string',
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', CreateBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', AdjustBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', CloseBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', SmartAccountVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-wallet-auth': 'string' })),
    sValidator('json', SmartAccountVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The base58 encoded address of the Solana account belonging to the end user.'),
        message: type('string').describe('The base64 encoded arbitrary message to sign.'),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction',
    sValidator('param', type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset',
    sValidator(
      'param',
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-wallet-auth?': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-developer-auth?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .describe('The ID of the account-level policy to apply to the account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/:address',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/accounts/:address',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .describe(
            'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/evm/accounts/by-name/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        network: type(
          "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
        ).describe('The network to send the transaction to.'),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/transaction',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({ hash: type('string').describe('The arbitrary 32 byte hash to sign.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/message',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', type({ message: type('string').describe('The message to sign.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/typed-data',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', EIP712MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        network: EvmEip7702DelegationNetworkSchema,
        'enableSpendPermissions?': type('boolean').describe(
          'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId',
    sValidator(
      'param',
      type({ delegationOperationId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/by-name/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/import',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/export',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/export/by-name/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-wallet-auth': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        network: EvmUserOperationNetworkSchema,
        calls: type(EvmCallSchema)
          .array()
          .describe('The list of calls to make from the Smart Account.'),
        'paymasterUrl?': UrlSchema.describe(
          'The URL of the paymaster to use for the user operation.',
        ),
        'paymasterContext?': PaymasterContextSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send',
    sValidator(
      'param',
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
      }),
    ),
    sValidator(
      'json',
      type({
        signature: type('string').describe(
          'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', CreateSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', RevokeSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/lend/vaults/:vaultId', sValidator('param', type({ vaultId: VaultIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/lend/positions',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/redeem-fees',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', EoaVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', SmartAccountVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', DepositToVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', DepositToVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', WithdrawFromVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    sValidator('param', type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', WithdrawFromVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/swaps/quote',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/swaps',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/token-balances/:network/:address',
    sValidator(
      'param',
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/faucet',
    sValidator(
      'json',
      type({
        network: type("'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'").describe(
          'The network to request funds from.',
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The address to request funds to, which is a 0x-prefixed hexadecimal string.'),
        token: type("'eth' | 'usdc' | 'eurc' | 'cbbtc'").describe(
          'The token to request funds for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies',
    sValidator(
      'query',
      type({
        'groupType?': PolicyGroupTypeSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'scope?': "'project' | 'account'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies',
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        scope: type("'project' | 'account'").describe('The scope of the policy.'),
        'description?': type('string')
          .and(/^[A-Za-z0-9 ,.]{1,50}$/)
          .describe(
            'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
          ),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/simulate',
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    sValidator('json', SimulatePoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    ),
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    ),
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .and(/^[A-Za-z0-9 ,.]{1,50}$/)
          .describe(
            'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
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
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    ),
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/pause',
    sValidator(
      'param',
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    ),
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', PausePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    sValidator(
      'param',
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    ),
    sValidator('query', type({ 'groupType?': PolicyGroupTypeSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .describe('The ID of the account-level policy to apply to the account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/:address',
    sValidator('param', type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/solana/accounts/:address',
    sValidator('param', type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .describe(
            'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/by-name/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/import',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        encryptedPrivateKey: type('string').describe(
          "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
        ),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/export',
    sValidator('param', type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/export/by-name/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/transaction',
    sValidator('param', type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'network?': type("'solana' | 'solana-devnet'").describe(
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        ),
        transaction: type('string').describe('The base64 encoded transaction to sign.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/message',
    sValidator('param', type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        message: type('string').describe('The arbitrary message to sign.'),
        'encoding?': type("'utf8' | 'base64'").describe(
          'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/send/transaction',
    sValidator(
      'header',
      type({
        'x-wallet-auth': 'string',
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        network: type("'solana' | 'solana-devnet'").describe(
          'The Solana network to send the transaction to.',
        ),
        transaction: type('string').describe(
          'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
        ),
        'useCdpSponsor?': type('boolean').describe(
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/faucet',
    sValidator(
      'json',
      type({
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The address to request funds to, which is a base58-encoded string.'),
        token: type("'sol' | 'usdc' | 'cbtusd'").describe('The token to request funds for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/token-balances/:network/:address',
    sValidator(
      'param',
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        network: ListSolanaTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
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
      type({ 'database?': "'base' | 'base_sepolia' | 'solana' | 'hyperevm'", 'table?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-ownership/:network/:address',
    sValidator(
      'param',
      type({
        network: "'base' | 'base-sepolia'",
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-balances/:network/:address',
    sValidator(
      'param',
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'pageToken?': 'string',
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
    sValidator('param', type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
    sValidator('json', WebhookSubscriptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/events',
    sValidator('param', type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
    sValidator(
      'query',
      type({
        'eventId?': 'string.uuid',
        'minCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTypeNames?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches',
    sValidator('param', type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId',
    sValidator(
      'param',
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        matchId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries',
    sValidator('param', type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': 'string',
        'matchId?': type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId',
    sValidator(
      'param',
      type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/), deliveryId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/verify',
    sValidator(
      'json',
      type({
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
      type({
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
      type({
        'type?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/merchant',
    sValidator(
      'query',
      type({
        payTo: BlockchainAddressSchema,
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/search',
    sValidator(
      'query',
      type({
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
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                ),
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
      type({
        bundleSlug: type('string')
          .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/x402/validate', sValidator('json', X402ValidateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/verifications',
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', InitiateOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    sValidator('param', type({ verificationId: OnrampVerificationIdSchema })),
    sValidator(
      'header',
      type({
        'x-idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator('json', SubmitOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/orders',
    sValidator(
      'header',
      type({
        'x-onramp-partner-id?': type('string.uuid').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onramp/orders/:orderId',
    sValidator('param', type({ orderId: type('string').and(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/sessions',
    sValidator(
      'header',
      type({
        'x-onramp-partner-id?': type('string.uuid').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator('json', OnrampSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    sValidator('json', type(OnrampSessionRequestSchema).and(type({ redirectUrl: 'unknown' }))),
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
      type({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: type('string').describe(
          'The user identifier value. For `phone_number` type, this must be in E.164 format.',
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
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods/:paymentMethodId',
    sValidator('param', type({ paymentMethodId: PaymentMethodIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
