import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
        owner: Type.Optional(
          Type.Array(
            Type.String({
              pattern:
                '^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$',
              description:
                'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
            }),
          ),
        ),
        type: Type.Optional(AccountTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/policy',
    tbValidator('param', Type.Object({ accountId: AccountIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:accountId/policy',
    tbValidator('param', Type.Object({ accountId: AccountIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', UpdateAccountPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    tbValidator('param', Type.Object({ accountId: AccountIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances',
    tbValidator('param', Type.Object({ accountId: AccountIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances/:asset',
    tbValidator('param', Type.Object({ accountId: AccountIdSchema, asset: AssetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/requirements',
    tbValidator(
      'query',
      Type.Object({
        customerType: CustomerTypeSchema,
        capabilities: Type.Array(CapabilityNameSchema, { minItems: 1 }),
        countryCode: Type.Optional(CountryCodeSchema),
        citizenship: Type.Optional(CountryCodeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: CustomerIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: CustomerIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(AccountIdSchema),
        address: Type.Optional(
          Type.String({
            description:
              'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
          }),
        ),
        type: Type.Optional(DepositDestinationTypeSchema),
        network: Type.Optional(
          Type.String({
            description:
              'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
          }),
        ),
        status: Type.Optional(DepositDestinationStatusSchema),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deposit-destinations',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateDepositDestinationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    tbValidator('param', Type.Object({ depositDestinationId: DepositDestinationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(TransferStatusSchema),
        accountId: Type.Optional(AccountIdSchema),
        sourceAccountId: Type.Optional(AccountIdSchema),
        targetAccountId: Type.Optional(AccountIdSchema),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        sourceAsset: Type.Optional(Type.String()),
        targetAsset: Type.Optional(Type.String()),
        sourceAddress: Type.Optional(BlockchainAddressSchema),
        targetAddress: Type.Optional(BlockchainAddressSchema),
        targetEmail: Type.Optional(EmailSchema),
        transferId: Type.Optional(Type.String({ pattern: '^transfer_[a-f0-9\\-]{36}$' })),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers/:transferId',
    tbValidator(
      'param',
      Type.Object({
        transferId: Type.String({
          pattern: '^transfer_[a-f0-9\\-]{36}$',
          examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/execute',
    tbValidator(
      'param',
      Type.Object({ transferId: Type.String({ pattern: '^transfer_[a-f0-9\\-]{36}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/travel-rule',
    tbValidator(
      'param',
      Type.Object({
        transferId: Type.String({
          pattern: '^transfer_[a-f0-9\\-]{36}$',
          examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', DepositTravelRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreatePaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CancelPaymentSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        addresses: Type.Array(BlockchainAddressSchema, {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
        }),
        network: Type.Optional(PaymentSourceNetworkSchema),
        asset: Type.Optional(AssetSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', WalletAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'payment-signature': Type.Optional(Type.String()),
        'x-external-reference-id': Type.Optional(ExternalReferenceIdSchema),
        'x-customer-display-reference-code': Type.Optional(CustomerReferenceCodeSchema),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'cb-authz-id': Type.String({
          format: 'uuid',
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CoinbaseAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', MandateAuthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId',
    tbValidator(
      'param',
      Type.Object({
        paymentSessionId: PaymentSessionIdSchema,
        authorizationId: AuthorizationIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/captures',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    tbValidator(
      'param',
      Type.Object({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/voids',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateVoidRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    tbValidator(
      'param',
      Type.Object({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    tbValidator('param', Type.Object({ paymentSessionId: PaymentSessionIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    tbValidator(
      'param',
      Type.Object({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates',
    tbValidator(
      'query',
      Type.Object({
        address: Type.Optional(BlockchainAddressSchema),
        network: Type.Optional(PaymentSourceNetworkSchema),
        status: Type.Optional(MandateStatusSchema),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CancelMandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/:revocationId',
    tbValidator(
      'param',
      Type.Object({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', WalletRevocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/:approvalId',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', WalletApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    tbValidator('param', Type.Object({ mandateId: MandateIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        addresses: Type.Array(BlockchainAddressSchema, {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
        }),
        network: Type.Optional(PaymentSourceNetworkSchema),
        asset: Type.Optional(AssetSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/acceptance/top-up-links',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateTopUpLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
        status: Type.Optional(PaymentActionStatusSchema),
        sourceAccountId: Type.Optional(Type.String()),
        externalReferenceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disbursements',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateDisbursementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements/:disbursementId',
    tbValidator('param', Type.Object({ disbursementId: DisbursementIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Array(Type.Union([Type.Literal('createdAt=asc'), Type.Literal('createdAt=desc')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
        authenticationMethods: AuthenticationMethodsSchema,
        evmAccount: Type.Optional(
          Type.Object(
            {
              createSmartAccount: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
                  examples: [true],
                  default: false,
                }),
              ),
              enableSpendPermissions: Type.Optional(
                Type.Boolean({
                  description: 'If true, enables spend permissions for the EVM smart account.',
                  examples: [true],
                }),
              ),
            },
            { description: 'Configuration for creating an EVM account for the end user.' },
          ),
        ),
        solanaAccount: Type.Optional(
          Type.Object(
            {
              createSmartAccount: Type.Optional(
                Type.Boolean({
                  description:
                    'Only false is a valid option since currently smart accounts on Solana are not supported.',
                  examples: [false],
                  default: false,
                }),
              ),
            },
            { description: 'Configuration for creating a Solana account for the end user.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/auth/validate-token',
    tbValidator(
      'json',
      Type.Object(
        {
          accessToken: Type.String({
            description: 'The access token in JWT format to verify.',
            examples: [
              'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
            ],
          }),
        },
        { description: "The request body for a developer to verify an end user's access token." },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/:userId',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/lookup',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(EmailSchema),
        oauthProvider: Type.Optional(OAuth2ProviderTypeSchema),
        oauthSubject: Type.Optional(Type.String()),
        phoneNumber: Type.Optional(PhoneNumberSchema),
        siweAddress: Type.Optional(BlockchainAddressSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enableSpendPermissions: Type.Optional(
          Type.Boolean({
            description: 'If true, enables spend permissions for the EVM smart account.',
            examples: [true],
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/solana',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/import',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          description:
            "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        authenticationMethods: AuthenticationMethodsSchema,
        encryptedPrivateKey: Type.String({
          description:
            "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
          examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
        }),
        keyType: Type.Union([Type.Literal('evm'), Type.Literal('solana')], {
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
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
        network: Type.Optional(BorrowProductNetworkSchema),
        protocol: Type.Optional(BorrowProductProtocolSchema),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId',
    tbValidator('param', Type.Object({ borrowProductId: BorrowProductIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        transaction: Type.String({
          description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
          examples: [
            '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
          ],
        }),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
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
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
        transaction: Type.String({
          description: 'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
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
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        to: BlockchainAddressSchema,
        amount: Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
          examples: ['1.50'],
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
              'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
            examples: [true],
          }),
        ),
        paymasterUrl: Type.Optional(UrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        vaultIds: Type.Optional(
          Type.Array(VaultIdSchema, { minItems: 1, maxItems: 100, uniqueItems: true }),
        ),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', EoaVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', EoaVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        message: Type.String({ description: 'The message to sign.', examples: ['Hello, world!'] }),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        typedData: EIP712MessageSchema,
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-developer-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-developer-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        expiresAt: Type.String({
          format: 'date-time',
          description: 'The date until which the delegation is valid.',
          examples: ['2026-02-03T10:35:00Z'],
        }),
        walletSecretId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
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
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-developer-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-developer-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', RevokeDelegationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description: 'The 0x-prefixed address of the EVM account to delegate.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: Type.Optional(
          Type.Boolean({
            description:
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            examples: [true],
          }),
        ),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
        userOpHash: Type.String({ pattern: '^0x[0-9a-fA-F]{64}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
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
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
        dataSuffix: Type.Optional(
          Type.String({
            pattern: '^0x[0-9a-fA-F]+$',
            description:
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', CreateBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', AdjustBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', CloseBorrowPositionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', SmartAccountVaultDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: BlockchainAddressSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-wallet-auth': Type.String() })),
    tbValidator('json', SmartAccountVaultWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
          description:
            'The base58 encoded address of the Solana account belonging to the end user.',
          examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        }),
        message: Type.String({
          description: 'The base64 encoded arbitrary message to sign.',
          examples: ['SGVsbG8sIHdvcmxk'],
        }),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
          description:
            'The base58 encoded address of the Solana account belonging to the end user.',
          examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        }),
        network: Type.Optional(
          Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
            description:
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            examples: ['solana-devnet'],
          }),
        ),
        transaction: Type.String({
          description: 'The base64 encoded transaction to sign.',
          examples: [
            'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
          ],
        }),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        paymentRequired: X402PaymentRequiredSchema,
        acceptsIndex: Type.Integer({
          minimum: 0,
          description:
            'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
          examples: [0],
        }),
        address: Type.String({
          pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
          description: "The base58 encoded address of the end user's Solana account to sign with.",
          examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        }),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^[a-zA-Z0-9-]{1,100}$',
          examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
          description:
            'The base58 encoded address of the Solana account belonging to the end user.',
          examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        }),
        network: Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
          description: 'The Solana network to send the transaction to.',
          examples: ['solana-devnet'],
        }),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
        transaction: Type.String({
          description:
            'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
          examples: [
            'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
          ],
        }),
        useCdpSponsor: Type.Optional(
          Type.Boolean({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectID: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.Optional(Type.String()),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-developer-auth': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        to: BlockchainAddressSchema,
        amount: Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
          examples: ['1.50'],
        }),
        network: Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
          description: 'The Solana network to send USDC on.',
          examples: ['solana-devnet'],
        }),
        createRecipientAta: Type.Optional(
          Type.Boolean({
            description:
              "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
            examples: [true],
          }),
        ),
        walletSecretId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]{1,100}$',
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        ),
        useCdpSponsor: Type.Optional(
          Type.Boolean({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          }),
        ),
        accountPolicy: Type.Optional(
          Type.String({
            pattern:
              '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/:address',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/accounts/:address',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          }),
        ),
        accountPolicy: Type.Optional(
          Type.String({
            pattern:
              '(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)',
            description:
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/by-name/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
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
          description: 'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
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
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        transaction: Type.String({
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
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hash: Type.String({
          description: 'The arbitrary 32 byte hash to sign.',
          examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/message',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.String({ description: 'The message to sign.', examples: ['Hello, world!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/typed-data',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', EIP712MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    tbValidator(
      'param',
      Type.Object({
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: Type.Optional(
          Type.Boolean({
            description:
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId',
    tbValidator(
      'param',
      Type.Object({
        delegationOperationId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        owners: Type.Array(Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }), {
          description:
            'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
          examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
        }),
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-smart-wallet'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/by-name/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/import',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        encryptedPrivateKey: Type.String({
          description:
            "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
          examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
        }),
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          }),
        ),
        accountPolicy: Type.Optional(
          Type.String({
            pattern:
              '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/export',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        exportEncryptionKey: Type.String({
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
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        exportEncryptionKey: Type.String({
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
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
            examples: ['my-smart-account'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'json',
      Type.Object({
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
            examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
        'x-wallet-auth': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        network: EvmUserOperationNetworkSchema,
        calls: Type.Array(EvmCallSchema, {
          description: 'The list of calls to make from the Smart Account.',
        }),
        paymasterUrl: Type.Optional(UrlSchema),
        paymasterContext: Type.Optional(PaymasterContextSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash',
    tbValidator(
      'param',
      Type.Object({
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
        userOpHash: Type.String({ pattern: '^0x[0-9a-fA-F]{64}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send',
    tbValidator(
      'param',
      Type.Object({
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
        userOpHash: Type.String({ pattern: '^0x[0-9a-fA-F]{64}$' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        signature: Type.String({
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
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', CreateSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', RevokeSpendPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults/:vaultId',
    tbValidator('param', Type.Object({ vaultId: VaultIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/positions',
    tbValidator(
      'query',
      Type.Object({
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
        vaultIds: Type.Optional(
          Type.Array(VaultIdSchema, { minItems: 1, maxItems: 100, uniqueItems: true }),
        ),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/redeem-fees',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', EoaVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', SmartAccountVaultRedeemFeesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', DepositToVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', DepositToVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', WithdrawFromVaultWithEvmAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    tbValidator('param', Type.Object({ address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', WithdrawFromVaultWithEvmSmartAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/swaps/quote',
    tbValidator(
      'query',
      Type.Object({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        signerAddress: Type.Optional(SignerAddressSchema),
        gasPrice: Type.Optional(GasPriceSchema),
        slippageBps: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/swaps',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        network: EvmSwapsNetworkSchema,
        toToken: Type.String({
          pattern: '^0x[a-fA-F0-9]{40}$',
          description: 'The 0x-prefixed contract address of the token to receive.',
          examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
        }),
        fromToken: Type.String({
          pattern: '^0x[a-fA-F0-9]{40}$',
          description: 'The 0x-prefixed contract address of the token to send.',
          examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
        }),
        fromAmount: Type.String({
          pattern: '^\\d+$',
          description:
            'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
          examples: ['1000000000000000000'],
        }),
        taker: Type.String({
          pattern: '^0x[a-fA-F0-9]{40}$',
          description:
            'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
          examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
        }),
        signerAddress: Type.Optional(
          Type.String({
            pattern: '^0x[a-fA-F0-9]{40}$',
            description:
              'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
            examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
          }),
        ),
        gasPrice: Type.Optional(
          Type.String({
            pattern: '^\\d+$',
            description:
              'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
            examples: ['1000000000'],
          }),
        ),
        slippageBps: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10000,
            description:
              'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
            examples: [100],
            default: 100,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/token-balances/:network/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/faucet',
    tbValidator(
      'json',
      Type.Object({
        network: Type.Union(
          [
            Type.Literal('base-sepolia'),
            Type.Literal('ethereum-sepolia'),
            Type.Literal('ethereum-hoodi'),
          ],
          { description: 'The network to request funds from.', examples: ['base-sepolia'] },
        ),
        address: Type.String({
          pattern: '^0x[0-9a-fA-F]{40}$',
          description:
            'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        token: Type.Union(
          [Type.Literal('eth'), Type.Literal('usdc'), Type.Literal('eurc'), Type.Literal('cbbtc')],
          { description: 'The token to request funds for.', examples: ['eth'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies',
    tbValidator(
      'query',
      Type.Object({
        groupType: Type.Optional(PolicyGroupTypeSchema),
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
        scope: Type.Optional(Type.Union([Type.Literal('project'), Type.Literal('account')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies',
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        scope: Type.Union([Type.Literal('project'), Type.Literal('account')], {
          description: 'The scope of the policy.',
          examples: ['project'],
        }),
        description: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9 ,.]{1,50}$',
            description:
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            examples: ['Default policy'],
          }),
        ),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/simulate',
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    tbValidator('json', SimulatePoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    tbValidator(
      'param',
      Type.Object({
        policyId: Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/policy-engine/policies/:policyId',
    tbValidator(
      'param',
      Type.Object({
        policyId: Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9 ,.]{1,50}$',
            description:
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            examples: ['Default policy'],
          }),
        ),
        rules: PolicyRulesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/policy-engine/policies/:policyId',
    tbValidator(
      'param',
      Type.Object({
        policyId: Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/pause',
    tbValidator(
      'param',
      Type.Object({
        policyId: Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', PausePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    tbValidator(
      'param',
      Type.Object({
        policyId: Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ groupType: Type.Optional(PolicyGroupTypeSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          }),
        ),
        accountPolicy: Type.Optional(
          Type.String({
            pattern:
              '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/:address',
    tbValidator(
      'param',
      Type.Object({ address: Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/solana/accounts/:address',
    tbValidator(
      'param',
      Type.Object({ address: Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          }),
        ),
        accountPolicy: Type.Optional(
          Type.String({
            pattern:
              '(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)',
            description:
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/by-name/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/import',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        encryptedPrivateKey: Type.String({
          description:
            "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
          examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
        }),
        name: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-solana-wallet'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/export',
    tbValidator(
      'param',
      Type.Object({ address: Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        exportEncryptionKey: Type.String({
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
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        exportEncryptionKey: Type.String({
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
    tbValidator(
      'param',
      Type.Object({ address: Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        network: Type.Optional(
          Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
            description:
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            examples: ['solana-devnet'],
          }),
        ),
        transaction: Type.String({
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
    tbValidator(
      'param',
      Type.Object({ address: Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.String({
          description: 'The arbitrary message to sign.',
          examples: ['Hello, world!'],
        }),
        encoding: Type.Optional(
          Type.Union([Type.Literal('utf8'), Type.Literal('base64')], {
            description:
              'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
            examples: ['utf8'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/send/transaction',
    tbValidator(
      'header',
      Type.Object({
        'x-wallet-auth': Type.String(),
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        network: Type.Union([Type.Literal('solana'), Type.Literal('solana-devnet')], {
          description: 'The Solana network to send the transaction to.',
          examples: ['solana-devnet'],
        }),
        transaction: Type.String({
          description:
            'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
          examples: [
            'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
          ],
        }),
        useCdpSponsor: Type.Optional(
          Type.Boolean({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/faucet',
    tbValidator(
      'json',
      Type.Object({
        address: Type.String({
          pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
          description: 'The address to request funds to, which is a base58-encoded string.',
          examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
        }),
        token: Type.Union([Type.Literal('sol'), Type.Literal('usdc'), Type.Literal('cbtusd')], {
          description: 'The token to request funds for.',
          examples: ['sol'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/token-balances/:network/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
        network: ListSolanaTokenBalancesNetworkSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/data/query/run', tbValidator('json', OnchainDataQuerySchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/data/query/grammar', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/data/query/schema',
    tbValidator(
      'query',
      Type.Object({
        database: Type.Optional(
          Type.Union(
            [
              Type.Literal('base'),
              Type.Literal('base_sepolia'),
              Type.Literal('solana'),
              Type.Literal('hyperevm'),
            ],
            { default: 'base' },
          ),
        ),
        table: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-ownership/:network/:address',
    tbValidator(
      'param',
      Type.Object({
        network: Type.Union([Type.Literal('base'), Type.Literal('base-sepolia')]),
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-balances/:network/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
        network: ListEvmTokenBalancesNetworkSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/data/webhooks/subscriptions',
    tbValidator('json', WebhookSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    tbValidator('json', WebhookSubscriptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/events',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        eventId: Type.Optional(Type.String({ format: 'uuid' })),
        minCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        maxCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        eventTypeNames: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        eventId: Type.Optional(Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' })),
        minCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        maxCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        eventTypes: Type.Optional(Type.String()),
        status: Type.Optional(WebhookMatchStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
        matchId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        matchId: Type.Optional(Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
        deliveryId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/verify',
    tbValidator(
      'json',
      Type.Object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/settle',
    tbValidator(
      'json',
      Type.Object({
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
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String({ examples: ['http'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/merchant',
    tbValidator(
      'query',
      Type.Object({
        payTo: BlockchainAddressSchema,
        limit: Type.Optional(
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ maxLength: 400, examples: ['weather forecast'] })),
        network: Type.Optional(Type.String({ examples: ['eip155:8453'] })),
        asset: Type.Optional(
          Type.String({ examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'] }),
        ),
        scheme: Type.Optional(Type.String({ examples: ['exact'] })),
        payTo: Type.Optional(BlockchainAddressSchema),
        urlSubstring: Type.Optional(
          Type.String({ minLength: 3, maxLength: 2048, examples: ['api.example.com'] }),
        ),
        maxUsdPrice: Type.Optional(Type.String({ examples: ['1.00'] })),
        extensions: Type.Optional(Type.Array(Type.String(), { examples: [['bazaar']] })),
        tags: Type.Optional(
          Type.Array(Type.String(), { maxItems: 5, examples: [['weather', 'data']] }),
        ),
        bundleSlugs: Type.Optional(
          Type.Array(Type.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', maxLength: 64 }), {
            maxItems: 5,
            examples: [['defi-trading', 'onchain-data']],
          }),
        ),
        curatedOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/x402/discovery/mcp', tbValidator('json', X402McpRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/x402/discovery/bundles', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/x402/discovery/bundles/:bundleSlug',
    tbValidator(
      'param',
      Type.Object({
        bundleSlug: Type.String({
          pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
          maxLength: 64,
          examples: ['defi-trading'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/x402/validate', tbValidator('json', X402ValidateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/verifications',
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', InitiateOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    tbValidator('param', Type.Object({ verificationId: OnrampVerificationIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      }),
    ),
    tbValidator('json', SubmitOnrampVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/orders',
    tbValidator(
      'header',
      Type.Object({
        'x-onramp-partner-id': Type.Optional(
          Type.String({
            format: 'uuid',
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        agreementAcceptedAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
            examples: ['2025-04-24T00:00:00Z'],
          }),
        ),
        destinationAddress: BlockchainAddressSchema,
        destinationNetwork: Type.String({
          description:
            "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
          examples: ['base'],
        }),
        email: Type.Optional(
          Type.String({
            description:
              'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
            examples: ['test@example.com'],
          }),
        ),
        isQuote: Type.Optional(
          Type.Boolean({
            description: 'If true, this API will return a quote without creating any transaction.',
            default: false,
          }),
        ),
        partnerOrderRef: Type.Optional(
          Type.String({
            description: 'Optional partner order reference ID.',
            examples: ['order-1234'],
          }),
        ),
        partnerUserRef: Type.String({
          description:
            'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
          examples: ['user-1234'],
        }),
        paymentAmount: Type.Optional(
          Type.String({
            description:
              'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
            examples: ['100.00'],
          }),
        ),
        paymentCurrency: Type.String({
          description: 'The fiat currency to be converted to crypto.',
          examples: ['USD'],
        }),
        paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
        phoneNumber: Type.Optional(
          Type.String({
            description:
              'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
            examples: ['+12055555555'],
          }),
        ),
        phoneNumberVerifiedAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
            examples: ['2025-04-24T00:00:00Z'],
          }),
        ),
        smsVerificationId: Type.Optional(OnrampVerificationIdSchema),
        emailVerificationId: Type.Optional(OnrampVerificationIdSchema),
        purchaseAmount: Type.Optional(
          Type.String({
            description:
              'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
            examples: ['10.000000'],
          }),
        ),
        purchaseCurrency: Type.String({
          description:
            "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
          examples: ['USDC'],
        }),
        clientIp: Type.Optional(
          Type.String({
            description: 'The IP address of the end user requesting the onramp transaction.',
            examples: ['127.0.0.1'],
          }),
        ),
        domain: Type.Optional(
          Type.String({
            description:
              'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
            examples: ['pay.coinbase.com'],
          }),
        ),
        locale: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$',
            description:
              "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
            examples: ['es-ES'],
          }),
        ),
        userAuthToken: Type.Optional(OnrampUserAuthTokenSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onramp/orders/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String({ pattern: '^[a-f0-9\\-]{36}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/sessions',
    tbValidator(
      'header',
      Type.Object({
        'x-onramp-partner-id': Type.Optional(
          Type.String({
            format: 'uuid',
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          }),
        ),
      }),
    ),
    tbValidator('json', OnrampSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    tbValidator(
      'json',
      Type.Intersect([OnrampSessionRequestSchema, Type.Object({}, { required: ['redirectUrl'] })]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions',
    tbValidator('json', CreateOnrampMobileSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/onramp/mobile/attestation/challenges', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/mobile/attestation/registrations',
    tbValidator('json', IosAttestationRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/limits',
    tbValidator(
      'json',
      Type.Object({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: Type.String({
          description:
            'The user identifier value. For `phone_number` type, this must be in E.164 format.',
          examples: ['+12055555555'],
        }),
        userIdType: OnrampUserIdTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/limits/upgrade',
    tbValidator('json', OnrampLimitUpgradeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods/:paymentMethodId',
    tbValidator('param', Type.Object({ paymentMethodId: PaymentMethodIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
