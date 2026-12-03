import { t, type UnwrapSchema } from 'elysia'
import {
  AccountSchema,
  ApprovalSchema,
  AuthenticationMethodsSchema,
  AuthorizationSchema,
  BalancesSchema,
  BlockchainAddressSchema,
  BorrowPositionSchema,
  BorrowProductSchema,
  CaptureSchema,
  CustomerSchema,
  DepositDestinationSchema,
  DisbursementSchema,
  EIP712MessageSchema,
  EndUserSchema,
  EndUserEvmAccountSchema,
  EndUserEvmSmartAccountSchema,
  EndUserSolanaAccountSchema,
  EvmAccountSchema,
  EvmCallSchema,
  EvmEip7702DelegationNetworkSchema,
  EvmSmartAccountSchema,
  EvmSwapsNetworkSchema,
  EvmUserOperationNetworkSchema,
  LendPositionSchema,
  ListResponseSchema,
  MandateSchema,
  OnrampLimitUpgradeOptionSchema,
  OnrampOrderSchema,
  OnrampOrderPaymentMethodTypeIdSchema,
  OnrampPaymentLinkSchema,
  OnrampQuoteSchema,
  OnrampSessionSchema,
  OnrampSessionRequestSchema,
  OnrampUserAuthTokenSchema,
  OnrampUserIdTypeSchema,
  OnrampUserLimitSchema,
  OnrampVerificationIdSchema,
  PaymasterContextSchema,
  PaymentSessionSchema,
  PolicySchema,
  PolicyRulesSchema,
  RefundSchema,
  RevocationSchema,
  SolanaAccountSchema,
  SolanaTokenBalanceSchema,
  SpendPermissionResponseObjectSchema,
  TokenBalanceSchema,
  TransferSchema,
  UrlSchema,
  VaultSchema,
  VoidSchema,
  X402VersionSchema,
  PaymentMethodsPaymentMethodSchema,
  X402PaymentPayloadSchema,
  X402PaymentRequiredSchema,
  X402PaymentRequirementsSchema,
  X402SettleErrorReasonSchema,
  X402SupportedPaymentKindSchema,
  X402VerifyInvalidReasonSchema,
} from '../../components/schemas'

