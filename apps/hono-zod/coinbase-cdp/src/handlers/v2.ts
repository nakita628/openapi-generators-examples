import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        owner: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(
                  /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
                )
                .meta({
                  description:
                    'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
                }),
            ),
          )
          .exactOptional(),
        type: AccountTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/accounts',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId',
    sValidator('param', z.object({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/policy',
    sValidator('param', z.object({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:accountId/policy',
    sValidator('param', z.object({ accountId: AccountIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', UpdateAccountPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    sValidator('param', z.object({ accountId: AccountIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances',
    sValidator('param', z.object({ accountId: AccountIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances/:asset',
    sValidator('param', z.object({ accountId: AccountIdSchema, asset: AssetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/requirements',
    sValidator(
      'query',
      z.object({
        customerType: CustomerTypeSchema,
        capabilities: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CapabilityNameSchema).min(1),
        ),
        countryCode: CountryCodeSchema.exactOptional(),
        citizenship: CountryCodeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', z.object({ customerId: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId',
    sValidator('param', z.object({ customerId: CustomerIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', z.object({ customerId: CustomerIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations',
    sValidator(
      'query',
      z.object({
        accountId: AccountIdSchema.exactOptional(),
        address: z
          .string()
          .meta({
            description:
              'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
          })
          .exactOptional(),
        type: z
          .union([z.literal('crypto'), z.literal('fiat')])
          .meta({ description: 'The type of deposit destination.', examples: ['crypto'] })
          .exactOptional(),
        network: z
          .string()
          .meta({
            description:
              'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
          })
          .exactOptional(),
        status: DepositDestinationStatusSchema.exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deposit-destinations',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateDepositDestinationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    sValidator('param', z.object({ depositDestinationId: DepositDestinationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers',
    sValidator(
      'query',
      z.object({
        status: TransferStatusSchema.exactOptional(),
        accountId: AccountIdSchema.exactOptional(),
        sourceAccountId: AccountIdSchema.exactOptional(),
        targetAccountId: AccountIdSchema.exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        sourceAsset: z.string().exactOptional(),
        targetAsset: z.string().exactOptional(),
        sourceAddress: BlockchainAddressSchema.exactOptional(),
        targetAddress: BlockchainAddressSchema.exactOptional(),
        targetEmail: EmailSchema.exactOptional(),
        transferId: z
          .string()
          .regex(/^transfer_[a-f0-9\-]{36}$/)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers/:transferId',
    sValidator(
      'param',
      z.object({
        transferId: z
          .string()
          .regex(/^transfer_[a-f0-9\-]{36}$/)
          .meta({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/execute',
    sValidator('param', z.object({ transferId: z.string().regex(/^transfer_[a-f0-9\-]{36}$/) })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/travel-rule',
    sValidator(
      'param',
      z.object({
        transferId: z
          .string()
          .regex(/^transfer_[a-f0-9\-]{36}$/)
          .meta({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', DepositTravelRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreatePaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CancelPaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      z.object({
        addresses: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(BlockchainAddressSchema)
            .min(1)
            .max(5)
            .refine((val) => new Set(val).size === val.length),
        ),
        network: PaymentSourceNetworkSchema.exactOptional(),
        asset: AssetSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', WalletAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({
        'payment-signature': z.string().exactOptional(),
        'x-external-reference-id': ExternalReferenceIdSchema.exactOptional(),
        'x-customer-display-reference-code': CustomerReferenceCodeSchema.exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({
        'cb-authz-id': z
          .uuid()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/)
          .length(36),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', CoinbaseAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', MandateAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId',
    sValidator(
      'param',
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        authorizationId: AuthorizationIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    sValidator(
      'param',
      z.object({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateVoidRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    sValidator(
      'param',
      z.object({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator('param', z.object({ paymentSessionId: PaymentSessionIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    sValidator(
      'param',
      z.object({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates',
    sValidator(
      'query',
      z.object({
        address: BlockchainAddressSchema.exactOptional(),
        network: PaymentSourceNetworkSchema.exactOptional(),
        status: MandateStatusSchema.exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CancelMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/:revocationId',
    sValidator('param', z.object({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', WalletRevocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/:approvalId',
    sValidator('param', z.object({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', WalletApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    sValidator('param', z.object({ mandateId: MandateIdSchema })),
    sValidator(
      'query',
      z.object({
        addresses: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(BlockchainAddressSchema)
            .min(1)
            .max(5)
            .refine((val) => new Set(val).size === val.length),
        ),
        network: PaymentSourceNetworkSchema.exactOptional(),
        asset: AssetSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/acceptance/top-up-links',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateTopUpLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        status: PaymentActionStatusSchema.exactOptional(),
        sourceAccountId: z.string().exactOptional(),
        externalReferenceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disbursements',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', CreateDisbursementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements/:disbursementId',
    sValidator('param', z.object({ disbursementId: DisbursementIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['createdAt=asc', 'createdAt=desc'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        authenticationMethods: AuthenticationMethodsSchema,
        evmAccount: z
          .object({
            createSmartAccount: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
                examples: [true],
              })
              .exactOptional(),
            enableSpendPermissions: z
              .boolean()
              .meta({
                description: 'If true, enables spend permissions for the EVM smart account.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Configuration for creating an EVM account for the end user.' })
          .exactOptional(),
        solanaAccount: z
          .object({
            createSmartAccount: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Only false is a valid option since currently smart accounts on Solana are not supported.',
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({ description: 'Configuration for creating a Solana account for the end user.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/auth/validate-token',
    sValidator(
      'json',
      z
        .object({
          accessToken: z
            .string()
            .meta({
              description: 'The access token in JWT format to verify.',
              examples: [
                'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
              ],
            }),
        })
        .meta({
          description: "The request body for a developer to verify an end user's access token.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/:userId',
    sValidator('param', z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/lookup',
    sValidator(
      'query',
      z.object({
        email: EmailSchema.exactOptional(),
        oauthProvider: OAuth2ProviderTypeSchema.exactOptional(),
        oauthSubject: z.string().exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
        siweAddress: BlockchainAddressSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm',
    sValidator('param', z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    sValidator('param', z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        enableSpendPermissions: z
          .boolean()
          .default(false)
          .meta({
            description: 'If true, enables spend permissions for the EVM smart account.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/solana',
    sValidator('param', z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/import',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        authenticationMethods: AuthenticationMethodsSchema,
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        keyType: z
          .enum(['evm', 'solana'])
          .meta({
            description:
              'The type of key being imported. Determines what type of account will be associated for the end user.',
            examples: ['evm'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products',
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        network: BorrowProductNetworkSchema.exactOptional(),
        protocol: BorrowProductProtocolSchema.exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId',
    sValidator('param', z.object({ borrowProductId: BorrowProductIdSchema })),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        transaction: z
          .string()
          .meta({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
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
          .meta({
            description: 'The network to send the transaction to.',
            examples: ['base-sepolia'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/send/:asset',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        to: BlockchainAddressSchema.meta({
          description: 'The 0x-prefixed address of the recipient.',
          examples: ['0x1234567890123456789012345678901234567890'],
        }),
        amount: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            examples: ['1.50'],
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
              'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
            examples: [true],
          })
          .exactOptional(),
        paymasterUrl: UrlSchema.meta({
          description:
            "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        vaultIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(VaultIdSchema)
              .min(1)
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', EoaVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', EoaVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        message: z
          .string()
          .meta({ description: 'The message to sign.', examples: ['Hello, world!'] }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        typedData: EIP712MessageSchema,
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date until which the delegation is valid.',
            examples: ['2026-02-03T10:35:00Z'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account to delegate.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: z
          .boolean()
          .meta({
            description:
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            examples: [true],
          })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-wallet-auth': z.string().exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
            'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        dataSuffix: z
          .string()
          .regex(/^0x[0-9a-fA-F]+$/)
          .meta({
            description:
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', CreateBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', AdjustBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', CloseBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', SmartAccountVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-wallet-auth': z.string() })),
    sValidator('json', SmartAccountVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        message: z
          .string()
          .meta({
            description: 'The base64 encoded arbitrary message to sign.',
            examples: ['SGVsbG8sIHdvcmxk'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description:
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            examples: ['solana-devnet'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description: 'The base64 encoded transaction to sign.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        paymentRequired: X402PaymentRequiredSchema.meta({
          description:
            'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
        }),
        acceptsIndex: z
          .int()
          .min(0)
          .meta({
            description:
              'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
            examples: [0],
          }),
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              "The base58 encoded address of the end user's Solana account to sign with.",
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description: 'The Solana network to send the transaction to.',
            examples: ['solana-devnet'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        useCdpSponsor: z
          .boolean()
          .meta({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset',
    sValidator(
      'param',
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string().exactOptional(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-developer-auth': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        to: BlockchainAddressSchema.meta({
          description: 'The base58 encoded address of the recipient.',
          examples: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'],
        }),
        amount: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            examples: ['1.50'],
          }),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description: 'The Solana network to send USDC on.',
            examples: ['solana-devnet'],
          }),
        createRecipientAta: z
          .boolean()
          .meta({
            description:
              "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
            examples: [true],
          })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        useCdpSponsor: z
          .boolean()
          .meta({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/:address',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/accounts/:address',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .meta({
            description:
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/by-name/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
          .meta({
            description: 'The network to send the transaction to.',
            examples: ['base-sepolia'],
          }),
        transaction: z
          .string()
          .meta({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/transaction',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        transaction: z
          .string()
          .meta({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        hash: z
          .string()
          .meta({
            description: 'The arbitrary 32 byte hash to sign.',
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/message',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z
          .string()
          .meta({ description: 'The message to sign.', examples: ['Hello, world!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/typed-data',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', EIP712MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    sValidator(
      'param',
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: z
          .boolean()
          .meta({
            description:
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId',
    sValidator('param', z.object({ delegationOperationId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        owners: z
          .array(z.string().regex(/^0x[0-9a-fA-F]{40}$/))
          .meta({
            description:
              'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
            examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
          }),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-smart-wallet'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/by-name/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/import',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/export',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/export/by-name/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
            examples: ['my-smart-account'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'json',
      z.object({
        network: EvmUserOperationNetworkSchema,
        calls: z
          .array(EvmCallSchema)
          .meta({ description: 'The list of calls to make from the Smart Account.' }),
        paymasterUrl: UrlSchema.meta({
          description: 'The URL of the paymaster to use for the user operation.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
        dataSuffix: z
          .string()
          .regex(/^0x[0-9a-fA-F]+$/)
          .meta({
            description:
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
        'x-wallet-auth': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        network: EvmUserOperationNetworkSchema,
        calls: z
          .array(EvmCallSchema)
          .meta({ description: 'The list of calls to make from the Smart Account.' }),
        paymasterUrl: UrlSchema.meta({
          description: 'The URL of the paymaster to use for the user operation.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send',
    sValidator(
      'param',
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/),
      }),
    ),
    sValidator(
      'json',
      z.object({
        signature: z
          .string()
          .meta({
            description:
              'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', CreateSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', RevokeSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults/:vaultId',
    sValidator('param', z.object({ vaultId: VaultIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/positions',
    sValidator(
      'query',
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        vaultIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(VaultIdSchema)
              .min(1)
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/redeem-fees',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', EoaVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', SmartAccountVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', DepositToVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', DepositToVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', WithdrawFromVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    sValidator('param', z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator('json', WithdrawFromVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/swaps/quote',
    sValidator(
      'query',
      z.object({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        signerAddress: SignerAddressSchema.exactOptional(),
        gasPrice: GasPriceSchema.exactOptional(),
        slippageBps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(100)
          .meta({
            description:
              'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
            examples: [100],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/swaps',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        network: EvmSwapsNetworkSchema,
        toToken: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description: 'The 0x-prefixed contract address of the token to receive.',
            examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
          }),
        fromToken: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description: 'The 0x-prefixed contract address of the token to send.',
            examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
          }),
        fromAmount: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description:
              'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
            examples: ['1000000000000000000'],
          }),
        taker: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description:
              'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
            examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
          }),
        signerAddress: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description:
              'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
            examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
          })
          .exactOptional(),
        gasPrice: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description:
              'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
            examples: ['1000000000'],
          })
          .exactOptional(),
        slippageBps: z
          .int()
          .min(0)
          .max(10000)
          .default(100)
          .meta({
            description:
              'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
            examples: [100],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/token-balances/:network/:address',
    sValidator(
      'param',
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/faucet',
    sValidator(
      'json',
      z.object({
        network: z
          .enum(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi'])
          .meta({ description: 'The network to request funds from.', examples: ['base-sepolia'] }),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        token: z
          .enum(['eth', 'usdc', 'eurc', 'cbbtc'])
          .meta({ description: 'The token to request funds for.', examples: ['eth'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies',
    sValidator(
      'query',
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        scope: z.enum(['project', 'account']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies',
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        scope: z
          .enum(['project', 'account'])
          .meta({ description: 'The scope of the policy.', examples: ['project'] }),
        description: z
          .string()
          .regex(/^[A-Za-z0-9 ,.]{1,50}$/)
          .meta({
            description:
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            examples: ['Default policy'],
          })
          .exactOptional(),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/simulate',
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    sValidator('json', SimulatePoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      z.object({
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      z.object({
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/^[A-Za-z0-9 ,.]{1,50}$/)
          .meta({
            description:
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            examples: ['Default policy'],
          })
          .exactOptional(),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      z.object({
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/pause',
    sValidator(
      'param',
      z.object({
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', PausePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    sValidator(
      'param',
      z.object({
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator('query', z.object({ groupType: PolicyGroupTypeSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/:address',
    sValidator('param', z.object({ address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/solana/accounts/:address',
    sValidator('param', z.object({ address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .meta({
            description:
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/by-name/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/import',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-solana-wallet'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/export',
    sValidator('param', z.object({ address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/export/by-name/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/transaction',
    sValidator('param', z.object({ address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description:
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            examples: ['solana-devnet'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description: 'The base64 encoded transaction to sign.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/message',
    sValidator('param', z.object({ address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) })),
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z
          .string()
          .meta({ description: 'The arbitrary message to sign.', examples: ['Hello, world!'] }),
        encoding: z
          .enum(['utf8', 'base64'])
          .meta({
            description:
              'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
            examples: ['utf8'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/send/transaction',
    sValidator(
      'header',
      z.object({
        'x-wallet-auth': z.string(),
        'x-idempotency-key': z.string().min(1).max(128).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        useCdpSponsor: z
          .boolean()
          .meta({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/faucet',
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description: 'The address to request funds to, which is a base58-encoded string.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        token: z
          .enum(['sol', 'usdc', 'cbtusd'])
          .meta({ description: 'The token to request funds for.', examples: ['sol'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/token-balances/:network/:address',
    sValidator(
      'param',
      z.object({
        address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        network: ListSolanaTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        database: z
          .enum(['base', 'base_sepolia', 'solana', 'hyperevm'])
          .default('base')
          .exactOptional(),
        table: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-ownership/:network/:address',
    sValidator(
      'param',
      z.object({
        network: z.enum(['base', 'base-sepolia']),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-balances/:network/:address',
    sValidator(
      'param',
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
    sValidator('param', z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    sValidator('json', WebhookSubscriptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/events',
    sValidator('param', z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    sValidator(
      'query',
      z.object({
        eventId: z.uuid().exactOptional(),
        minCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        maxCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        eventTypeNames: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches',
    sValidator('param', z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        eventId: z
          .uuid()
          .regex(/^[a-f0-9\-]{36}$/)
          .exactOptional(),
        minCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        maxCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        eventTypes: z.string().exactOptional(),
        status: WebhookMatchStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
        matchId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries',
    sValidator('param', z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        matchId: z
          .uuid()
          .regex(/^[a-f0-9\-]{36}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId',
    sValidator(
      'param',
      z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/), deliveryId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/verify',
    sValidator(
      'json',
      z.object({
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
      z.object({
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
      z.object({
        type: z
          .string()
          .meta({ examples: ['http'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/merchant',
    sValidator(
      'query',
      z.object({
        payTo: BlockchainAddressSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .max(400)
          .meta({ examples: ['weather forecast'] })
          .exactOptional(),
        network: z
          .string()
          .meta({ examples: ['eip155:8453'] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'] })
          .exactOptional(),
        scheme: z
          .string()
          .meta({ examples: ['exact'] })
          .exactOptional(),
        payTo: BlockchainAddressSchema.meta({
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }).exactOptional(),
        urlSubstring: z
          .string()
          .min(3)
          .max(2048)
          .meta({ examples: ['api.example.com'] })
          .exactOptional(),
        maxUsdPrice: z
          .string()
          .meta({ examples: ['1.00'] })
          .exactOptional(),
        extensions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['bazaar']] })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          )
          .meta({ examples: [['weather', 'data']] })
          .exactOptional(),
        bundleSlugs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
                  .max(64),
              )
              .max(5),
          )
          .meta({ examples: [['defi-trading', 'onchain-data']] })
          .exactOptional(),
        curatedOnly: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        bundleSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .max(64)
          .meta({ examples: ['defi-trading'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/x402/validate', sValidator('json', X402ValidateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/verifications',
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', InitiateOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    sValidator('param', z.object({ verificationId: OnrampVerificationIdSchema })),
    sValidator(
      'header',
      z.object({ 'x-idempotency-key': z.string().min(1).max(128).exactOptional() }),
    ),
    sValidator('json', SubmitOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/orders',
    sValidator(
      'header',
      z.object({
        'x-onramp-partner-id': z
          .uuid()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        agreementAcceptedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
            examples: ['2025-04-24T00:00:00Z'],
          })
          .exactOptional(),
        destinationAddress: BlockchainAddressSchema.meta({
          description: 'The address the purchased crypto will be sent to.',
        }),
        destinationNetwork: z
          .string()
          .meta({
            description:
              "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
            examples: ['base'],
          }),
        email: z
          .string()
          .meta({
            description:
              'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
            examples: ['test@example.com'],
          })
          .exactOptional(),
        isQuote: z
          .boolean()
          .default(false)
          .meta({
            description: 'If true, this API will return a quote without creating any transaction.',
          })
          .exactOptional(),
        partnerOrderRef: z
          .string()
          .meta({ description: 'Optional partner order reference ID.', examples: ['order-1234'] })
          .exactOptional(),
        partnerUserRef: z
          .string()
          .meta({
            description:
              'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
            examples: ['user-1234'],
          }),
        paymentAmount: z
          .string()
          .meta({
            description:
              'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
            examples: ['100.00'],
          })
          .exactOptional(),
        paymentCurrency: z
          .string()
          .meta({ description: 'The fiat currency to be converted to crypto.', examples: ['USD'] }),
        paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
            examples: ['+12055555555'],
          })
          .exactOptional(),
        phoneNumberVerifiedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
            examples: ['2025-04-24T00:00:00Z'],
          })
          .exactOptional(),
        smsVerificationId: OnrampVerificationIdSchema.meta({
          description:
            "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
        }).exactOptional(),
        emailVerificationId: OnrampVerificationIdSchema.meta({
          description:
            "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
        }).exactOptional(),
        purchaseAmount: z
          .string()
          .meta({
            description:
              'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
            examples: ['10.000000'],
          })
          .exactOptional(),
        purchaseCurrency: z
          .string()
          .meta({
            description:
              "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
            examples: ['USDC'],
          }),
        clientIp: z
          .string()
          .meta({
            description: 'The IP address of the end user requesting the onramp transaction.',
            examples: ['127.0.0.1'],
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description:
              'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
            examples: ['pay.coinbase.com'],
          })
          .exactOptional(),
        locale: z
          .string()
          .regex(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)
          .meta({
            description:
              "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
            examples: ['es-ES'],
          })
          .exactOptional(),
        userAuthToken: OnrampUserAuthTokenSchema.meta({
          description:
            'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onramp/orders/:orderId',
    sValidator('param', z.object({ orderId: z.string().regex(/^[a-f0-9\-]{36}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/sessions',
    sValidator(
      'header',
      z.object({
        'x-onramp-partner-id': z
          .uuid()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .exactOptional(),
      }),
    ),
    sValidator('json', OnrampSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    sValidator(
      'json',
      z.intersection(
        OnrampSessionRequestSchema,
        z.looseObject({}).refine((val) => ['redirectUrl'].every((key) => key in val)),
      ),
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
      z.object({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: z
          .string()
          .meta({
            description:
              'The user identifier value. For `phone_number` type, this must be in E.164 format.',
            examples: ['+12055555555'],
          }),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods/:paymentMethodId',
    sValidator('param', z.object({ paymentMethodId: PaymentMethodIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
