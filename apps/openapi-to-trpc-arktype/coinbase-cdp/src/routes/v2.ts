import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  AccountPolicyIdSchema,
  AccountPolicySchema,
  AccountSchema,
  AccountTokenAddressesResponseSchema,
  AccountTypeSchema,
  AppliedAccountPolicySchema,
  ApprovalIdSchema,
  ApprovalSchema,
  AssetSchema,
  AuthenticationMethodsSchema,
  AuthorizationIdSchema,
  AuthorizationSchema,
  BalanceSchema,
  BalancesSchema,
  BlockchainAddressSchema,
  BorrowPositionSchema,
  BorrowProductIdSchema,
  BorrowProductNetworkSchema,
  BorrowProductProtocolSchema,
  BorrowProductSchema,
  CapabilityNameSchema,
  CaptureIdSchema,
  CaptureSchema,
  CountryCodeSchema,
  CreateAccountRequestSchema,
  CreateCustomerRequestSchema,
  CreateDepositDestinationRequestSchema,
  CreateDisbursementRequestSchema,
  CreateMandateRequestSchema,
  CreateOnrampMobileSessionRequestSchema,
  CreatePaymentSessionRequestSchema,
  CreateSwapQuoteResponseWrapperSchema,
  CreateTopUpLinkRequestSchema,
  CustomerIdSchema,
  CustomerSchema,
  CustomerTypeSchema,
  DepositDestinationIdSchema,
  DepositDestinationSchema,
  DepositDestinationStatusSchema,
  DepositDestinationTypeSchema,
  DepositToVaultWithEvmAccountRequestSchema,
  DepositToVaultWithEvmSmartAccountRequestSchema,
  DepositTravelRuleBeneficiarySchema,
  DepositTravelRuleOriginatorSchema,
  DepositTravelRuleResponseSchema,
  DisbursementIdSchema,
  DisbursementSchema,
  EIP712DomainSchema,
  EIP712MessageSchema,
  EIP712TypesSchema,
  EmailSchema,
  EndUserEvmAccountSchema,
  EndUserEvmSmartAccountSchema,
  EndUserSchema,
  EndUserSolanaAccountSchema,
  EoaVaultDepositRequestSchema,
  EoaVaultDepositResponseSchema,
  EoaVaultRedeemFeesRequestSchema,
  EoaVaultRedeemFeesResponseSchema,
  EoaVaultWithdrawRequestSchema,
  EoaVaultWithdrawResponseSchema,
  EventTypeSchema,
  EvmAccountSchema,
  EvmCallSchema,
  EvmEip7702DelegationNetworkSchema,
  EvmEip7702DelegationOperationSchema,
  EvmSmartAccountSchema,
  EvmSwapsNetworkSchema,
  EvmUserOperationNetworkSchema,
  EvmUserOperationSchema,
  ExternalReferenceIdSchema,
  FromAmountSchema,
  FromTokenSchema,
  GasPriceSchema,
  GetSwapPriceResponseWrapperSchema,
  InitiateOnrampVerificationRequestSchema,
  IosAttestationChallengeSchema,
  IosAttestationRegistrationRequestSchema,
  IosAttestationRegistrationResponseSchema,
  IsIntermediarySchema,
  LendPositionSchema,
  ListEvmTokenBalancesNetworkSchema,
  ListResponseSchema,
  ListSolanaTokenBalancesNetworkSchema,
  MandateIdSchema,
  MandateSchema,
  MandateStatusSchema,
  MetadataSchema,
  OAuth2ProviderTypeSchema,
  OnchainDataQuerySchema,
  OnchainDataResultSchema,
  OnchainDataSchemaResponseSchema,
  OnchainSignedPayloadSchema,
  OnrampLimitUpgradeEmbeddedResponseSchema,
  OnrampLimitUpgradeOptionSchema,
  OnrampLimitUpgradeRequestSchema,
  OnrampMobileChallengeSchema,
  OnrampOrderPaymentMethodTypeIdSchema,
  OnrampOrderSchema,
  OnrampPaymentLinkSchema,
  OnrampQuoteSchema,
  OnrampSessionRequestSchema,
  OnrampSessionSchema,
  OnrampUserAuthTokenSchema,
  OnrampUserIdTypeSchema,
  OnrampUserLimitSchema,
  OnrampVerificationConfirmationSchema,
  OnrampVerificationIdSchema,
  OnrampVerificationInitiationSchema,
  OperationCustomerDisplaySchema,
  PaymasterContextSchema,
  PaymentActionStatusSchema,
  PaymentMethodIdSchema,
  PaymentMethodsPaymentMethodSchema,
  PaymentSessionIdSchema,
  PaymentSessionSchema,
  PaymentSourceNetworkSchema,
  PhoneNumberSchema,
  PolicyGroupTypeSchema,
  PolicyRulesSchema,
  PolicySchema,
  PolicySimulationResultSchema,
  PositiveDecimalSchema,
  RefundIdSchema,
  RefundSchema,
  RefundSourceSchema,
  RequirementsMapSchema,
  RevocationIdSchema,
  RevocationSchema,
  SignerAddressSchema,
  SimulatePoliciesRequestSchema,
  SlippageBpsSchema,
  SmartAccountVaultDepositRequestSchema,
  SmartAccountVaultDepositResponseSchema,
  SmartAccountVaultRedeemFeesRequestSchema,
  SmartAccountVaultRedeemFeesResponseSchema,
  SmartAccountVaultWithdrawRequestSchema,
  SmartAccountVaultWithdrawResponseSchema,
  SolanaAccountSchema,
  SolanaTokenBalanceSchema,
  SpendPermissionNetworkSchema,
  SpendPermissionResponseObjectSchema,
  TakerSchema,
  ToTokenSchema,
  TokenBalanceSchema,
  TopUpLinkSchema,
  TransferRequestSchema,
  TransferSchema,
  TransferStatusSchema,
  UpdateCustomerRequestSchema,
  UrlSchema,
  VaultIdSchema,
  VaultSchema,
  VoidIdSchema,
  VoidSchema,
  WalletAuthorizationOptionsResponseSchema,
  WalletMandateApprovalOptionsResponseSchema,
  WalletMandateRevocationOptionsResponseSchema,
  WebhookDeliveryListResponseSchema,
  WebhookDeliveryResponseSchema,
  WebhookDescriptionSchema,
  WebhookEventListResponseSchema,
  WebhookMatchListResponseSchema,
  WebhookMatchResponseSchema,
  WebhookMatchStatusSchema,
  WebhookMetadataSchema,
  WebhookRequestLabelsSchema,
  WebhookSubscriptionListResponseSchema,
  WebhookSubscriptionRequestSchema,
  WebhookSubscriptionResponseSchema,
  WebhookTargetSchema,
  WithdrawFromVaultWithEvmAccountRequestSchema,
  WithdrawFromVaultWithEvmSmartAccountRequestSchema,
  X402BundleResponseSchema,
  X402BundlesResponseSchema,
  X402DiscoveryMerchantResponseSchema,
  X402DiscoveryResourcesResponseSchema,
  X402McpRequestSchema,
  X402McpResponseSchema,
  X402PaymentPayloadSchema,
  X402PaymentRequiredSchema,
  X402PaymentRequirementsSchema,
  X402SearchResourcesResponseSchema,
  X402SettleErrorReasonSchema,
  X402SupportedPaymentKindSchema,
  X402ValidateRequestSchema,
  X402ValidateResponseSchema,
  X402VerifyInvalidReasonSchema,
  X402VersionSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Accounts: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'owner?': type(
          type('string')
            .and(
              /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
            )
            .describe(
              'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
            ),
        ).array(),
        'type?': AccountTypeSchema,
      }),
    )
    .output(
      type(type({ accounts: type(AccountSchema).array().describe('The list of accounts.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Accounts: t.procedure
    .input(CreateAccountRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountId: t.procedure
    .input(type({ accountId: AccountIdSchema }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdPolicy: t.procedure
    .input(type({ accountId: AccountIdSchema }))
    .output(AppliedAccountPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsAccountIdPolicy: t.procedure
    .input(type({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema }))
    .output(AccountPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AccountsAccountIdPolicy: t.procedure
    .input(type({ accountId: AccountIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalances: t.procedure
    .input(
      type({ accountId: AccountIdSchema, 'pageSize?': 'number.integer', 'pageToken?': 'string' }),
    )
    .output(type(BalancesSchema).and(ListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalancesAsset: t.procedure
    .input(type({ accountId: AccountIdSchema, asset: AssetSchema }))
    .output(BalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string' }))
    .output(
      type(
        type({ customers: type(CustomerSchema).array().describe('The list of customers.') }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(CreateCustomerRequestSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersRequirements: t.procedure
    .input(
      type({
        customerType: CustomerTypeSchema,
        capabilities: type(type(CapabilityNameSchema).array()).and(type('unknown[] >= 1')),
        'countryCode?': CountryCodeSchema,
        'citizenship?': CountryCodeSchema,
      }),
    )
    .output(RequirementsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(type({ customerId: CustomerIdSchema }))
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerId: t.procedure
    .input(type({ customerId: CustomerIdSchema, body: UpdateCustomerRequestSchema }))
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(type({ customerId: CustomerIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinations: t.procedure
    .input(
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          depositDestinations: type(DepositDestinationSchema)
            .array()
            .describe('The list of deposit destinations.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DepositDestinations: t.procedure
    .input(CreateDepositDestinationRequestSchema)
    .output(DepositDestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinationsDepositDestinationId: t.procedure
    .input(type({ depositDestinationId: DepositDestinationIdSchema }))
    .output(DepositDestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Transfers: t.procedure
    .input(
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({ transfers: type(TransferSchema).array().describe('The list of transfers.') }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Transfers: t.procedure
    .input(TransferRequestSchema)
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TransfersTransferId: t.procedure
    .input(type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) }))
    .output(TransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdExecute: t.procedure
    .input(type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) }))
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdTravelRule: t.procedure
    .input(
      type({
        transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/),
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
      }),
    )
    .output(DepositTravelRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessions: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string' }))
    .output(
      type(
        type({
          paymentSessions: type(PaymentSessionSchema)
            .array()
            .describe('The list of payment sessions.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessions: t.procedure
    .input(CreatePaymentSessionRequestSchema)
    .output(PaymentSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionId: t.procedure
    .input(type({ paymentSessionId: PaymentSessionIdSchema }))
    .output(PaymentSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCancel: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'cancellationReason?': type('string').describe(
          'The reason for cancelling the payment session.',
        ),
      }),
    )
    .output(PaymentSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        addresses: type(type(BlockchainAddressSchema).array())
          .and(type('1 <= unknown[] <= 5'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      }),
    )
    .output(WalletAuthorizationOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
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
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402: t.procedure
    .input(type({ paymentSessionId: PaymentSessionIdSchema }))
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'metadata?': MetadataSchema,
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
        ),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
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
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizations: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          authorizations: type(AuthorizationSchema).array().describe('The list of authorizations.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId: t.procedure
    .input(
      type({ paymentSessionId: PaymentSessionIdSchema, authorizationId: AuthorizationIdSchema }),
    )
    .output(AuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCaptures: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(type({ captures: type(CaptureSchema).array().describe('The list of captures.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCaptures: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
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
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureId: t.procedure
    .input(type({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }))
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(type({ voids: type(VoidSchema).array().describe('The list of voids.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'metadata?': MetadataSchema,
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
        ),
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
      }),
    )
    .output(VoidSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoidsVoidId: t.procedure
    .input(type({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }))
    .output(VoidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(type({ refunds: type(RefundSchema).array().describe('The list of refunds.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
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
      }),
    )
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefundsRefundId: t.procedure
    .input(type({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }))
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Mandates: t.procedure
    .input(
      type({
        'address?': BlockchainAddressSchema,
        'network?': PaymentSourceNetworkSchema,
        'status?': MandateStatusSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(type({ mandates: type(MandateSchema).array().describe('The list of mandates.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Mandates: t.procedure
    .input(CreateMandateRequestSchema)
    .output(MandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateId: t.procedure
    .input(type({ mandateId: MandateIdSchema }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdCancel: t.procedure
    .input(
      type({
        mandateId: MandateIdSchema,
        'reason?': type('string').describe(
          'An optional human-readable reason for canceling the mandate.',
        ),
      }),
    )
    .output(MandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocations: t.procedure
    .input(
      type({ mandateId: MandateIdSchema, 'pageSize?': 'number.integer', 'pageToken?': 'string' }),
    )
    .output(
      type(
        type({
          revocations: type(RevocationSchema)
            .array()
            .describe('The list of revocations for the mandate, most recent first.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsRevocationId: t.procedure
    .input(type({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }))
    .output(RevocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdRevocationsWallet: t.procedure
    .input(
      type({
        mandateId: MandateIdSchema,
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
      }),
    )
    .output(RevocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsWalletOptions: t.procedure
    .input(type({ mandateId: MandateIdSchema }))
    .output(WalletMandateRevocationOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovals: t.procedure
    .input(
      type({ mandateId: MandateIdSchema, 'pageSize?': 'number.integer', 'pageToken?': 'string' }),
    )
    .output(
      type(
        type({
          approvals: type(ApprovalSchema)
            .array()
            .describe('The list of approvals for the mandate, most recent first.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsApprovalId: t.procedure
    .input(type({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }))
    .output(ApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdApprovalsWallet: t.procedure
    .input(
      type({
        mandateId: MandateIdSchema,
        optionId: type('string').describe(
          'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
        ),
        signedPayloads: type(OnchainSignedPayloadSchema)
          .array()
          .describe(
            'The processed payloads from the customer, corresponding to the payloads in the selected option.',
          ),
        'metadata?': MetadataSchema,
      }),
    )
    .output(ApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsWalletOptions: t.procedure
    .input(
      type({
        mandateId: MandateIdSchema,
        addresses: type(type(BlockchainAddressSchema).array())
          .and(type('1 <= unknown[] <= 5'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      }),
    )
    .output(WalletMandateApprovalOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AcceptanceTopUpLinks: t.procedure
    .input(CreateTopUpLinkRequestSchema)
    .output(TopUpLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disbursements: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'status?': PaymentActionStatusSchema,
        'sourceAccountId?': 'string',
        'externalReferenceId?': 'string',
      }),
    )
    .output(
      type(
        type({
          disbursements: type(DisbursementSchema).array().describe('The list of disbursements.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Disbursements: t.procedure
    .input(CreateDisbursementRequestSchema)
    .output(DisbursementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisbursementsDisbursementId: t.procedure
    .input(type({ disbursementId: DisbursementIdSchema }))
    .output(DisbursementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsers: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= 1 & number.integer <= 100',
        'pageToken?': 'string',
        'sort?': type("'createdAt=asc' | 'createdAt=desc'").array(),
      }),
    )
    .output(
      type(type({ endUsers: type(EndUserSchema).array().describe('The list of end users.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsers: t.procedure
    .input(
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
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersAuthValidateToken: t.procedure
    .input(
      type({
        accessToken: type('string').describe('The access token in JWT format to verify.'),
      }).describe("The request body for a developer to verify an end user's access token."),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersUserId: t.procedure
    .input(type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) }))
    .output(EndUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersLookup: t.procedure
    .input(
      type({
        'email?': EmailSchema,
        'oauthProvider?': OAuth2ProviderTypeSchema,
        'oauthSubject?': 'string',
        'phoneNumber?': PhoneNumberSchema,
        'siweAddress?': BlockchainAddressSchema,
      }),
    )
    .output(
      type({
        endUsers: type(EndUserSchema)
          .array()
          .describe('The list of end users matching the lookup.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvm: t.procedure
    .input(type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/), body: type({}) }))
    .output(type({ evmAccount: EndUserEvmAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvmSmartAccount: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'enableSpendPermissions?': type('boolean').describe(
          'If true, enables spend permissions for the EVM smart account.',
        ),
      }),
    )
    .output(type({ evmSmartAccount: EndUserEvmSmartAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdSolana: t.procedure
    .input(type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/), body: type({}) }))
    .output(type({ solanaAccount: EndUserSolanaAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersImport: t.procedure
    .input(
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
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProducts: t.procedure
    .input(
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'network?': BorrowProductNetworkSchema,
        'protocol?': BorrowProductProtocolSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          borrowProducts: type(BorrowProductSchema)
            .array()
            .describe(
              'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
            ),
        }).describe('Response containing a list of borrow products.'),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId: t.procedure
    .input(
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        borrowProductId: BorrowProductIdSchema,
      }),
    )
    .output(BorrowProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        signedTransaction: type('string').describe(
          'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        transactionHash: type('string').describe(
          'The hash of the transaction, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        'transactionHash?': type('string | null').describe(
          'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
        ),
        'userOpHash?': type('string | null').describe(
          'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'vaultIds?': type(type(VaultIdSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type(
        type({
          lendPositions: type(LendPositionSchema)
            .array()
            .describe('The lend positions on this page. Empty when no matching positions remain.'),
        }).describe("The account's non-zero lend positions in project-owned vaults."),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        body: EoaVaultDepositRequestSchema,
      }),
    )
    .output(EoaVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        body: EoaVaultWithdrawRequestSchema,
      }),
    )
    .output(EoaVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the typed data, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
        walletSecretId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        delegationOperationId: type('string.uuid').describe(
          'The unique identifier for the delegation operation. Use this to poll the operation status.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type(
        type({
          borrowPositions: type(BorrowPositionSchema)
            .array()
            .describe('The borrow positions held by the smart account.'),
        }).describe('Response containing a list of borrow positions.'),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        body: SmartAccountVaultDepositRequestSchema,
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        body: SmartAccountVaultWithdrawRequestSchema,
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a base58 encoded string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        signedTransaction: type('string').describe('The base64 encoded signed transaction.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        paymentPayload: X402PaymentPayloadSchema.describe(
          'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset: t.procedure
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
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
    )
    .output(
      type({
        transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccounts: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string' }))
    .output(
      type(
        type({ accounts: type(EvmAccountSchema).array().describe('The list of EVM accounts.') }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccounts: t.procedure
    .input(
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
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsAddress: t.procedure
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EvmAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmAccountsAddress: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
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
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsByNameName: t.procedure
    .input(type({ name: 'string' }))
    .output(EvmAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSendTransaction: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: type(
          "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
        ).describe('The network to send the transaction to.'),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .output(
      type({
        transactionHash: type('string').describe(
          'The hash of the transaction, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTransaction: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .output(
      type({
        signedTransaction: type('string').describe(
          'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSign: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        hash: type('string').describe('The arbitrary 32 byte hash to sign.'),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the hash, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignMessage: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        message: type('string').describe('The message to sign.'),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTypedData: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        domain: EIP712DomainSchema,
        types: EIP712TypesSchema,
        primaryType: type('string').describe(
          'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
        ),
        message: type({}).describe(
          'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
        ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the typed data, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressEip7702Delegation: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: EvmEip7702DelegationNetworkSchema,
        'enableSpendPermissions?': type('boolean').describe(
          'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
        ),
      }),
    )
    .output(
      type({
        delegationOperationId: type('string.uuid').describe(
          'The unique identifier for the delegation operation. Use this to poll the operation status.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmEip7702DelegationOperationsDelegationOperationId: t.procedure
    .input(type({ delegationOperationId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) }))
    .output(EvmEip7702DelegationOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccounts: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string' }))
    .output(
      type(
        type({
          accounts: type(EvmSmartAccountSchema).array().describe('The list of Smart Accounts.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccounts: t.procedure
    .input(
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
    )
    .output(EvmSmartAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsByNameName: t.procedure
    .input(type({ name: 'string' }))
    .output(EvmSmartAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsImport: t.procedure
    .input(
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
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressExport: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsExportByNameName: t.procedure
    .input(
      type({
        name: 'string',
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddress: t.procedure
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EvmSmartAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmSmartAccountsAddress: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
          ),
      }),
    )
    .output(EvmSmartAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperations: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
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
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: EvmUserOperationNetworkSchema,
        calls: type(EvmCallSchema)
          .array()
          .describe('The list of calls to make from the Smart Account.'),
        'paymasterUrl?': UrlSchema.describe(
          'The URL of the paymaster to use for the user operation.',
        ),
        'paymasterContext?': PaymasterContextSchema,
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
      }),
    )
    .output(EvmUserOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
        signature: type('string').describe(
          'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissions: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: SpendPermissionNetworkSchema,
        spender: type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe(
            "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
          ),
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
        start: type('string').describe(
          'The start time for this spend permission, in Unix seconds.',
        ),
        end: type('string').describe(
          'The expiration time for this spend permission, in Unix seconds.',
        ),
        'salt?': type('string').describe(
          'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
        ),
        'extraData?': type('string').describe('Arbitrary data to include in the permission.'),
        'paymasterUrl?': UrlSchema.describe('The paymaster URL of the spend permission.'),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressSpendPermissionsList: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          spendPermissions: type(SpendPermissionResponseObjectSchema)
            .array()
            .describe('The spend permissions for the smart account.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissionsRevoke: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: SpendPermissionNetworkSchema,
        permissionHash: type('string').describe('The hash of the spend permission to revoke.'),
        'paymasterUrl?': UrlSchema.describe('The paymaster URL of the spend permission.'),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaults: t.procedure
    .input(
      type({ 'pageSize?': 'number.integer >= 1 & number.integer <= 1000', 'pageToken?': 'string' }),
    )
    .output(
      type(
        type({
          vaults: type(VaultSchema).array().describe('The list of vaults created by the project.'),
        }).describe('Response containing a list of vaults.'),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaultsVaultId: t.procedure
    .input(type({ vaultId: VaultIdSchema }))
    .output(VaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendPositions: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'vaultIds?': type(type(VaultIdSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          lendPositions: type(LendPositionSchema)
            .array()
            .describe('The lend positions on this page. Empty when no matching positions remain.'),
        }).describe(
          'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
        ),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendRedeemFees: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        body: EoaVaultRedeemFeesRequestSchema,
      }),
    )
    .output(EoaVaultRedeemFeesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendRedeemFees: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        body: SmartAccountVaultRedeemFeesRequestSchema,
      }),
    )
    .output(SmartAccountVaultRedeemFeesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendDeposit: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        body: DepositToVaultWithEvmAccountRequestSchema,
      }),
    )
    .output(EoaVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        body: DepositToVaultWithEvmSmartAccountRequestSchema,
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendWithdraw: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        body: WithdrawFromVaultWithEvmAccountRequestSchema,
      }),
    )
    .output(EoaVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        body: WithdrawFromVaultWithEvmSmartAccountRequestSchema,
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSwapsQuote: t.procedure
    .input(
      type({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        'signerAddress?': SignerAddressSchema,
        'gasPrice?': GasPriceSchema,
        'slippageBps?': SlippageBpsSchema,
      }),
    )
    .output(GetSwapPriceResponseWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSwaps: t.procedure
    .input(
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
    )
    .output(CreateSwapQuoteResponseWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmTokenBalancesNetworkAddress: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          balances: type(TokenBalanceSchema).array().describe('The list of EVM token balances.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmFaucet: t.procedure
    .input(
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
    )
    .output(
      type({
        transactionHash: type('string').describe(
          'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePolicies: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'scope?': "'project' | 'account'",
      }),
    )
    .output(
      type(type({ policies: type(PolicySchema).array().describe('The list of policies.') })).and(
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePolicies: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        scope: type("'project' | 'account'").describe('The scope of the policy.'),
        'description?': type('string')
          .and(/^[A-Za-z0-9 ,.]{1,50}$/)
          .describe(
            'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
          ),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEngineSimulate: t.procedure
    .input(type({ 'groupType?': PolicyGroupTypeSchema, body: SimulatePoliciesRequestSchema }))
    .output(PolicySimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'description?': type('string')
          .and(/^[A-Za-z0-9 ,.]{1,50}$/)
          .describe(
            'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
          ),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdPause: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'resumeAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdResume: t.procedure
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccounts: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string' }))
    .output(
      type(
        type({
          accounts: type(SolanaAccountSchema).array().describe('The list of Solana accounts.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccounts: t.procedure
    .input(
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
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsAddress: t.procedure
    .input(type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) }))
    .output(SolanaAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2SolanaAccountsAddress: t.procedure
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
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
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsByNameName: t.procedure
    .input(type({ name: 'string' }))
    .output(SolanaAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsImport: t.procedure
    .input(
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
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressExport: t.procedure
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsExportByNameName: t.procedure
    .input(
      type({
        name: 'string',
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignTransaction: t.procedure
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        'network?': type("'solana' | 'solana-devnet'").describe(
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        ),
        transaction: type('string').describe('The base64 encoded transaction to sign.'),
      }),
    )
    .output(
      type({
        signedTransaction: type('string').describe('The base64 encoded signed transaction.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignMessage: t.procedure
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        message: type('string').describe('The arbitrary message to sign.'),
        'encoding?': type("'utf8' | 'base64'").describe(
          'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a base58 encoded string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsSendTransaction: t.procedure
    .input(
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
    )
    .output(
      type({
        transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaFaucet: t.procedure
    .input(
      type({
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The address to request funds to, which is a base58-encoded string.'),
        token: type("'sol' | 'usdc' | 'cbtusd'").describe('The token to request funds for.'),
      }),
    )
    .output(
      type({
        transactionSignature: type('string').describe(
          'The signature identifying the transaction that requested the funds.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaTokenBalancesNetworkAddress: t.procedure
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        network: ListSolanaTokenBalancesNetworkSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          balances: type(SolanaTokenBalanceSchema)
            .array()
            .describe('The list of Solana token balances.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DataQueryRun: t.procedure
    .input(OnchainDataQuerySchema)
    .output(OnchainDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQueryGrammar: t.procedure
    .output(type('string').describe('The ANTLR4 grammar for the SQL API.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQuerySchema: t.procedure
    .input(
      type({ 'database?': "'base' | 'base_sepolia' | 'solana' | 'hyperevm'", 'table?': 'string' }),
    )
    .output(OnchainDataSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenOwnershipNetworkAddress: t.procedure
    .input(
      type({
        network: "'base' | 'base-sepolia'",
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    )
    .output(AccountTokenAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenBalancesNetworkAddress: t.procedure
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(
      type(
        type({
          balances: type(TokenBalanceSchema).array().describe('The list of EVM token balances.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptions: t.procedure
    .input(
      type({ 'pageSize?': 'number.integer >= 1 & number.integer <= 100', 'pageToken?': 'string' }),
    )
    .output(WebhookSubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DataWebhooksSubscriptions: t.procedure
    .input(WebhookSubscriptionRequestSchema)
    .output(WebhookSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) }))
    .output(WebhookSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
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
      }),
    )
    .output(WebhookSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdEvents: t.procedure
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'eventId?': 'string.uuid',
        'minCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTypeNames?': 'string',
      }),
    )
    .output(WebhookEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatches: t.procedure
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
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
    )
    .output(WebhookMatchListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId: t.procedure
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        matchId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      }),
    )
    .output(WebhookMatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries: t.procedure
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'pageToken?': 'string',
        'matchId?': type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      }),
    )
    .output(WebhookDeliveryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId: t.procedure
    .input(
      type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/), deliveryId: 'string' }),
    )
    .output(WebhookDeliveryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Verify: t.procedure
    .input(
      type({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      type({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Settle: t.procedure
    .input(
      type({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      type({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402Supported: t.procedure
    .output(
      type({
        kinds: type(X402SupportedPaymentKindSchema)
          .array()
          .describe('The list of supported payment kinds.'),
        extensions: type('string[]').describe('The list of supported x402 extensions.'),
        signers: type({ '[string]': 'string[]' }).describe(
          'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryResources: t.procedure
    .input(type({ 'type?': 'string', 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(X402DiscoveryResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryMerchant: t.procedure
    .input(
      type({
        payTo: BlockchainAddressSchema,
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(X402DiscoveryMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoverySearch: t.procedure
    .input(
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
        'extensions?': 'string[]',
        'tags?': type('string[]').and(type('unknown[] <= 5')),
        'bundleSlugs?': type(
          type(
            type('string')
              .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
          ).array(),
        ).and(type('unknown[] <= 5')),
        'curatedOnly?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 20',
      }),
    )
    .output(X402SearchResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402DiscoveryMcp: t.procedure
    .input(X402McpRequestSchema)
    .output(X402McpResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryBundles: t.procedure.output(X402BundlesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2X402DiscoveryBundlesBundleSlug: t.procedure
    .input(
      type({
        bundleSlug: type('string')
          .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(X402BundleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Validate: t.procedure
    .input(X402ValidateRequestSchema)
    .output(X402ValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampVerifications: t.procedure
    .input(InitiateOnrampVerificationRequestSchema)
    .output(OnrampVerificationInitiationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampVerificationsVerificationIdSubmit: t.procedure
    .input(
      type({
        verificationId: OnrampVerificationIdSchema,
        otpCode: type('string')
          .and(/^\d{6}$/)
          .describe('The 6-digit OTP code the user received.'),
      }),
    )
    .output(OnrampVerificationConfirmationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampOrders: t.procedure
    .input(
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
    )
    .output(
      type({
        order: OnrampOrderSchema,
        'paymentLink?': OnrampPaymentLinkSchema,
        'userAuthToken?': OnrampUserAuthTokenSchema.describe(
          'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OnrampOrdersOrderId: t.procedure
    .input(type({ orderId: type('string').and(/^[a-f0-9\-]{36}$/) }))
    .output(type({ order: OnrampOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampSessions: t.procedure
    .input(OnrampSessionRequestSchema)
    .output(type({ session: OnrampSessionSchema, 'quote?': OnrampQuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessionsChallenges: t.procedure
    .input(type(OnrampSessionRequestSchema).and(type({ redirectUrl: 'unknown' })))
    .output(OnrampMobileChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessions: t.procedure
    .input(CreateOnrampMobileSessionRequestSchema)
    .output(type({ session: OnrampSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileAttestationChallenges: t.procedure
    .output(IosAttestationChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileAttestationRegistrations: t.procedure
    .input(IosAttestationRegistrationRequestSchema)
    .output(IosAttestationRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampLimits: t.procedure
    .input(
      type({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: type('string').describe(
          'The user identifier value. For `phone_number` type, this must be in E.164 format.',
        ),
        userIdType: OnrampUserIdTypeSchema,
      }),
    )
    .output(
      type({
        limits: type(OnrampUserLimitSchema)
          .array()
          .describe('The list of limits applicable to the user.'),
        'limitUpgradeOptions?': type(OnrampLimitUpgradeOptionSchema)
          .array()
          .describe(
            "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampLimitsUpgrade: t.procedure
    .input(OnrampLimitUpgradeRequestSchema)
    .output(OnrampLimitUpgradeEmbeddedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethods: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string' }))
    .output(
      type(
        type({
          paymentMethods: type(PaymentMethodsPaymentMethodSchema)
            .array()
            .describe('The list of payment methods.'),
        }),
      ).and(ListResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethodsPaymentMethodId: t.procedure
    .input(type({ paymentMethodId: PaymentMethodIdSchema }))
    .output(PaymentMethodsPaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