export const V2Model = {
  listFoundationAccountsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
    owner: t.Optional(
      t.Array(
        t.String({
          pattern:
            '^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$',
          description:
            'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
        }),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['prime', 'business', 'cdp'], {
        example: 'prime',
        description:
          'The type of the Account.\n\n- `prime`: a linked Coinbase Prime account.\n- `business`: a linked Coinbase Business account.\n- `cdp`: a CDP-native account created via this API. Used for accounts created on\n  behalf of an Entity and for Customer-owned accounts.',
        default: undefined,
      }),
    ),
  }),
  listFoundationAccountsResponse200: t.Intersect([
    t.Object({ accounts: t.Array(AccountSchema, { description: 'The list of accounts.' }) }),
    ListResponseSchema,
  ]),
  createFoundationAccountHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getFoundationAccountByIdParams: t.Object({
    accountId: t.String({
      pattern: '^account_[a-f0-9\\-]{36}$',
      example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    }),
  }),
  getAccountPolicyParams: t.Object({
    accountId: t.String({
      pattern: '^account_[a-f0-9\\-]{36}$',
      example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    }),
  }),
  updateAccountPolicyParams: t.Object({
    accountId: t.String({
      pattern: '^account_[a-f0-9\\-]{36}$',
      example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    }),
  }),
  updateAccountPolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  deleteAccountPolicyParams: t.Object({
    accountId: t.String({
      pattern: '^account_[a-f0-9\\-]{36}$',
      example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    }),
  }),
  deleteAccountPolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listBalancesParams: t.Object({
    accountId: t.String({
      pattern: '^account_[a-f0-9\\-]{36}$',
      example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    }),
  }),
  listBalancesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listBalancesResponse200: t.Intersect([BalancesSchema, ListResponseSchema]),
  getBalanceByAssetParams: t.Object({
    accountId: t.String({
      pattern: '^account_[a-f0-9\\-]{36}$',
      example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
    }),
    asset: t.String({
      minLength: 1,
      maxLength: 42,
      example: 'usd',
      description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
    }),
  }),
  listCustomersQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listCustomersResponse200: t.Intersect([
    t.Object({ customers: t.Array(CustomerSchema, { description: 'The list of customers.' }) }),
    ListResponseSchema,
  ]),
  createCustomerHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getCustomerRequirementsQuery: t.Object({
    customerType: t.Literal('individual', {
      example: 'individual',
      description:
        'The type of the customer. Required on create; accepted but ignored on update.\n',
    }),
    capabilities: t.Array(
      t.UnionEnum(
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
      ),
      { minItems: 1 },
    ),
    countryCode: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        description: 'An ISO 3166-1 alpha-2 country code.',
      }),
    ),
    citizenship: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        description: 'An ISO 3166-1 alpha-2 country code.',
      }),
    ),
  }),
  getCustomerByIdParams: t.Object({
    customerId: t.String({
      pattern: '^customer_[a-f0-9\\-]{36}$',
      example: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Customer, which is a UUID prefixed by `customer_`.',
    }),
  }),
  updateCustomerByIdParams: t.Object({
    customerId: t.String({
      pattern: '^customer_[a-f0-9\\-]{36}$',
      example: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Customer, which is a UUID prefixed by `customer_`.',
    }),
  }),
  updateCustomerByIdHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  deleteCustomerByIdParams: t.Object({
    customerId: t.String({
      pattern: '^customer_[a-f0-9\\-]{36}$',
      example: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description: 'The ID of the Customer, which is a UUID prefixed by `customer_`.',
    }),
  }),
  deleteCustomerByIdHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listDepositDestinationsQuery: t.Object({
    accountId: t.Optional(
      t.String({
        pattern: '^account_[a-f0-9\\-]{36}$',
        example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
      }),
    ),
    address: t.Optional(
      t.String({
        description:
          'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
      }),
    ),
    type: t.Optional(
      t.Union([t.Literal('crypto', { title: 'Crypto' }), t.Literal('fiat', { title: 'Fiat' })], {
        example: 'crypto',
        description: 'The type of deposit destination.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'pending'], {
        example: 'active',
        description: 'The status of the deposit destination.',
        default: undefined,
      }),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listDepositDestinationsResponse200: t.Intersect([
    t.Object({
      depositDestinations: t.Array(DepositDestinationSchema, {
        description: 'The list of deposit destinations.',
      }),
    }),
    ListResponseSchema,
  ]),
  createDepositDestinationHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getDepositDestinationByIdParams: t.Object({
    depositDestinationId: t.String({
      pattern: '^depositDestination_[a-f0-9\\-]{36}$',
      example: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114',
      description:
        'The ID of the Deposit Destination, which is a UUID prefixed by the string `depositDestination_`.',
    }),
  }),
  listTransfersQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['quoted', 'processing', 'completed', 'failed'], {
        example: 'quoted',
        description:
          'The current status of the transfer, indicating what action you need to take next. Required when validateOnly is false.',
        default: undefined,
      }),
    ),
    accountId: t.Optional(
      t.String({
        pattern: '^account_[a-f0-9\\-]{36}$',
        example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
      }),
    ),
    sourceAccountId: t.Optional(
      t.String({
        pattern: '^account_[a-f0-9\\-]{36}$',
        example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
      }),
    ),
    targetAccountId: t.Optional(
      t.String({
        pattern: '^account_[a-f0-9\\-]{36}$',
        example: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        description: 'The ID of the Account, which is a UUID prefixed by the string `account_`.',
      }),
    ),
    createdAfter: t.Optional(t.Date()),
    createdBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    sourceAsset: t.Optional(t.String()),
    targetAsset: t.Optional(t.String()),
    sourceAddress: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
    ),
    targetAddress: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
    ),
    targetEmail: t.Optional(
      t.String({
        format: 'email',
        pattern: "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}/-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
        maxLength: 254,
        example: 'user@example.com',
        description:
          'An email address. Maximum length 254 characters per [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).',
      }),
    ),
    transferId: t.Optional(t.String({ pattern: '^transfer_[a-f0-9\\-]{36}$' })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listTransfersResponse200: t.Intersect([
    t.Object({ transfers: t.Array(TransferSchema, { description: 'The list of transfers.' }) }),
    ListResponseSchema,
  ]),
  createTransferHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getTransferByIdParams: t.Object({
    transferId: t.String({
      pattern: '^transfer_[a-f0-9\\-]{36}$',
      example: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
    }),
  }),
  executeFundTransferParams: t.Object({
    transferId: t.String({ pattern: '^transfer_[a-f0-9\\-]{36}$' }),
  }),
  executeFundTransferHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  submitDepositTravelRuleParams: t.Object({
    transferId: t.String({
      pattern: '^transfer_[a-f0-9\\-]{36}$',
      example: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
    }),
  }),
  submitDepositTravelRuleHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listPaymentSessionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listPaymentSessionsResponse200: t.Intersect(
    [
      t.Object({
        paymentSessions: t.Array(PaymentSessionSchema, {
          description: 'The list of payment sessions.',
        }),
      }),
      ListResponseSchema,
    ],
    {
      example: {
        paymentSessions: [
          {
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            status: 'capture_succeeded',
            amount: '1.00',
            asset: 'usdc',
            target: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', network: 'base' },
            source: {
              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
              network: 'base',
              asset: 'usdc',
            },
            autoCapture: false,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            balances: { capturable: '0', captured: '1.00', refundable: '1.00', refunded: '0' },
            authorizations: [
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
                    transactionHash:
                      '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:01:00.000Z',
                updatedAt: '2025-06-15T12:02:00.000Z',
              },
            ],
            captures: [
              {
                captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'succeeded',
                amount: '1.00',
                finalCapture: true,
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:03:00.000Z',
                updatedAt: '2025-06-15T12:04:00.000Z',
              },
            ],
            url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            x402Url:
              'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
            redirect: {
              failureUrl: 'https://merchant.example.com/payment/failed',
              successUrl: 'https://merchant.example.com/payment/success',
            },
            externalReferenceId: 'merchant-order-abc123',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:04:00.000Z',
          },
          {
            paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
            status: 'capture_succeeded',
            amount: '1.00',
            asset: 'usdc',
            target: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
            source: { coinbaseUserId: 'coinbase_user_abc123' },
            autoCapture: true,
            expiries: {
              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
              captureExpiresAt: '2026-01-15T23:59:59.000Z',
              refundExpiresAt: '2026-02-15T23:59:59.000Z',
            },
            balances: { capturable: '0', captured: '1.00', refundable: '1.00', refunded: '0' },
            authorizations: [
              {
                authorizationId: 'authorization_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                status: 'succeeded',
                amount: '1.00',
                source: { coinbaseUserId: 'coinbase_user_abc123' },
                createdAt: '2025-06-15T13:01:00.000Z',
                updatedAt: '2025-06-15T13:02:00.000Z',
              },
            ],
            captures: [
              {
                captureId: 'capture_b5fbb2f4-d7a5-88af-e2f6-5ef673ef43ef',
                paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                status: 'succeeded',
                amount: '1.00',
                finalCapture: true,
                createdAt: '2025-06-15T13:03:00.000Z',
                updatedAt: '2025-06-15T13:04:00.000Z',
              },
            ],
            url: 'https://payments.coinbase.com/payment-sessions/paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
            redirect: {
              failureUrl: 'https://merchant.example.com/payment/failed',
              successUrl: 'https://merchant.example.com/payment/success',
            },
            externalReferenceId: 'merchant-order-def456',
            metadata: { customer_id: 'cust_67890', order_reference: 'order-13579' },
            createdAt: '2025-06-15T13:00:00.000Z',
            updatedAt: '2025-06-15T13:04:00.000Z',
          },
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  createPaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getPaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  cancelPaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  cancelPaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getWalletAuthorizationOptionsParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  getWalletAuthorizationOptionsQuery: t.Object({
    addresses: t.Array(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
      { minItems: 1, maxItems: 5, uniqueItems: true },
    ),
    network: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    asset: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 42,
        example: 'usd',
        description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
      }),
    ),
  }),
  authorizeWalletPaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  authorizeWalletPaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  authorizeX402PaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  authorizeX402PaymentSessionHeaders: t.Object({
    'payment-signature': t.Optional(t.String()),
    'x-external-reference-id': t.Optional(
      t.String({
        maxLength: 256,
        example: 'merchant-reference-abc123',
        description:
          "A merchant-provided internal identifier for a resource from the merchant's own system—not visible to the payer. It must not contain personally identifiable information (PII) or payment credentials.",
      }),
    ),
    'x-customer-display-reference-code': t.Optional(
      t.String({
        maxLength: 128,
        example: 'REF-ABC123',
        description:
          'A short customer-facing reference for an operation. It must not contain personally identifiable information (PII) or payment credentials.',
      }),
    ),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  authorizeCoinbasePaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  authorizeCoinbasePaymentSessionHeaders: t.Object({
    'cb-authz-id': t.String({
      format: 'uuid',
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  authorizeMandatePaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  authorizeMandatePaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listPaymentSessionAuthorizationsParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  listPaymentSessionAuthorizationsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listPaymentSessionAuthorizationsResponse200: t.Intersect(
    [
      t.Object({
        authorizations: t.Array(AuthorizationSchema, {
          description: 'The list of authorizations.',
        }),
      }),
      ListResponseSchema,
    ],
    {
      example: {
        authorizations: [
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
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            onchainTransactions: [
              {
                transactionHash:
                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:01:00.000Z',
          },
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  getPaymentSessionAuthorizationParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
    authorizationId: t.String({
      pattern: '^authorization_[a-f0-9\\-]{36}$',
      example: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the authorization, a UUID prefixed by `authorization_`.',
    }),
  }),
  listPaymentSessionCapturesParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  listPaymentSessionCapturesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listPaymentSessionCapturesResponse200: t.Intersect(
    [
      t.Object({ captures: t.Array(CaptureSchema, { description: 'The list of captures.' }) }),
      ListResponseSchema,
    ],
    {
      example: {
        captures: [
          {
            captureId: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'succeeded',
            amount: '1.00',
            finalCapture: true,
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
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
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  capturePaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  capturePaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getPaymentSessionCaptureParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
    captureId: t.String({
      pattern: '^capture_[a-f0-9\\-]{36}$',
      example: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the capture, a UUID prefixed by `capture_`.',
    }),
  }),
  listPaymentSessionVoidsParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  listPaymentSessionVoidsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listPaymentSessionVoidsResponse200: t.Intersect(
    [
      t.Object({ voids: t.Array(VoidSchema, { description: 'The list of voids.' }) }),
      ListResponseSchema,
    ],
    {
      example: {
        voids: [
          {
            voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            status: 'succeeded',
            amount: '1.00',
            metadata: { customer_id: 'cust_12345', reason: 'customer_request' },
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
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  voidPaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  voidPaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getPaymentSessionVoidParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
    voidId: t.String({
      pattern: '^void_[a-f0-9\\-]{36}$',
      example: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the void, a UUID prefixed by `void_`.',
    }),
  }),
  listPaymentSessionRefundsParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  listPaymentSessionRefundsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listPaymentSessionRefundsResponse200: t.Intersect(
    [
      t.Object({ refunds: t.Array(RefundSchema, { description: 'The list of refunds.' }) }),
      ListResponseSchema,
    ],
    {
      example: {
        refunds: [
          {
            refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
            status: 'succeeded',
            amount: '0.50',
            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
            reason: 'Customer returned the item.',
            onchainTransactions: [
              {
                transactionHash:
                  '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:40:00.000Z',
            updatedAt: '2025-06-15T12:41:00.000Z',
          },
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  refundPaymentSessionParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
  }),
  refundPaymentSessionHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getPaymentSessionRefundParams: t.Object({
    paymentSessionId: t.String({
      pattern: '^paymentSession_[a-f0-9\\-]{36}$',
      example: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the payment session, a UUID prefixed by `paymentSession_`.',
    }),
    refundId: t.String({
      pattern: '^refund_[a-f0-9\\-]{36}$',
      example: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the refund, a UUID prefixed by `refund_`.',
    }),
  }),
  listMandatesQuery: t.Object({
    address: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
    ),
    network: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    status: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listMandatesResponse200: t.Intersect(
    [
      t.Object({ mandates: t.Array(MandateSchema, { description: 'The list of mandates.' }) }),
      ListResponseSchema,
    ],
    {
      example: {
        mandates: [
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
            approvedAt: '2025-06-15T12:05:00.000Z',
            createdAt: '2025-06-15T12:00:00.000Z',
            updatedAt: '2025-06-15T12:05:00.000Z',
          },
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  createMandateHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getMandateParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  cancelMandateParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  cancelMandateHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listMandateRevocationsParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  listMandateRevocationsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listMandateRevocationsResponse200: t.Intersect(
    [
      t.Object({
        revocations: t.Array(RevocationSchema, {
          description: 'The list of revocations for the mandate, most recent first.',
        }),
      }),
      ListResponseSchema,
    ],
    {
      example: {
        revocations: [
          {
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
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  getMandateRevocationParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
    revocationId: t.String({
      pattern: '^revocation_[a-f0-9\\-]{36}$',
      example: 'revocation_9d2e7c14-3b8a-4f21-9c66-2a1e5d7b8f03',
      description: 'The ID of a revocation, a UUID prefixed by `revocation_`.',
    }),
  }),
  revokeWalletMandateParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  revokeWalletMandateHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getWalletRevocationOptionsParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  listMandateApprovalsParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  listMandateApprovalsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listMandateApprovalsResponse200: t.Intersect(
    [
      t.Object({
        approvals: t.Array(ApprovalSchema, {
          description: 'The list of approvals for the mandate, most recent first.',
        }),
      }),
      ListResponseSchema,
    ],
    {
      example: {
        approvals: [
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
                transactionHash:
                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                network: 'base',
              },
            ],
            createdAt: '2025-06-15T12:04:00.000Z',
            updatedAt: '2025-06-15T12:05:00.000Z',
          },
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  getMandateApprovalParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
    approvalId: t.String({
      pattern: '^approval_[a-f0-9\\-]{36}$',
      example: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
      description: 'The ID of an approval, a UUID prefixed by `approval_`.',
    }),
  }),
  approveWalletMandateParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  approveWalletMandateHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getWalletApprovalOptionsParams: t.Object({
    mandateId: t.String({
      pattern: '^mandate_[a-f0-9\\-]{36}$',
      example: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the mandate, a UUID prefixed by `mandate_`.',
    }),
  }),
  getWalletApprovalOptionsQuery: t.Object({
    addresses: t.Array(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
      { minItems: 1, maxItems: 5, uniqueItems: true },
    ),
    network: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    asset: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 42,
        example: 'usd',
        description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
      }),
    ),
  }),
  createTopUpLinkHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listDisbursementsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['pending', 'succeeded', 'failed'], {
        example: 'pending',
        description:
          'The current status of a payment action (authorization, capture, void, or refund).',
        default: undefined,
      }),
    ),
    sourceAccountId: t.Optional(t.String()),
    externalReferenceId: t.Optional(t.String()),
  }),
  listDisbursementsResponse200: t.Intersect(
    [
      t.Object({
        disbursements: t.Array(DisbursementSchema, { description: 'The list of disbursements.' }),
      }),
      ListResponseSchema,
    ],
    {
      example: {
        disbursements: [
          {
            disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
            source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
            target: { coinbaseUserId: 'coinbase_user_abc123' },
            amount: '25.00',
            asset: 'usdc',
            status: 'succeeded',
            reason: 'Goodwill disbursement for delayed shipment.',
            externalReferenceId: 'disbursement-2026-04-1234',
            customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
            metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
            onchainTransactions: [
              {
                transactionHash:
                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                network: 'base',
              },
            ],
            createdAt: '2026-04-17T17:00:00.000Z',
            updatedAt: '2026-04-17T17:05:00.000Z',
          },
        ],
        nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
      },
    },
  ),
  createDisbursementHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getDisbursementParams: t.Object({
    disbursementId: t.String({
      pattern: '^disbursement_[a-f0-9\\-]{36}$',
      example: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
      description: 'The ID of the disbursement, a UUID prefixed by `disbursement_`.',
    }),
  }),
  listEndUsersQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    pageToken: t.Optional(t.String()),
    sort: t.Optional(
      t.Array(t.UnionEnum(['createdAt=asc', 'createdAt=desc'], { default: undefined })),
    ),
  }),
  listEndUsersResponse200: t.Intersect([
    t.Object({ endUsers: t.Array(EndUserSchema, { description: 'The list of end users.' }) }),
    ListResponseSchema,
  ]),
  createEndUserHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createEndUserBody: t.Object({
    userId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
      }),
    ),
    authenticationMethods: AuthenticationMethodsSchema,
    evmAccount: t.Optional(
      t.Object(
        {
          createSmartAccount: t.Optional(
            t.Boolean({
              example: true,
              description:
                'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
              default: false,
            }),
          ),
          enableSpendPermissions: t.Optional(
            t.Boolean({
              example: true,
              description: 'If true, enables spend permissions for the EVM smart account.',
            }),
          ),
        },
        { description: 'Configuration for creating an EVM account for the end user.' },
      ),
    ),
    solanaAccount: t.Optional(
      t.Object(
        {
          createSmartAccount: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Only false is a valid option since currently smart accounts on Solana are not supported.',
              default: false,
            }),
          ),
        },
        { description: 'Configuration for creating a Solana account for the end user.' },
      ),
    ),
  }),
  validateEndUserAccessTokenBody: t.Object(
    {
      accessToken: t.String({
        example:
          'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
        description: 'The access token in JWT format to verify.',
      }),
    },
    { description: "The request body for a developer to verify an end user's access token." },
  ),
  getEndUserParams: t.Object({ userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }) }),
  lookupEndUserQuery: t.Object({
    email: t.Optional(
      t.String({
        format: 'email',
        pattern: "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}/-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
        maxLength: 254,
        example: 'user@example.com',
        description:
          'An email address. Maximum length 254 characters per [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).',
      }),
    ),
    oauthProvider: t.Optional(
      t.UnionEnum(['google', 'apple', 'x', 'telegram', 'github'], {
        example: 'google',
        description: 'The type of OAuth2 provider.',
        default: undefined,
      }),
    ),
    oauthSubject: t.Optional(t.String()),
    phoneNumber: t.Optional(
      t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '+12055555555',
        description: 'A phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      }),
    ),
    siweAddress: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
    ),
  }),
  lookupEndUserResponse200: t.Object({
    endUsers: t.Array(EndUserSchema, { description: 'The list of end users matching the lookup.' }),
  }),
  addEndUserEvmAccountParams: t.Object({ userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }) }),
  addEndUserEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  addEndUserEvmAccountBody: t.Object({}),
  addEndUserEvmAccountResponse201: t.Object({ evmAccount: EndUserEvmAccountSchema }),
  addEndUserEvmSmartAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
  }),
  addEndUserEvmSmartAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  addEndUserEvmSmartAccountBody: t.Object({
    enableSpendPermissions: t.Optional(
      t.Boolean({
        example: true,
        description: 'If true, enables spend permissions for the EVM smart account.',
        default: false,
      }),
    ),
  }),
  addEndUserEvmSmartAccountResponse201: t.Object({ evmSmartAccount: EndUserEvmSmartAccountSchema }),
  addEndUserSolanaAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
  }),
  addEndUserSolanaAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  addEndUserSolanaAccountBody: t.Object({}),
  addEndUserSolanaAccountResponse201: t.Object({ solanaAccount: EndUserSolanaAccountSchema }),
  importEndUserHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  importEndUserBody: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
    }),
    authenticationMethods: AuthenticationMethodsSchema,
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
    }),
    keyType: t.UnionEnum(['evm', 'solana'], {
      example: 'evm',
      description:
        'The type of key being imported. Determines what type of account will be associated for the end user.',
      default: undefined,
    }),
  }),
  listEvmBorrowProductsQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
    network: t.Optional(
      t.Literal('base', {
        example: 'base',
        description: 'The name of the EVM network that a borrow product is deployed on.',
      }),
    ),
    protocol: t.Optional(
      t.Literal('morpho_blue', {
        example: 'morpho_blue',
        description: 'The lending protocol that operates the borrow product.',
      }),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listEvmBorrowProductsResponse200: t.Intersect([
    t.Object(
      {
        borrowProducts: t.Array(BorrowProductSchema, {
          description:
            'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
        }),
      },
      { description: 'Response containing a list of borrow products.' },
    ),
    ListResponseSchema,
  ]),
  getEvmBorrowProductParams: t.Object({
    borrowProductId: t.String({
      pattern: '^bp_[a-f0-9-]{36}$',
      example: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
      description:
        'The globally unique ID of the borrow product, which is a UUID prefixed with the string `bp_`.',
    }),
  }),
  getEvmBorrowProductQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signEvmTransactionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  signEvmTransactionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signEvmTransactionWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  signEvmTransactionWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    transaction: t.String({
      example: '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
      description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
    }),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  signEvmTransactionWithEndUserAccountResponse200: t.Object({
    signedTransaction: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
    }),
  }),
  sendEvmTransactionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  sendEvmTransactionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  sendEvmTransactionWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  sendEvmTransactionWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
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
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
    transaction: t.String({
      example: '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
      description: 'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
    }),
  }),
  sendEvmTransactionWithEndUserAccountResponse200: t.Object({
    transactionHash: t.String({
      example: '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
      description: 'The hash of the transaction, as a 0x-prefixed hex string.',
    }),
  }),
  sendEvmAssetWithEndUserAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
    asset: t.String({
      minLength: 1,
      maxLength: 42,
      example: 'usd',
      description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
    }),
  }),
  sendEvmAssetWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  sendEvmAssetWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  sendEvmAssetWithEndUserAccountBody: t.Object({
    to: BlockchainAddressSchema,
    amount: t.String({
      minLength: 1,
      maxLength: 32,
      example: '1.50',
      description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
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
        example: true,
        description:
          'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
      }),
    ),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  sendEvmAssetWithEndUserAccountResponse200: t.Object({
    transactionHash: t.Optional(
      t.Union([
        t.String({
          example: '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
          description:
            'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
        }),
        t.Null(),
      ]),
    ),
    userOpHash: t.Optional(
      t.Union([
        t.String({
          example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
          description:
            'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
        }),
        t.Null(),
      ]),
    ),
  }),
  listLendPositionsWithEndUserAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  listLendPositionsWithEndUserAccountQuery: t.Object({
    vaultIds: t.Optional(
      t.Array(
        t.String({
          pattern: '^vault_[a-f0-9-]{36}$',
          example: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
          description:
            'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
        }),
        { minItems: 1, maxItems: 100, uniqueItems: true },
      ),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  listLendPositionsWithEndUserAccountResponse200: t.Intersect([
    t.Object(
      {
        lendPositions: t.Array(LendPositionSchema, {
          description: 'The lend positions on this page. Empty when no matching positions remain.',
        }),
      },
      { description: "The account's non-zero lend positions in project-owned vaults." },
    ),
    ListResponseSchema,
  ]),
  depositToVaultWithEndUserAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  depositToVaultWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  depositToVaultWithEndUserAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  withdrawFromVaultWithEndUserAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  withdrawFromVaultWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  withdrawFromVaultWithEndUserAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  signEvmMessageWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  signEvmMessageWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signEvmMessageWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  signEvmMessageWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    message: t.String({ example: 'Hello, world!', description: 'The message to sign.' }),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  signEvmMessageWithEndUserAccountResponse200: t.Object({
    signature: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The signature of the message, as a 0x-prefixed hex string.',
    }),
  }),
  signEvmTypedDataWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  signEvmTypedDataWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signEvmTypedDataWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  signEvmTypedDataWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
    }),
    typedData: EIP712MessageSchema,
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  signEvmTypedDataWithEndUserAccountResponse200: t.Object({
    signature: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The signature of the typed data, as a 0x-prefixed hex string.',
    }),
  }),
  getDelegationForEndUserParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  getDelegationForEndUserQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  getDelegationForEndUserResponse200: t.Object({
    expiresAt: t.Date({
      example: '2026-02-03T10:35:00Z',
      description: 'The date until which the delegation is valid.',
    }),
  }),
  revokeDelegationForEndUserDeprecatedParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  revokeDelegationForEndUserDeprecatedQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  revokeDelegationForEndUserDeprecatedHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-developer-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  revokeDelegationForEndUserParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  revokeDelegationForEndUserQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  revokeDelegationForEndUserHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-developer-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getDelegationForEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  getDelegationForEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  getDelegationForEndUserAccountResponse200: t.Object({
    expiresAt: t.Date({
      example: '2026-02-03T10:35:00Z',
      description: 'The date until which the delegation is valid.',
    }),
  }),
  createDelegationForEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  createDelegationForEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  createDelegationForEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createDelegationForEndUserAccountBody: t.Object({
    expiresAt: t.Date({
      example: '2026-02-03T10:35:00Z',
      description: 'The date until which the delegation is valid.',
    }),
    walletSecretId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
      description:
        'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
    }),
  }),
  createDelegationForEndUserAccountResponse201: t.Object({
    expiresAt: t.Date({
      example: '2026-02-03T10:35:00Z',
      description: 'The date until which the delegation is valid.',
    }),
  }),
  revokeDelegationForEndUserAccountDeprecatedParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  revokeDelegationForEndUserAccountDeprecatedQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  revokeDelegationForEndUserAccountDeprecatedHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-developer-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  revokeDelegationForEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  revokeDelegationForEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  revokeDelegationForEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-developer-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createEvmEip7702DelegationWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  createEvmEip7702DelegationWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  createEvmEip7702DelegationWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  createEvmEip7702DelegationWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The 0x-prefixed address of the EVM account to delegate.',
    }),
    network: EvmEip7702DelegationNetworkSchema,
    enableSpendPermissions: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
      }),
    ),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  createEvmEip7702DelegationWithEndUserAccountResponse201: t.Object({
    delegationOperationId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description:
        'The unique identifier for the delegation operation. Use this to poll the operation status.',
    }),
  }),
  getUserOperationWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
    userOpHash: t.String({ pattern: '^0x[0-9a-fA-F]{64}$' }),
  }),
  getUserOperationWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  sendUserOperationWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  sendUserOperationWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  sendUserOperationWithEndUserAccountHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-wallet-auth': t.Optional(t.String()),
    'x-developer-auth': t.Optional(t.String()),
  }),
  sendUserOperationWithEndUserAccountBody: t.Object({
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
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
    dataSuffix: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        example: '0xdddddddd62617365617070070080218021802180218021802180218021',
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      }),
    ),
  }),
  listBorrowPositionsWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  listBorrowPositionsWithEndUserAccountQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  listBorrowPositionsWithEndUserAccountResponse200: t.Intersect([
    t.Object(
      {
        borrowPositions: t.Array(BorrowPositionSchema, {
          description: 'The borrow positions held by the smart account.',
        }),
      },
      { description: 'Response containing a list of borrow positions.' },
    ),
    ListResponseSchema,
  ]),
  createBorrowPositionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  createBorrowPositionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  createBorrowPositionWithEndUserAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  adjustBorrowPositionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  adjustBorrowPositionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  adjustBorrowPositionWithEndUserAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  closeBorrowPositionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  closeBorrowPositionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  closeBorrowPositionWithEndUserAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  depositToVaultWithEndUserEvmSmartAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  depositToVaultWithEndUserEvmSmartAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  depositToVaultWithEndUserEvmSmartAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  withdrawFromVaultWithEndUserEvmSmartAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
  }),
  withdrawFromVaultWithEndUserEvmSmartAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  withdrawFromVaultWithEndUserEvmSmartAccountHeaders: t.Object({ 'x-wallet-auth': t.String() }),
  signSolanaMessageWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  signSolanaMessageWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signSolanaMessageWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  signSolanaMessageWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    message: t.String({
      example: 'SGVsbG8sIHdvcmxk',
      description: 'The base64 encoded arbitrary message to sign.',
    }),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  signSolanaMessageWithEndUserAccountResponse200: t.Object({
    signature: t.String({
      example:
        '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
      description: 'The signature of the message, as a base58 encoded string.',
    }),
  }),
  signSolanaTransactionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  signSolanaTransactionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signSolanaTransactionWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  signSolanaTransactionWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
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
    transaction: t.String({
      example:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description: 'The base64 encoded transaction to sign.',
    }),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  signSolanaTransactionWithEndUserAccountResponse200: t.Object({
    signedTransaction: t.String({
      example:
        'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description: 'The base64 encoded signed transaction.',
    }),
  }),
  signSolanaX402PaymentWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  signSolanaX402PaymentWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  signSolanaX402PaymentWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  signSolanaX402PaymentWithEndUserAccountBody: t.Object({
    paymentRequired: X402PaymentRequiredSchema,
    acceptsIndex: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description:
        'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
    }),
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      description: "The base58 encoded address of the end user's Solana account to sign with.",
    }),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
  }),
  signSolanaX402PaymentWithEndUserAccountResponse200: t.Object({
    paymentPayload: X402PaymentPayloadSchema,
  }),
  sendSolanaTransactionWithEndUserAccountParams: t.Object({
    userId: t.String({
      pattern: '^[a-zA-Z0-9-]{1,100}$',
      example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
    }),
  }),
  sendSolanaTransactionWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  sendSolanaTransactionWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  sendSolanaTransactionWithEndUserAccountBody: t.Object({
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      description: 'The base58 encoded address of the Solana account belonging to the end user.',
    }),
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana-devnet',
      description: 'The Solana network to send the transaction to.',
      default: undefined,
    }),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
    transaction: t.String({
      example:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description:
        'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
    }),
    useCdpSponsor: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      }),
    ),
  }),
  sendSolanaTransactionWithEndUserAccountResponse200: t.Object({
    transactionSignature: t.String({
      example:
        '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
      description: 'The base58 encoded transaction signature.',
    }),
  }),
  sendSolanaAssetWithEndUserAccountParams: t.Object({
    userId: t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' }),
    address: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
    asset: t.String({
      minLength: 1,
      maxLength: 42,
      example: 'usd',
      description: 'The symbol of the asset (e.g., eth, usd, usdc, usdt).',
    }),
  }),
  sendSolanaAssetWithEndUserAccountQuery: t.Object({
    projectID: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
      }),
    ),
  }),
  sendSolanaAssetWithEndUserAccountHeaders: t.Object({
    'x-wallet-auth': t.Optional(t.String()),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-developer-auth': t.Optional(t.String()),
  }),
  sendSolanaAssetWithEndUserAccountBody: t.Object({
    to: BlockchainAddressSchema,
    amount: t.String({
      minLength: 1,
      maxLength: 32,
      example: '1.50',
      description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
    }),
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana-devnet',
      description: 'The Solana network to send USDC on.',
      default: undefined,
    }),
    createRecipientAta: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
      }),
    ),
    walletSecretId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]{1,100}$',
        example: 'e051beeb-7163-4527-a5b6-35e301529ff2',
        description:
          'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
      }),
    ),
    useCdpSponsor: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
      }),
    ),
  }),
  sendSolanaAssetWithEndUserAccountResponse200: t.Object({
    transactionSignature: t.String({
      example:
        '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
      description: 'The base58 encoded transaction signature.',
    }),
  }),
  listEvmAccountsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listEvmAccountsResponse200: t.Intersect([
    t.Object({ accounts: t.Array(EvmAccountSchema, { description: 'The list of EVM accounts.' }) }),
    ListResponseSchema,
  ]),
  createEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createEvmAccountBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-wallet',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
      }),
    ),
    accountPolicy: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the account-level policy to apply to the account.',
      }),
    ),
  }),
  getEvmAccountParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  updateEvmAccountParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  updateEvmAccountHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  updateEvmAccountBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-wallet',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
      }),
    ),
    accountPolicy: t.Optional(
      t.String({
        pattern:
          '(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description:
          'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
      }),
    ),
  }),
  getEvmAccountByNameParams: t.Object({ name: t.String() }),
  sendEvmTransactionParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  sendEvmTransactionHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  sendEvmTransactionBody: t.Object({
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
      example: '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
      description: 'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
    }),
  }),
  sendEvmTransactionResponse200: t.Object({
    transactionHash: t.String({
      example: '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
      description: 'The hash of the transaction, as a 0x-prefixed hex string.',
    }),
  }),
  signEvmTransactionParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  signEvmTransactionHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  signEvmTransactionBody: t.Object({
    transaction: t.String({
      example: '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
      description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
    }),
  }),
  signEvmTransactionResponse200: t.Object({
    signedTransaction: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
    }),
  }),
  signEvmHashParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  signEvmHashHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  signEvmHashBody: t.Object({
    hash: t.String({
      example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      description: 'The arbitrary 32 byte hash to sign.',
    }),
  }),
  signEvmHashResponse200: t.Object({
    signature: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The signature of the hash, as a 0x-prefixed hex string.',
    }),
  }),
  signEvmMessageParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  signEvmMessageHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  signEvmMessageBody: t.Object({
    message: t.String({ example: 'Hello, world!', description: 'The message to sign.' }),
  }),
  signEvmMessageResponse200: t.Object({
    signature: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The signature of the message, as a 0x-prefixed hex string.',
    }),
  }),
  signEvmTypedDataParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  signEvmTypedDataHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  signEvmTypedDataResponse200: t.Object({
    signature: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description: 'The signature of the typed data, as a 0x-prefixed hex string.',
    }),
  }),
  createEvmEip7702DelegationParams: t.Object({
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    }),
  }),
  createEvmEip7702DelegationHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createEvmEip7702DelegationBody: t.Object({
    network: EvmEip7702DelegationNetworkSchema,
    enableSpendPermissions: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
      }),
    ),
  }),
  createEvmEip7702DelegationResponse201: t.Object({
    delegationOperationId: t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description:
        'The unique identifier for the delegation operation. Use this to poll the operation status.',
    }),
  }),
  getEvmEip7702DelegationOperationByIdParams: t.Object({
    delegationOperationId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  listEvmSmartAccountsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listEvmSmartAccountsResponse200: t.Intersect([
    t.Object({
      accounts: t.Array(EvmSmartAccountSchema, { description: 'The list of Smart Accounts.' }),
    }),
    ListResponseSchema,
  ]),
  createEvmSmartAccountHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createEvmSmartAccountBody: t.Object({
    owners: t.Array(t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }), {
      example: ['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a'],
      description:
        'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
    }),
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-smart-wallet',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
      }),
    ),
  }),
  getEvmSmartAccountByNameParams: t.Object({ name: t.String() }),
  importEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  importEvmAccountBody: t.Object({
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
    }),
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-wallet',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
      }),
    ),
    accountPolicy: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the account-level policy to apply to the account.',
      }),
    ),
  }),
  exportEvmAccountParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  exportEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  exportEvmAccountBody: t.Object({
    exportEncryptionKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
    }),
  }),
  exportEvmAccountResponse200: t.Object({
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
    }),
  }),
  exportEvmAccountByNameParams: t.Object({ name: t.String() }),
  exportEvmAccountByNameHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  exportEvmAccountByNameBody: t.Object({
    exportEncryptionKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
    }),
  }),
  exportEvmAccountByNameResponse200: t.Object({
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
    }),
  }),
  getEvmSmartAccountParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  updateEvmSmartAccountParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  updateEvmSmartAccountBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-smart-account',
        description:
          "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
      }),
    ),
  }),
  prepareUserOperationParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  prepareUserOperationBody: t.Object({
    network: EvmUserOperationNetworkSchema,
    calls: t.Array(EvmCallSchema, {
      description: 'The list of calls to make from the Smart Account.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
    dataSuffix: t.Optional(
      t.String({
        pattern: '^0x[0-9a-fA-F]+$',
        example: '0xdddddddd62617365617070070080218021802180218021802180218021',
        description:
          'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
      }),
    ),
  }),
  prepareAndSendUserOperationParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  prepareAndSendUserOperationHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    'x-wallet-auth': t.String(),
  }),
  prepareAndSendUserOperationBody: t.Object({
    network: EvmUserOperationNetworkSchema,
    calls: t.Array(EvmCallSchema, {
      description: 'The list of calls to make from the Smart Account.',
    }),
    paymasterUrl: t.Optional(UrlSchema),
    paymasterContext: t.Optional(PaymasterContextSchema),
  }),
  getUserOperationParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
    userOpHash: t.String({ pattern: '^0x[0-9a-fA-F]{64}$' }),
  }),
  sendUserOperationParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
    userOpHash: t.String({ pattern: '^0x[0-9a-fA-F]{64}$' }),
  }),
  sendUserOperationBody: t.Object({
    signature: t.String({
      example:
        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
      description:
        'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
    }),
  }),
  createSpendPermissionParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  createSpendPermissionHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listSpendPermissionsParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  listSpendPermissionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listSpendPermissionsResponse200: t.Intersect([
    t.Object({
      spendPermissions: t.Array(SpendPermissionResponseObjectSchema, {
        description: 'The spend permissions for the smart account.',
      }),
    }),
    ListResponseSchema,
  ]),
  revokeSpendPermissionParams: t.Object({ address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }) }),
  revokeSpendPermissionHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listVaultsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listVaultsResponse200: t.Intersect([
    t.Object(
      {
        vaults: t.Array(VaultSchema, { description: 'The list of vaults created by the project.' }),
      },
      { description: 'Response containing a list of vaults.' },
    ),
    ListResponseSchema,
  ]),
  getVaultParams: t.Object({
    vaultId: t.String({
      pattern: '^vault_[a-f0-9-]{36}$',
      example: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
      description:
        'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
    }),
  }),
  listLendPositionsQuery: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
    vaultIds: t.Optional(
      t.Array(
        t.String({
          pattern: '^vault_[a-f0-9-]{36}$',
          example: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
          description:
            'The globally unique ID of the vault, which is a UUID prefixed with the string `vault_`.',
        }),
        { minItems: 1, maxItems: 100, uniqueItems: true },
      ),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listLendPositionsResponse200: t.Intersect([
    t.Object(
      {
        lendPositions: t.Array(LendPositionSchema, {
          description: 'The lend positions on this page. Empty when no matching positions remain.',
        }),
      },
      {
        description:
          'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
      },
    ),
    ListResponseSchema,
  ]),
  redeemVaultFeesWithEvmAccountParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  redeemVaultFeesWithEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  redeemVaultFeesWithEvmSmartAccountParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  redeemVaultFeesWithEvmSmartAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  depositToVaultWithEvmAccountParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  depositToVaultWithEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  depositToVaultWithEvmSmartAccountParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  depositToVaultWithEvmSmartAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  withdrawFromVaultWithEvmAccountParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  withdrawFromVaultWithEvmAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  withdrawFromVaultWithEvmSmartAccountParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  withdrawFromVaultWithEvmSmartAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  getEvmSwapPriceQuery: t.Object({
    network: t.UnionEnum(['base', 'ethereum', 'arbitrum', 'optimism', 'polygon'], {
      example: 'base',
      description: 'The network on which to perform the swap.',
      default: undefined,
    }),
    toToken: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
      description: 'The 0x-prefixed contract address of the token to receive.',
    }),
    fromToken: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
      description: 'The 0x-prefixed contract address of the token to send.',
    }),
    fromAmount: t.String({
      pattern: '^\\d+$',
      example: '1000000000000000000',
      description:
        'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
    }),
    taker: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0xAc0974bec39a17e36ba4a6b4d238ff944bacb478',
      description:
        'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
    }),
    signerAddress: t.Optional(
      t.String({
        pattern: '^0x[a-fA-F0-9]{40}$',
        example: '0x922f49447d8a07e3bd95bd0d56f35241523fbab8',
        description:
          'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
      }),
    ),
    gasPrice: t.Optional(
      t.String({
        pattern: '^\\d+$',
        example: '1000000000',
        description:
          'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
      }),
    ),
    slippageBps: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 100,
        description:
          'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
        default: 100,
      }),
    ),
  }),
  createEvmSwapQuoteHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createEvmSwapQuoteBody: t.Object({
    network: EvmSwapsNetworkSchema,
    toToken: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
      description: 'The 0x-prefixed contract address of the token to receive.',
    }),
    fromToken: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
      description: 'The 0x-prefixed contract address of the token to send.',
    }),
    fromAmount: t.String({
      pattern: '^\\d+$',
      example: '1000000000000000000',
      description:
        'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
    }),
    taker: t.String({
      pattern: '^0x[a-fA-F0-9]{40}$',
      example: '0xAc0974bec39a17e36ba4a6b4d238ff944bacb478',
      description:
        'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
    }),
    signerAddress: t.Optional(
      t.String({
        pattern: '^0x[a-fA-F0-9]{40}$',
        example: '0x922f49447d8a07e3bd95bd0d56f35241523fbab8',
        description:
          'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
      }),
    ),
    gasPrice: t.Optional(
      t.String({
        pattern: '^\\d+$',
        example: '1000000000',
        description:
          'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
      }),
    ),
    slippageBps: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 100,
        description:
          'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
        default: 100,
      }),
    ),
  }),
  listEvmTokenBalancesParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
    network: t.UnionEnum(['base', 'base-sepolia', 'ethereum', 'arbitrum', 'polygon', 'optimism'], {
      example: 'base',
      description: 'The name of the supported EVM networks in human-readable format.',
      default: undefined,
    }),
  }),
  listEvmTokenBalancesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listEvmTokenBalancesResponse200: t.Intersect([
    t.Object({
      balances: t.Array(TokenBalanceSchema, {
        example: [
          {
            amount: { amount: '1250000000000000000', decimals: 18 },
            token: {
              network: 'base',
              symbol: 'ETH',
              name: 'ether',
              contractAddress: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
            },
          },
          {
            amount: { amount: '123456', decimals: 6 },
            token: {
              network: 'base',
              symbol: 'USDC',
              name: 'USD Coin',
              contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
            },
          },
        ],
        description: 'The list of EVM token balances.',
      }),
    }),
    ListResponseSchema,
  ]),
  requestEvmFaucetBody: t.Object({
    network: t.UnionEnum(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi'], {
      example: 'base-sepolia',
      description: 'The network to request funds from.',
      default: undefined,
    }),
    address: t.String({
      pattern: '^0x[0-9a-fA-F]{40}$',
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description: 'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
    }),
    token: t.UnionEnum(['eth', 'usdc', 'eurc', 'cbbtc'], {
      example: 'eth',
      description: 'The token to request funds for.',
      default: undefined,
    }),
  }),
  requestEvmFaucetResponse200: t.Object({
    transactionHash: t.String({
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
    }),
  }),
  listPoliciesQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
    scope: t.Optional(t.UnionEnum(['project', 'account'], { default: undefined })),
  }),
  listPoliciesResponse200: t.Intersect([
    t.Object({ policies: t.Array(PolicySchema, { description: 'The list of policies.' }) }),
    ListResponseSchema,
  ]),
  createPolicyQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  createPolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createPolicyBody: t.Object({
    scope: t.UnionEnum(['project', 'account'], {
      example: 'project',
      description: 'The scope of the policy.',
      default: undefined,
    }),
    description: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9 ,.]{1,50}$',
        example: 'Default policy',
        description:
          'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
      }),
    ),
    rules: PolicyRulesSchema,
  }),
  simulatePoliciesQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  getPolicyByIdParams: t.Object({
    policyId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  getPolicyByIdQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  updatePolicyParams: t.Object({
    policyId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  updatePolicyQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  updatePolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  updatePolicyBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9 ,.]{1,50}$',
        example: 'Default policy',
        description:
          'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
      }),
    ),
    rules: PolicyRulesSchema,
  }),
  deletePolicyParams: t.Object({
    policyId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  deletePolicyQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  deletePolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  pausePolicyParams: t.Object({
    policyId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  pausePolicyQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  pausePolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  resumePolicyParams: t.Object({
    policyId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  resumePolicyQuery: t.Object({
    groupType: t.Optional(
      t.UnionEnum(['project', 'entity'], {
        description:
          "Whether policy operations use the entity ID or the project ID from the caller's credential.",
        default: 'project',
      }),
    ),
  }),
  resumePolicyHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  listSolanaAccountsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listSolanaAccountsResponse200: t.Intersect([
    t.Object({
      accounts: t.Array(SolanaAccountSchema, { description: 'The list of Solana accounts.' }),
    }),
    ListResponseSchema,
  ]),
  createSolanaAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createSolanaAccountBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-wallet',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
      }),
    ),
    accountPolicy: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The ID of the account-level policy to apply to the account.',
      }),
    ),
  }),
  getSolanaAccountParams: t.Object({
    address: t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
  }),
  updateSolanaAccountParams: t.Object({
    address: t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
  }),
  updateSolanaAccountHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  updateSolanaAccountBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-wallet',
        description:
          "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
      }),
    ),
    accountPolicy: t.Optional(
      t.String({
        pattern:
          '(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description:
          'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
      }),
    ),
  }),
  getSolanaAccountByNameParams: t.Object({ name: t.String() }),
  importSolanaAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  importSolanaAccountBody: t.Object({
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
    }),
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$',
        example: 'my-solana-wallet',
        description:
          "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
      }),
    ),
  }),
  exportSolanaAccountParams: t.Object({
    address: t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
  }),
  exportSolanaAccountHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  exportSolanaAccountBody: t.Object({
    exportEncryptionKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
    }),
  }),
  exportSolanaAccountResponse200: t.Object({
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
    }),
  }),
  exportSolanaAccountByNameParams: t.Object({ name: t.String() }),
  exportSolanaAccountByNameHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  exportSolanaAccountByNameBody: t.Object({
    exportEncryptionKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
    }),
  }),
  exportSolanaAccountByNameResponse200: t.Object({
    encryptedPrivateKey: t.String({
      example: 'U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4=',
      description:
        'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
    }),
  }),
  signSolanaTransactionParams: t.Object({
    address: t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
  }),
  signSolanaTransactionHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  signSolanaTransactionBody: t.Object({
    network: t.Optional(
      t.UnionEnum(['solana', 'solana-devnet'], {
        example: 'solana-devnet',
        description:
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        default: undefined,
      }),
    ),
    transaction: t.String({
      example:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description: 'The base64 encoded transaction to sign.',
    }),
  }),
  signSolanaTransactionResponse200: t.Object({
    signedTransaction: t.String({
      example:
        'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description: 'The base64 encoded signed transaction.',
    }),
  }),
  signSolanaMessageParams: t.Object({
    address: t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
  }),
  signSolanaMessageHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  signSolanaMessageBody: t.Object({
    message: t.String({ example: 'Hello, world!', description: 'The arbitrary message to sign.' }),
    encoding: t.Optional(
      t.UnionEnum(['utf8', 'base64'], {
        example: 'utf8',
        description:
          'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        default: undefined,
      }),
    ),
  }),
  signSolanaMessageResponse200: t.Object({
    signature: t.String({
      example:
        '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
      description: 'The signature of the message, as a base58 encoded string.',
    }),
  }),
  sendSolanaTransactionHeaders: t.Object({
    'x-wallet-auth': t.String(),
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  sendSolanaTransactionBody: t.Object({
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana-devnet',
      description: 'The Solana network to send the transaction to.',
      default: undefined,
    }),
    transaction: t.String({
      example:
        'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
      description:
        'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
    }),
    useCdpSponsor: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
      }),
    ),
  }),
  sendSolanaTransactionResponse200: t.Object({
    transactionSignature: t.String({
      example:
        '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
      description: 'The base58 encoded transaction signature.',
    }),
  }),
  requestSolanaFaucetBody: t.Object({
    address: t.String({
      pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$',
      example: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
      description: 'The address to request funds to, which is a base58-encoded string.',
    }),
    token: t.UnionEnum(['sol', 'usdc', 'cbtusd'], {
      example: 'sol',
      description: 'The token to request funds for.',
      default: undefined,
    }),
  }),
  requestSolanaFaucetResponse200: t.Object({
    transactionSignature: t.String({
      example:
        '4dje1d24iG2FfxwxTJJt8VSTtYXNc6AAuJwngtL97TJSqqPD3pgRZ7uh4szoU6WDrKyFTBgaswkDrCr7BqWjQqqK',
      description: 'The signature identifying the transaction that requested the funds.',
    }),
  }),
  listSolanaTokenBalancesParams: t.Object({
    address: t.String({ pattern: '^[1-9A-HJ-NP-Za-km-z]{32,44}$' }),
    network: t.UnionEnum(['solana', 'solana-devnet'], {
      example: 'solana',
      description: 'The name of the supported Solana networks in human-readable format.',
      default: undefined,
    }),
  }),
  listSolanaTokenBalancesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listSolanaTokenBalancesResponse200: t.Intersect([
    t.Object({
      balances: t.Array(SolanaTokenBalanceSchema, {
        example: [
          {
            amount: { amount: '1250000000', decimals: 9 },
            token: {
              symbol: 'SOL',
              name: 'Solana',
              mintAddress: 'So11111111111111111111111111111111111111111',
            },
          },
          {
            amount: { amount: '123456000', decimals: 6 },
            token: {
              symbol: 'USDC',
              name: 'USD Coin',
              mintAddress: '4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU',
            },
          },
        ],
        description: 'The list of Solana token balances.',
      }),
    }),
    ListResponseSchema,
  ]),
  getSQLGrammarResponse200: t.String({
    example: 'grammar SqlQuery; query: cteClause? unionStatement SEMICOLON? EOF;',
    description: 'The ANTLR4 grammar for the SQL API.',
  }),
  getSQLSchemaQuery: t.Object({
    database: t.Optional(
      t.UnionEnum(['base', 'base_sepolia', 'solana', 'hyperevm'], { default: 'base' }),
    ),
    table: t.Optional(t.String()),
  }),
  listTokensForAccountParams: t.Object({
    network: t.UnionEnum(['base', 'base-sepolia'], { default: undefined }),
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
  }),
  listDataTokenBalancesParams: t.Object({
    address: t.String({ pattern: '^0x[0-9a-fA-F]{40}$' }),
    network: t.UnionEnum(['base', 'base-sepolia', 'ethereum', 'arbitrum', 'polygon', 'optimism'], {
      example: 'base',
      description: 'The name of the supported EVM networks in human-readable format.',
      default: undefined,
    }),
  }),
  listDataTokenBalancesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listDataTokenBalancesResponse200: t.Intersect([
    t.Object({
      balances: t.Array(TokenBalanceSchema, {
        example: [
          {
            amount: { amount: '1250000000000000000', decimals: 18 },
            token: {
              network: 'base',
              symbol: 'ETH',
              name: 'ether',
              contractAddress: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
            },
          },
          {
            amount: { amount: '123456', decimals: 6 },
            token: {
              network: 'base',
              symbol: 'USDC',
              name: 'USD Coin',
              contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
            },
          },
        ],
        description: 'The list of EVM token balances.',
      }),
    }),
    ListResponseSchema,
  ]),
  listWebhookSubscriptionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  getWebhookSubscriptionParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  updateWebhookSubscriptionParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  deleteWebhookSubscriptionParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  listWebhookSubscriptionEventsParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  listWebhookSubscriptionEventsQuery: t.Object({
    eventId: t.Optional(t.String({ format: 'uuid' })),
    minCreatedAt: t.Optional(t.Date()),
    maxCreatedAt: t.Optional(t.Date()),
    eventTypeNames: t.Optional(t.String()),
  }),
  listWebhookSubscriptionMatchesParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  listWebhookSubscriptionMatchesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 50 })),
    pageToken: t.Optional(t.String()),
    eventId: t.Optional(t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' })),
    minCreatedAt: t.Optional(t.Date()),
    maxCreatedAt: t.Optional(t.Date()),
    eventTypes: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['retrying', 'abandoned', 'succeeded', 'failed'], {
        example: 'succeeded',
        description:
          'Current state of the matched event.\n\n- `retrying`: The event is currently being retried. For when the next attempt will occur, see `nextAttemptAt`.\n- `abandoned`: The event was abandoned. This means the subscription was disabled during the retry lifecycle.\n- `succeeded`: The event was successfully delivered to the `target` URL.\n- `failed`: The event delivery failed due to reaching the maximum number of retry attempts or other non-retryable failure such as a subscription misconfiguration.',
        default: undefined,
      }),
    ),
  }),
  getWebhookSubscriptionMatchParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
    matchId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  listWebhookSubscriptionDeliveriesParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
  }),
  listWebhookSubscriptionDeliveriesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 50 })),
    pageToken: t.Optional(t.String()),
    matchId: t.Optional(t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' })),
  }),
  getWebhookSubscriptionDeliveryParams: t.Object({
    subscriptionId: t.String({ format: 'uuid', pattern: '^[a-f0-9\\-]{36}$' }),
    deliveryId: t.String(),
  }),
  verifyX402PaymentBody: t.Object({
    x402Version: X402VersionSchema,
    paymentPayload: X402PaymentPayloadSchema,
    paymentRequirements: X402PaymentRequirementsSchema,
  }),
  verifyX402PaymentResponse200: t.Object({
    isValid: t.Boolean({ example: false, description: 'Indicates whether the payment is valid.' }),
    invalidReason: t.Optional(X402VerifyInvalidReasonSchema),
    invalidMessage: t.Optional(
      t.String({
        example: 'Insufficient funds',
        description: 'The message describing the invalid reason.',
      }),
    ),
    payer: BlockchainAddressSchema,
    extra: t.Optional(
      t.Object(
        {},
        {
          example: {},
          description: 'Optional scheme-specific verify metadata returned by the facilitator.',
        },
      ),
    ),
  }),
  settleX402PaymentBody: t.Object({
    x402Version: X402VersionSchema,
    paymentPayload: X402PaymentPayloadSchema,
    paymentRequirements: X402PaymentRequirementsSchema,
  }),
  settleX402PaymentResponse200: t.Object({
    success: t.Boolean({
      example: false,
      description: 'Indicates whether the payment settlement is successful.',
    }),
    errorReason: t.Optional(X402SettleErrorReasonSchema),
    errorMessage: t.Optional(
      t.String({
        example: 'Insufficient funds',
        description: 'The message describing the error reason.',
      }),
    ),
    payer: BlockchainAddressSchema,
    transaction: t.String({
      pattern: '^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$',
      example: '0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9',
      description:
        'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
    }),
    network: t.String({
      example: 'base',
      description: 'The network where the settlement occurred.',
    }),
    amount: t.Optional(
      t.String({
        example: '1000000',
        description: 'The amount that was settled, in atomic units.',
      }),
    ),
    extra: t.Optional(
      t.Object(
        {},
        {
          example: {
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
          description: 'Optional scheme-specific success metadata returned by the facilitator.',
        },
      ),
    ),
  }),
  supportedX402PaymentKindsResponse200: t.Object({
    kinds: t.Array(X402SupportedPaymentKindSchema, {
      example: [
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
      description: 'The list of supported payment kinds.',
    }),
    extensions: t.Array(t.String(), {
      example: ['bazaar', 'builder-code', 'eip2612GasSponsoring'],
      description: 'The list of supported x402 extensions.',
    }),
    signers: t.Record(t.String(), t.Array(t.String()), {
      example: {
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
      description:
        'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
    }),
  }),
  listX402DiscoveryResourcesQuery: t.Object({
    type: t.Optional(t.String({ example: 'http' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  listX402DiscoveryMerchantQuery: t.Object({
    payTo: t.String({
      minLength: 1,
      maxLength: 128,
      example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      description:
        'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
    }),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  searchX402ResourcesQuery: t.Object({
    query: t.Optional(t.String({ maxLength: 400, example: 'weather forecast' })),
    network: t.Optional(t.String({ example: 'eip155:8453' })),
    asset: t.Optional(t.String({ example: '0x036CbD53842c5426634e7929541eC2318f3dCF7e' })),
    scheme: t.Optional(t.String({ example: 'exact' })),
    payTo: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        description:
          'A blockchain address. Format varies by network (e.g., 0x-prefixed for EVM, base58 for Solana).',
      }),
    ),
    urlSubstring: t.Optional(
      t.String({ minLength: 3, maxLength: 2048, example: 'api.example.com' }),
    ),
    maxUsdPrice: t.Optional(t.String({ example: '1.00' })),
    extensions: t.Optional(t.Array(t.String(), { example: ['bazaar'] })),
    tags: t.Optional(t.Array(t.String(), { maxItems: 5, example: ['weather', 'data'] })),
    bundleSlugs: t.Optional(
      t.Array(t.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', maxLength: 64 }), {
        maxItems: 5,
        example: ['defi-trading', 'onchain-data'],
      }),
    ),
    curatedOnly: t.Optional(t.Boolean({ example: true, default: false })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 20, default: 20 })),
  }),
  getX402BundleParams: t.Object({
    bundleSlug: t.String({
      pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
      maxLength: 64,
      example: 'defi-trading',
    }),
  }),
  initiateOnrampVerificationHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  submitOnrampVerificationParams: t.Object({
    verificationId: t.String({
      pattern: '^onramp_verification_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      example: 'onramp_verification_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description:
        'A unique identifier for an onramp verification record, in the format `onramp_verification_<uuid>`.',
    }),
  }),
  submitOnrampVerificationHeaders: t.Object({
    'x-idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  createOnrampOrderHeaders: t.Object({
    'x-onramp-partner-id': t.Optional(
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      }),
    ),
  }),
  createOnrampOrderBody: t.Object({
    agreementAcceptedAt: t.Optional(
      t.Date({
        example: '2025-04-24T00:00:00Z',
        description:
          'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
      }),
    ),
    destinationAddress: BlockchainAddressSchema,
    destinationNetwork: t.String({
      example: 'base',
      description:
        "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
    }),
    email: t.Optional(
      t.String({
        example: 'test@example.com',
        description:
          'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
      }),
    ),
    isQuote: t.Optional(
      t.Boolean({
        description: 'If true, this API will return a quote without creating any transaction.',
        default: false,
      }),
    ),
    partnerOrderRef: t.Optional(
      t.String({ example: 'order-1234', description: 'Optional partner order reference ID.' }),
    ),
    partnerUserRef: t.String({
      example: 'user-1234',
      description:
        'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
    }),
    paymentAmount: t.Optional(
      t.String({
        example: '100.00',
        description:
          'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
      }),
    ),
    paymentCurrency: t.String({
      example: 'USD',
      description: 'The fiat currency to be converted to crypto.',
    }),
    paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
    phoneNumber: t.Optional(
      t.String({
        example: '+12055555555',
        description:
          'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
      }),
    ),
    phoneNumberVerifiedAt: t.Optional(
      t.Date({
        example: '2025-04-24T00:00:00Z',
        description:
          "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
      }),
    ),
    smsVerificationId: t.Optional(OnrampVerificationIdSchema),
    emailVerificationId: t.Optional(OnrampVerificationIdSchema),
    purchaseAmount: t.Optional(
      t.String({
        example: '10.000000',
        description:
          'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
      }),
    ),
    purchaseCurrency: t.String({
      example: 'USDC',
      description:
        "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
    }),
    clientIp: t.Optional(
      t.String({
        example: '127.0.0.1',
        description: 'The IP address of the end user requesting the onramp transaction.',
      }),
    ),
    domain: t.Optional(
      t.String({
        example: 'pay.coinbase.com',
        description:
          'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
      }),
    ),
    locale: t.Optional(
      t.String({
        pattern: '^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$',
        example: 'es-ES',
        description:
          "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
      }),
    ),
    userAuthToken: t.Optional(OnrampUserAuthTokenSchema),
  }),
  createOnrampOrderResponse201: t.Object({
    order: OnrampOrderSchema,
    paymentLink: t.Optional(OnrampPaymentLinkSchema),
    userAuthToken: t.Optional(OnrampUserAuthTokenSchema),
  }),
  getOnrampOrderByIdParams: t.Object({ orderId: t.String({ pattern: '^[a-f0-9\\-]{36}$' }) }),
  getOnrampOrderByIdResponse200: t.Object({ order: OnrampOrderSchema }),
  createOnrampSessionHeaders: t.Object({
    'x-onramp-partner-id': t.Optional(
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      }),
    ),
  }),
  createOnrampSessionResponse201: t.Object({
    session: OnrampSessionSchema,
    quote: t.Optional(OnrampQuoteSchema),
  }),
  createOnrampMobileChallengeBody: t.Intersect([OnrampSessionRequestSchema, t.Object({})]),
  createOnrampMobileSessionResponse201: t.Object({ session: OnrampSessionSchema }),
  getOnrampUserLimitsBody: t.Object({
    paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
    userId: t.String({
      example: '+12055555555',
      description:
        'The user identifier value. For `phone_number` type, this must be in E.164 format.',
    }),
    userIdType: OnrampUserIdTypeSchema,
  }),
  getOnrampUserLimitsResponse200: t.Object({
    limits: t.Array(OnrampUserLimitSchema, {
      description: 'The list of limits applicable to the user.',
    }),
    limitUpgradeOptions: t.Optional(
      t.Array(OnrampLimitUpgradeOptionSchema, {
        description:
          "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
      }),
    ),
  }),
  listPaymentMethodsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    pageToken: t.Optional(t.String()),
  }),
  listPaymentMethodsResponse200: t.Intersect([
    t.Object({
      paymentMethods: t.Array(PaymentMethodsPaymentMethodSchema, {
        description: 'The list of payment methods.',
      }),
    }),
    ListResponseSchema,
  ]),
  getPaymentMethodParams: t.Object({
    paymentMethodId: t.String({
      pattern: '^paymentMethod_[a-f0-9\\-]{36}$',
      example: 'paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324',
      description:
        'The ID of the Payment Method, which is a UUID prefixed by the string `paymentMethod_`.',
    }),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
