import { Elysia, t } from 'elysia'
import {
  AcceptanceDisbursementFailedEventSchema,
  AcceptanceDisbursementPendingEventSchema,
  AcceptanceDisbursementSucceededEventSchema,
  AcceptanceMandateApprovalFailedEventSchema,
  AcceptanceMandateApprovalInitiatedEventSchema,
  AcceptanceMandateApprovalSucceededEventSchema,
  AcceptanceMandateCanceledEventSchema,
  AcceptanceMandateCreatedEventSchema,
  AcceptanceMandateRevocationFailedEventSchema,
  AcceptanceMandateRevocationInitiatedEventSchema,
  AcceptanceMandateRevocationSucceededEventSchema,
  AcceptancePaymentSessionAuthorizationFailedEventSchema,
  AcceptancePaymentSessionAuthorizationPendingEventSchema,
  AcceptancePaymentSessionAuthorizationSucceededEventSchema,
  AcceptancePaymentSessionCanceledEventSchema,
  AcceptancePaymentSessionCaptureFailedEventSchema,
  AcceptancePaymentSessionCapturePendingEventSchema,
  AcceptancePaymentSessionCaptureSucceededEventSchema,
  AcceptancePaymentSessionCreatedEventSchema,
  AcceptancePaymentSessionRefundFailedEventSchema,
  AcceptancePaymentSessionRefundPendingEventSchema,
  AcceptancePaymentSessionRefundSucceededEventSchema,
  AcceptancePaymentSessionVoidFailedEventSchema,
  AcceptancePaymentSessionVoidPendingEventSchema,
  AcceptancePaymentSessionVoidSucceededEventSchema,
  AcceptanceTopUpLinkCreatedEventSchema,
  AcceptanceTopUpLinkFundsAddedEventSchema,
  AccountIdSchema,
  AchDepositSourceSchema,
  ApprovalSchema,
  ApprovalIdSchema,
  ApprovalStatusSchema,
  AssetSchema,
  AuthorizationIdSchema,
  BlockchainAddressSchema,
  CapabilityNameSchema,
  CapabilityStatusSchema,
  CaptureIdSchema,
  CustomerDisplaySchema,
  CustomerIdSchema,
  CustomerReferenceCodeSchema,
  CustomersCapabilityChangedEventSchema,
  CustomersCustomerDeletedEventSchema,
  CustomersEventBaseSchema,
  CustomersRequirementChangedEventSchema,
  DepositDestinationIdSchema,
  DepositDestinationReferenceSchema,
  DestinationTagSchema,
  DisbursementSchema,
  DisbursementCoinbaseTargetSchema,
  DisbursementEventBaseSchema,
  DisbursementIdSchema,
  DisbursementSourceSchema,
  DisbursementTargetSchema,
  DisbursementWalletTargetSchema,
  EmailSchema,
  EmailAddressSchema,
  EmailInstrumentSchema,
  ExternalReferenceIdSchema,
  FedwireDepositSourceSchema,
  HealthMaintenanceCanceledEventSchema,
  HealthMaintenanceCompletedEventSchema,
  HealthMaintenanceScheduledEventSchema,
  HealthMaintenanceStartedEventSchema,
  HealthOperationSchema,
  HealthServiceSchema,
  HealthStatusSchema,
  HealthStatusUpdatedEventSchema,
  HealthStatusValueSchema,
  HttpsUrlSchema,
  MaintenanceEventBaseSchema,
  MaintenanceStatusSchema,
  MaintenanceWindowSchema,
  MandateSchema,
  MandateCustomerDisplaySchema,
  MandateEventBaseSchema,
  MandateEventDataSchema,
  MandateIdSchema,
  MandatePolicySchema,
  MandatePolicyPeriodSchema,
  MandatePolicyPeriodCapSchema,
  MandateSourceSchema,
  MandateSourceWalletSchema,
  MandateStatusSchema,
  MetadataSchema,
  MoneyAmountSchema,
  NetworkSchema,
  OfframpTransactionCreatedEventSchema,
  OfframpTransactionFailedEventSchema,
  OfframpTransactionPayloadSchema,
  OfframpTransactionSuccessEventSchema,
  OfframpTransactionUpdatedEventSchema,
  OnchainActivityDetectedEventSchema,
  OnchainActivityEventDataSchema,
  OnchainActivityEventParametersSchema,
  OnchainAddressSchema,
  OnchainTransactionSchema,
  OnrampOrderPayloadSchema,
  OnrampTransactionCreatedEventSchema,
  OnrampTransactionEventSchema,
  OnrampTransactionFailedEventSchema,
  OnrampTransactionPayloadSchema,
  OnrampTransactionSuccessEventSchema,
  OnrampTransactionUpdatedEventSchema,
  OperationCustomerDisplaySchema,
  OrderFeeSchema,
  PaymentActionStatusSchema,
  PaymentErrorSchema,
  PaymentExpiriesSchema,
  PaymentMethodSchema,
  PaymentMethodIdSchema,
  PaymentNetworkSchema,
  PaymentRedirectSchema,
  PaymentSessionBalancesSchema,
  PaymentSessionEventBaseSchema,
  PaymentSessionEventDataSchema,
  PaymentSessionIdSchema,
  PaymentSessionSourceSchema,
  PaymentSessionStatusSchema,
  PaymentSessionSummarySchema,
  PaymentSessionTargetSchema,
  PaymentSourceCoinbaseSchema,
  PaymentSourceNetworkSchema,
  PaymentSourceWalletSchema,
  PaymentTargetNetworkSchema,
  PaymentTargetWalletSchema,
  PaymentsDepositDestinationsActivatedEventSchema,
  PaymentsDepositDestinationsDeactivatedEventSchema,
  PaymentsDepositDestinationsEventBaseSchema,
  PaymentsDepositDestinationsEventDataSchema,
  PaymentsDepositDestinationsInitiatedEventSchema,
  PaymentsTransfersCompletedEventSchema,
  PaymentsTransfersEventBaseSchema,
  PaymentsTransfersExpiredEventSchema,
  PaymentsTransfersFailedEventSchema,
  PaymentsTransfersProcessingEventSchema,
  PaymentsTransfersQuotedEventSchema,
  PaymentsTransfersTravelRuleCompletedEventSchema,
  PaymentsTransfersTravelRuleIncompleteEventSchema,
  PositiveDecimalSchema,
  RefundIdSchema,
  RequirementFieldNameSchema,
  RevocationSchema,
  RevocationIdSchema,
  RevocationStatusSchema,
  TopUpCustomerDisplaySchema,
  TopUpLinkSchema,
  TopUpLinkAmountSchema,
  TopUpLinkAssetSchema,
  TopUpLinkCreatedEventDataSchema,
  TopUpLinkEventBaseSchema,
  TopUpLinkFundsAddedEventDataSchema,
  TopUpLinkIdSchema,
  TransferSchema,
  TransferDetailsSchema,
  TransferEstimateSchema,
  TransferExchangeRateSchema,
  TransferFailureCodeSchema,
  TransferFailureDetailsSchema,
  TransferFeeSchema,
  TransferFeesSchema,
  TransferSourceSchema,
  TransferStatusSchema,
  TransferTargetSchema,
  TravelRuleStatusSchema,
  UrlSchema,
  VoidIdSchema,
  WalletActivityDetectedEventSchema,
  WalletActivityEventBaseSchema,
  WalletActivityMultiEventSchema,
  WalletApiKeyEventPayloadSchema,
  WalletDelegatedEventPayloadSchema,
  WalletDelegationCreatedEventSchema,
  WalletDelegationRevokedEventSchema,
  WalletEvmSigningPayloadSchema,
  WalletEvmTransactionBroadcastPayloadSchema,
  WalletEvmTransactionConfirmedPayloadSchema,
  WalletEvmTransactionCreatedPayloadSchema,
  WalletEvmTransactionFailedPayloadSchema,
  WalletHashSignedEventSchema,
  WalletMessageSignedEventSchema,
  WalletSolanaSigningPayloadSchema,
  WalletSolanaTransactionBroadcastPayloadSchema,
  WalletSolanaTransactionConfirmedPayloadSchema,
  WalletSolanaTransactionCreatedPayloadSchema,
  WalletSolanaTransactionFailedPayloadSchema,
  WalletTransactionBroadcastEventSchema,
  WalletTransactionConfirmedEventSchema,
  WalletTransactionCreatedEventSchema,
  WalletTransactionFailedEventSchema,
  WalletTransactionPendingEventSchema,
  WalletTransactionPendingPayloadSchema,
  WalletTransactionReplacedEventSchema,
  WalletTransactionReplacedPayloadSchema,
  WalletTransactionSignedEventSchema,
  WalletTypedDataSignedEventSchema,
  WalletUserEventPayloadSchema,
  TransfersAccountSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AcceptanceDisbursementFailedEvent: AcceptanceDisbursementFailedEventSchema,
    AcceptanceDisbursementPendingEvent: AcceptanceDisbursementPendingEventSchema,
    AcceptanceDisbursementSucceededEvent: AcceptanceDisbursementSucceededEventSchema,
    AcceptanceMandateApprovalFailedEvent: AcceptanceMandateApprovalFailedEventSchema,
    AcceptanceMandateApprovalInitiatedEvent: AcceptanceMandateApprovalInitiatedEventSchema,
    AcceptanceMandateApprovalSucceededEvent: AcceptanceMandateApprovalSucceededEventSchema,
    AcceptanceMandateCanceledEvent: AcceptanceMandateCanceledEventSchema,
    AcceptanceMandateCreatedEvent: AcceptanceMandateCreatedEventSchema,
    AcceptanceMandateRevocationFailedEvent: AcceptanceMandateRevocationFailedEventSchema,
    AcceptanceMandateRevocationInitiatedEvent: AcceptanceMandateRevocationInitiatedEventSchema,
    AcceptanceMandateRevocationSucceededEvent: AcceptanceMandateRevocationSucceededEventSchema,
    AcceptancePaymentSessionAuthorizationFailedEvent:
      AcceptancePaymentSessionAuthorizationFailedEventSchema,
    AcceptancePaymentSessionAuthorizationPendingEvent:
      AcceptancePaymentSessionAuthorizationPendingEventSchema,
    AcceptancePaymentSessionAuthorizationSucceededEvent:
      AcceptancePaymentSessionAuthorizationSucceededEventSchema,
    AcceptancePaymentSessionCanceledEvent: AcceptancePaymentSessionCanceledEventSchema,
    AcceptancePaymentSessionCaptureFailedEvent: AcceptancePaymentSessionCaptureFailedEventSchema,
    AcceptancePaymentSessionCapturePendingEvent: AcceptancePaymentSessionCapturePendingEventSchema,
    AcceptancePaymentSessionCaptureSucceededEvent:
      AcceptancePaymentSessionCaptureSucceededEventSchema,
    AcceptancePaymentSessionCreatedEvent: AcceptancePaymentSessionCreatedEventSchema,
    AcceptancePaymentSessionRefundFailedEvent: AcceptancePaymentSessionRefundFailedEventSchema,
    AcceptancePaymentSessionRefundPendingEvent: AcceptancePaymentSessionRefundPendingEventSchema,
    AcceptancePaymentSessionRefundSucceededEvent:
      AcceptancePaymentSessionRefundSucceededEventSchema,
    AcceptancePaymentSessionVoidFailedEvent: AcceptancePaymentSessionVoidFailedEventSchema,
    AcceptancePaymentSessionVoidPendingEvent: AcceptancePaymentSessionVoidPendingEventSchema,
    AcceptancePaymentSessionVoidSucceededEvent: AcceptancePaymentSessionVoidSucceededEventSchema,
    AcceptanceTopUpLinkCreatedEvent: AcceptanceTopUpLinkCreatedEventSchema,
    AcceptanceTopUpLinkFundsAddedEvent: AcceptanceTopUpLinkFundsAddedEventSchema,
    AccountId: AccountIdSchema,
    AchDepositSource: AchDepositSourceSchema,
    Approval: ApprovalSchema,
    ApprovalId: ApprovalIdSchema,
    ApprovalStatus: ApprovalStatusSchema,
    Asset: AssetSchema,
    AuthorizationId: AuthorizationIdSchema,
    BlockchainAddress: BlockchainAddressSchema,
    CapabilityName: CapabilityNameSchema,
    CapabilityStatus: CapabilityStatusSchema,
    CaptureId: CaptureIdSchema,
    CustomerDisplay: CustomerDisplaySchema,
    CustomerId: CustomerIdSchema,
    CustomerReferenceCode: CustomerReferenceCodeSchema,
    CustomersCapabilityChangedEvent: CustomersCapabilityChangedEventSchema,
    CustomersCustomerDeletedEvent: CustomersCustomerDeletedEventSchema,
    CustomersEventBase: CustomersEventBaseSchema,
    CustomersRequirementChangedEvent: CustomersRequirementChangedEventSchema,
    DepositDestinationId: DepositDestinationIdSchema,
    DepositDestinationReference: DepositDestinationReferenceSchema,
    DestinationTag: DestinationTagSchema,
    Disbursement: DisbursementSchema,
    DisbursementCoinbaseTarget: DisbursementCoinbaseTargetSchema,
    DisbursementEventBase: DisbursementEventBaseSchema,
    DisbursementId: DisbursementIdSchema,
    DisbursementSource: DisbursementSourceSchema,
    DisbursementTarget: DisbursementTargetSchema,
    DisbursementWalletTarget: DisbursementWalletTargetSchema,
    Email: EmailSchema,
    EmailAddress: EmailAddressSchema,
    EmailInstrument: EmailInstrumentSchema,
    ExternalReferenceId: ExternalReferenceIdSchema,
    FedwireDepositSource: FedwireDepositSourceSchema,
    HealthMaintenanceCanceledEvent: HealthMaintenanceCanceledEventSchema,
    HealthMaintenanceCompletedEvent: HealthMaintenanceCompletedEventSchema,
    HealthMaintenanceScheduledEvent: HealthMaintenanceScheduledEventSchema,
    HealthMaintenanceStartedEvent: HealthMaintenanceStartedEventSchema,
    HealthOperation: HealthOperationSchema,
    HealthService: HealthServiceSchema,
    HealthStatus: HealthStatusSchema,
    HealthStatusUpdatedEvent: HealthStatusUpdatedEventSchema,
    HealthStatusValue: HealthStatusValueSchema,
    HttpsUrl: HttpsUrlSchema,
    MaintenanceEventBase: MaintenanceEventBaseSchema,
    MaintenanceStatus: MaintenanceStatusSchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    Mandate: MandateSchema,
    MandateCustomerDisplay: MandateCustomerDisplaySchema,
    MandateEventBase: MandateEventBaseSchema,
    MandateEventData: MandateEventDataSchema,
    MandateId: MandateIdSchema,
    MandatePolicy: MandatePolicySchema,
    MandatePolicyPeriod: MandatePolicyPeriodSchema,
    MandatePolicyPeriodCap: MandatePolicyPeriodCapSchema,
    MandateSource: MandateSourceSchema,
    MandateSourceWallet: MandateSourceWalletSchema,
    MandateStatus: MandateStatusSchema,
    Metadata: MetadataSchema,
    MoneyAmount: MoneyAmountSchema,
    Network: NetworkSchema,
    OfframpTransactionCreatedEvent: OfframpTransactionCreatedEventSchema,
    OfframpTransactionFailedEvent: OfframpTransactionFailedEventSchema,
    OfframpTransactionPayload: OfframpTransactionPayloadSchema,
    OfframpTransactionSuccessEvent: OfframpTransactionSuccessEventSchema,
    OfframpTransactionUpdatedEvent: OfframpTransactionUpdatedEventSchema,
    OnchainActivityDetectedEvent: OnchainActivityDetectedEventSchema,
    OnchainActivityEventData: OnchainActivityEventDataSchema,
    OnchainActivityEventParameters: OnchainActivityEventParametersSchema,
    OnchainAddress: OnchainAddressSchema,
    OnchainTransaction: OnchainTransactionSchema,
    OnrampOrderPayload: OnrampOrderPayloadSchema,
    OnrampTransactionCreatedEvent: OnrampTransactionCreatedEventSchema,
    OnrampTransactionEvent: OnrampTransactionEventSchema,
    OnrampTransactionFailedEvent: OnrampTransactionFailedEventSchema,
    OnrampTransactionPayload: OnrampTransactionPayloadSchema,
    OnrampTransactionSuccessEvent: OnrampTransactionSuccessEventSchema,
    OnrampTransactionUpdatedEvent: OnrampTransactionUpdatedEventSchema,
    OperationCustomerDisplay: OperationCustomerDisplaySchema,
    OrderFee: OrderFeeSchema,
    PaymentActionStatus: PaymentActionStatusSchema,
    PaymentError: PaymentErrorSchema,
    PaymentExpiries: PaymentExpiriesSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethodId: PaymentMethodIdSchema,
    PaymentNetwork: PaymentNetworkSchema,
    PaymentRedirect: PaymentRedirectSchema,
    PaymentSessionBalances: PaymentSessionBalancesSchema,
    PaymentSessionEventBase: PaymentSessionEventBaseSchema,
    PaymentSessionEventData: PaymentSessionEventDataSchema,
    PaymentSessionId: PaymentSessionIdSchema,
    PaymentSessionSource: PaymentSessionSourceSchema,
    PaymentSessionStatus: PaymentSessionStatusSchema,
    PaymentSessionSummary: PaymentSessionSummarySchema,
    PaymentSessionTarget: PaymentSessionTargetSchema,
    PaymentSourceCoinbase: PaymentSourceCoinbaseSchema,
    PaymentSourceNetwork: PaymentSourceNetworkSchema,
    PaymentSourceWallet: PaymentSourceWalletSchema,
    PaymentTargetNetwork: PaymentTargetNetworkSchema,
    PaymentTargetWallet: PaymentTargetWalletSchema,
    PaymentsDepositDestinationsActivatedEvent: PaymentsDepositDestinationsActivatedEventSchema,
    PaymentsDepositDestinationsDeactivatedEvent: PaymentsDepositDestinationsDeactivatedEventSchema,
    PaymentsDepositDestinationsEventBase: PaymentsDepositDestinationsEventBaseSchema,
    PaymentsDepositDestinationsEventData: PaymentsDepositDestinationsEventDataSchema,
    PaymentsDepositDestinationsInitiatedEvent: PaymentsDepositDestinationsInitiatedEventSchema,
    PaymentsTransfersCompletedEvent: PaymentsTransfersCompletedEventSchema,
    PaymentsTransfersEventBase: PaymentsTransfersEventBaseSchema,
    PaymentsTransfersExpiredEvent: PaymentsTransfersExpiredEventSchema,
    PaymentsTransfersFailedEvent: PaymentsTransfersFailedEventSchema,
    PaymentsTransfersProcessingEvent: PaymentsTransfersProcessingEventSchema,
    PaymentsTransfersQuotedEvent: PaymentsTransfersQuotedEventSchema,
    PaymentsTransfersTravelRuleCompletedEvent: PaymentsTransfersTravelRuleCompletedEventSchema,
    PaymentsTransfersTravelRuleIncompleteEvent: PaymentsTransfersTravelRuleIncompleteEventSchema,
    PositiveDecimal: PositiveDecimalSchema,
    RefundId: RefundIdSchema,
    RequirementFieldName: RequirementFieldNameSchema,
    Revocation: RevocationSchema,
    RevocationId: RevocationIdSchema,
    RevocationStatus: RevocationStatusSchema,
    TopUpCustomerDisplay: TopUpCustomerDisplaySchema,
    TopUpLink: TopUpLinkSchema,
    TopUpLinkAmount: TopUpLinkAmountSchema,
    TopUpLinkAsset: TopUpLinkAssetSchema,
    TopUpLinkCreatedEventData: TopUpLinkCreatedEventDataSchema,
    TopUpLinkEventBase: TopUpLinkEventBaseSchema,
    TopUpLinkFundsAddedEventData: TopUpLinkFundsAddedEventDataSchema,
    TopUpLinkId: TopUpLinkIdSchema,
    Transfer: TransferSchema,
    TransferDetails: TransferDetailsSchema,
    TransferEstimate: TransferEstimateSchema,
    TransferExchangeRate: TransferExchangeRateSchema,
    TransferFailureCode: TransferFailureCodeSchema,
    TransferFailureDetails: TransferFailureDetailsSchema,
    TransferFee: TransferFeeSchema,
    TransferFees: TransferFeesSchema,
    TransferSource: TransferSourceSchema,
    TransferStatus: TransferStatusSchema,
    TransferTarget: TransferTargetSchema,
    TravelRuleStatus: TravelRuleStatusSchema,
    Url: UrlSchema,
    VoidId: VoidIdSchema,
    WalletActivityDetectedEvent: WalletActivityDetectedEventSchema,
    WalletActivityEventBase: WalletActivityEventBaseSchema,
    WalletActivityMultiEvent: WalletActivityMultiEventSchema,
    WalletApiKeyEventPayload: WalletApiKeyEventPayloadSchema,
    WalletDelegatedEventPayload: WalletDelegatedEventPayloadSchema,
    WalletDelegationCreatedEvent: WalletDelegationCreatedEventSchema,
    WalletDelegationRevokedEvent: WalletDelegationRevokedEventSchema,
    WalletEvmSigningPayload: WalletEvmSigningPayloadSchema,
    WalletEvmTransactionBroadcastPayload: WalletEvmTransactionBroadcastPayloadSchema,
    WalletEvmTransactionConfirmedPayload: WalletEvmTransactionConfirmedPayloadSchema,
    WalletEvmTransactionCreatedPayload: WalletEvmTransactionCreatedPayloadSchema,
    WalletEvmTransactionFailedPayload: WalletEvmTransactionFailedPayloadSchema,
    WalletHashSignedEvent: WalletHashSignedEventSchema,
    WalletMessageSignedEvent: WalletMessageSignedEventSchema,
    WalletSolanaSigningPayload: WalletSolanaSigningPayloadSchema,
    WalletSolanaTransactionBroadcastPayload: WalletSolanaTransactionBroadcastPayloadSchema,
    WalletSolanaTransactionConfirmedPayload: WalletSolanaTransactionConfirmedPayloadSchema,
    WalletSolanaTransactionCreatedPayload: WalletSolanaTransactionCreatedPayloadSchema,
    WalletSolanaTransactionFailedPayload: WalletSolanaTransactionFailedPayloadSchema,
    WalletTransactionBroadcastEvent: WalletTransactionBroadcastEventSchema,
    WalletTransactionConfirmedEvent: WalletTransactionConfirmedEventSchema,
    WalletTransactionCreatedEvent: WalletTransactionCreatedEventSchema,
    WalletTransactionFailedEvent: WalletTransactionFailedEventSchema,
    WalletTransactionPendingEvent: WalletTransactionPendingEventSchema,
    WalletTransactionPendingPayload: WalletTransactionPendingPayloadSchema,
    WalletTransactionReplacedEvent: WalletTransactionReplacedEventSchema,
    WalletTransactionReplacedPayload: WalletTransactionReplacedPayloadSchema,
    WalletTransactionSignedEvent: WalletTransactionSignedEventSchema,
    WalletTypedDataSignedEvent: WalletTypedDataSignedEventSchema,
    WalletUserEventPayload: WalletUserEventPayloadSchema,
    TransfersAccount: TransfersAccountSchema,
  })
  .post('/webhooks/onchainActivityDetected', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.onchainActivityDetectedWebhookHeaders,
    body: 'OnchainActivityDetectedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onchain Data'],
      summary: 'Onchain activity detected',
      description:
        'Triggered when onchain activity matching your subscription filters is detected. Your API will receive a POST request at the webhook URL you configured. Use `labels` on your webhook subscription to filter which onchain events are delivered (see the Create Webhook Subscription endpoint for allowed labels).',
      operationId: 'onchainActivityDetectedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletActivityDetected', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletActivityDetectedWebhookHeaders,
    body: 'WalletActivityDetectedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onchain Data'],
      summary: 'Wallet activity detected',
      description:
        'Triggered when the `wallet.activity.detected` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletActivityDetectedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletActivityMulti', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletActivityMultiWebhookHeaders,
    body: 'WalletActivityMultiEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onchain Data'],
      summary: 'Wallet activity multi',
      description:
        'Triggered when the `wallet.activity.multi` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletActivityMultiWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionCreatedWebhookHeaders,
    body: 'WalletTransactionCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction created',
      description:
        'Triggered when the `wallet.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionSigned', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionSignedWebhookHeaders,
    body: 'WalletTransactionSignedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction signed',
      description:
        'Triggered when the `wallet.transaction.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionSignedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionBroadcast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionBroadcastWebhookHeaders,
    body: 'WalletTransactionBroadcastEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction broadcast',
      description:
        'Triggered when the `wallet.transaction.broadcast` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionBroadcastWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionReplaced', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionReplacedWebhookHeaders,
    body: 'WalletTransactionReplacedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction replaced',
      description:
        'Triggered when the `wallet.transaction.replaced` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionReplacedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionPending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionPendingWebhookHeaders,
    body: 'WalletTransactionPendingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction pending',
      description:
        'Triggered when the `wallet.transaction.pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionPendingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionConfirmed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionConfirmedWebhookHeaders,
    body: 'WalletTransactionConfirmedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction confirmed',
      description:
        'Triggered when the `wallet.transaction.confirmed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionConfirmedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTransactionFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionFailedWebhookHeaders,
    body: 'WalletTransactionFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction failed',
      description:
        'Triggered when the `wallet.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletDelegationCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletDelegationCreatedWebhookHeaders,
    body: 'WalletDelegationCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet delegation created',
      description:
        'Triggered when the `wallet.delegation.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletDelegationCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletDelegationRevoked', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletDelegationRevokedWebhookHeaders,
    body: 'WalletDelegationRevokedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet delegation revoked',
      description:
        'Triggered when the `wallet.delegation.revoked` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletDelegationRevokedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletTypedDataSigned', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTypedDataSignedWebhookHeaders,
    body: 'WalletTypedDataSignedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet typed data signed',
      description:
        'Triggered when the `wallet.typed_data.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTypedDataSignedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletMessageSigned', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletMessageSignedWebhookHeaders,
    body: 'WalletMessageSignedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet message signed',
      description:
        'Triggered when the `wallet.message.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletMessageSignedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/walletHashSigned', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletHashSignedWebhookHeaders,
    body: 'WalletHashSignedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Wallet Webhooks'],
      summary: 'Wallet hash signed',
      description:
        'Triggered when the `wallet.hash.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletHashSignedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersQuoted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersQuotedWebhookHeaders,
    body: 'PaymentsTransfersQuotedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers quoted',
      description:
        'Triggered when the `payments.transfers.quoted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersQuotedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersProcessing', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersProcessingWebhookHeaders,
    body: 'PaymentsTransfersProcessingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers processing',
      description:
        'Triggered when the `payments.transfers.processing` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersProcessingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersCompleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersCompletedWebhookHeaders,
    body: 'PaymentsTransfersCompletedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers completed',
      description:
        'Triggered when the `payments.transfers.completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersCompletedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersFailedWebhookHeaders,
    body: 'PaymentsTransfersFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers failed',
      description:
        'Triggered when the `payments.transfers.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersExpired', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersExpiredWebhookHeaders,
    body: 'PaymentsTransfersExpiredEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers expired',
      description:
        'Triggered when the `payments.transfers.expired` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersExpiredWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersTravelRuleIncomplete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersTravelRuleIncompleteWebhookHeaders,
    body: 'PaymentsTransfersTravelRuleIncompleteEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers travel rule incomplete',
      description:
        'Triggered when the `payments.transfers.travel_rule_incomplete` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersTravelRuleIncompleteWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsTransfersTravelRuleCompleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsTransfersTravelRuleCompletedWebhookHeaders,
    body: 'PaymentsTransfersTravelRuleCompletedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transfers'],
      summary: 'Payments transfers travel rule completed',
      description:
        'Triggered when the `payments.transfers.travel_rule_completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersTravelRuleCompletedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsDepositDestinationsInitiated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsDepositDestinationsInitiatedWebhookHeaders,
    body: 'PaymentsDepositDestinationsInitiatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Deposit Destinations'],
      summary: 'Deposit destination initiated',
      description:
        'Emitted when a user requests a deposit destination and CDP initiates its creation with the crypto network or banking partner. The destination is not ready to receive funds until it is activated.',
      operationId: 'paymentsDepositDestinationsInitiatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsDepositDestinationsActivated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsDepositDestinationsActivatedWebhookHeaders,
    body: 'PaymentsDepositDestinationsActivatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Deposit Destinations'],
      summary: 'Deposit destination activated',
      description:
        'Emitted when the deposit destination is active and ready to use. Funds can be sent to this destination after this event.',
      operationId: 'paymentsDepositDestinationsActivatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/paymentsDepositDestinationsDeactivated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentsDepositDestinationsDeactivatedWebhookHeaders,
    body: 'PaymentsDepositDestinationsDeactivatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Deposit Destinations'],
      summary: 'Deposit destination deactivated',
      description:
        'Emitted when a deposit destination is no longer viable for use. Do not send funds to it after this event.',
      operationId: 'paymentsDepositDestinationsDeactivatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/onrampTransactionCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.onrampTransactionCreatedWebhookHeaders,
    body: 'OnrampTransactionCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Onramp transaction created',
      description:
        'Triggered when the `onramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/onrampTransactionUpdated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.onrampTransactionUpdatedWebhookHeaders,
    body: 'OnrampTransactionUpdatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Onramp transaction updated',
      description:
        'Triggered when the `onramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionUpdatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/onrampTransactionSuccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.onrampTransactionSuccessWebhookHeaders,
    body: 'OnrampTransactionSuccessEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Onramp transaction succeeded',
      description:
        'Triggered when the `onramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionSuccessWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/onrampTransactionFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.onrampTransactionFailedWebhookHeaders,
    body: 'OnrampTransactionFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Onramp transaction failed',
      description:
        'Triggered when the `onramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/offrampTransactionCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.offrampTransactionCreatedWebhookHeaders,
    body: 'OfframpTransactionCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Offramp transaction created',
      description:
        'Triggered when the `offramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/offrampTransactionUpdated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.offrampTransactionUpdatedWebhookHeaders,
    body: 'OfframpTransactionUpdatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Offramp transaction updated',
      description:
        'Triggered when the `offramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionUpdatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/offrampTransactionSuccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.offrampTransactionSuccessWebhookHeaders,
    body: 'OfframpTransactionSuccessEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Offramp transaction succeeded',
      description:
        'Triggered when the `offramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionSuccessWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/offrampTransactionFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.offrampTransactionFailedWebhookHeaders,
    body: 'OfframpTransactionFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Onramp'],
      summary: 'Offramp transaction failed',
      description:
        'Triggered when the `offramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionCreatedWebhookHeaders,
    body: 'AcceptancePaymentSessionCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session created',
      description:
        'Triggered when the `acceptance.payment_session.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionCanceled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionCanceledWebhookHeaders,
    body: 'AcceptancePaymentSessionCanceledEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session canceled',
      description:
        'Triggered when the `acceptance.payment_session.canceled` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCanceledWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionAuthorizationPending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionAuthorizationPendingWebhookHeaders,
    body: 'AcceptancePaymentSessionAuthorizationPendingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session authorization pending',
      description:
        'Triggered when the `acceptance.payment_session.authorization_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionAuthorizationPendingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionAuthorizationSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionAuthorizationSucceededWebhookHeaders,
    body: 'AcceptancePaymentSessionAuthorizationSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session authorization succeeded',
      description:
        'Triggered when the `acceptance.payment_session.authorization_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionAuthorizationSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionAuthorizationFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionAuthorizationFailedWebhookHeaders,
    body: 'AcceptancePaymentSessionAuthorizationFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session authorization failed',
      description:
        'Triggered when the `acceptance.payment_session.authorization_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionAuthorizationFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionCapturePending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionCapturePendingWebhookHeaders,
    body: 'AcceptancePaymentSessionCapturePendingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session capture pending',
      description:
        'Triggered when the `acceptance.payment_session.capture_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCapturePendingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionCaptureSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionCaptureSucceededWebhookHeaders,
    body: 'AcceptancePaymentSessionCaptureSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session capture succeeded',
      description:
        'Triggered when the `acceptance.payment_session.capture_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCaptureSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionCaptureFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionCaptureFailedWebhookHeaders,
    body: 'AcceptancePaymentSessionCaptureFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session capture failed',
      description:
        'Triggered when the `acceptance.payment_session.capture_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCaptureFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionRefundPending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionRefundPendingWebhookHeaders,
    body: 'AcceptancePaymentSessionRefundPendingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session refund pending',
      description:
        'Triggered when the `acceptance.payment_session.refund_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionRefundPendingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionRefundSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionRefundSucceededWebhookHeaders,
    body: 'AcceptancePaymentSessionRefundSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session refund succeeded',
      description:
        'Triggered when the `acceptance.payment_session.refund_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionRefundSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionRefundFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionRefundFailedWebhookHeaders,
    body: 'AcceptancePaymentSessionRefundFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session refund failed',
      description:
        'Triggered when the `acceptance.payment_session.refund_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionRefundFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionVoidPending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionVoidPendingWebhookHeaders,
    body: 'AcceptancePaymentSessionVoidPendingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session void pending',
      description:
        'Triggered when the `acceptance.payment_session.void_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionVoidPendingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionVoidSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionVoidSucceededWebhookHeaders,
    body: 'AcceptancePaymentSessionVoidSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session void succeeded',
      description:
        'Triggered when the `acceptance.payment_session.void_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionVoidSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptancePaymentSessionVoidFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptancePaymentSessionVoidFailedWebhookHeaders,
    body: 'AcceptancePaymentSessionVoidFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Sessions'],
      summary: 'Payment session void failed',
      description:
        'Triggered when the `acceptance.payment_session.void_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionVoidFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateCreatedWebhookHeaders,
    body: 'AcceptanceMandateCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate created',
      description:
        'Triggered when a mandate is created and enters `created` status. It is not yet usable; the customer must complete approval before it can be debited.',
      operationId: 'acceptanceMandateCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateCanceled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateCanceledWebhookHeaders,
    body: 'AcceptanceMandateCanceledEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate canceled',
      description:
        "Triggered when the merchant cancels a mandate. The mandate's `status` becomes `canceled` and `canceledAt` is set. The on-chain spending allowance is unaffected; it is removed only when a wallet revocation sets `mandate.revokedAt`.",
      operationId: 'acceptanceMandateCanceledWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateApprovalInitiated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateApprovalInitiatedWebhookHeaders,
    body: 'AcceptanceMandateApprovalInitiatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate approval initiated',
      description:
        "Triggered when a customer submits a mandate approval. The mandate's `status` is `approval_pending` and it is not yet usable. No action is required while the approval is processing; wait for the `approval_succeeded` or `approval_failed` event.",
      operationId: 'acceptanceMandateApprovalInitiatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateApprovalSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateApprovalSucceededWebhookHeaders,
    body: 'AcceptanceMandateApprovalSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate approval succeeded',
      description:
        "Triggered when a mandate approval succeeds. The mandate's `status` becomes `approval_succeeded`, its `source` is set, and it is now usable.",
      operationId: 'acceptanceMandateApprovalSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateApprovalFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateApprovalFailedWebhookHeaders,
    body: 'AcceptanceMandateApprovalFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate approval failed',
      description:
        "Triggered when a mandate approval fails. The mandate's `status` becomes `approval_failed` and it is not usable. Inspect `data.approval.error` and retry by submitting a new approval.",
      operationId: 'acceptanceMandateApprovalFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateRevocationInitiated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateRevocationInitiatedWebhookHeaders,
    body: 'AcceptanceMandateRevocationInitiatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate revocation initiated',
      description:
        'Triggered when a wallet revocation is submitted. `mandate.status` becomes `revocation_pending`. This happens regardless of whether the mandate was previously canceled. New authorizations are blocked while in `revocation_pending`. Wait for `revocation_succeeded` or `revocation_failed` before acting.',
      operationId: 'acceptanceMandateRevocationInitiatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateRevocationSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateRevocationSucceededWebhookHeaders,
    body: 'AcceptanceMandateRevocationSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate revocation succeeded',
      description:
        'Triggered when a wallet revocation completes. The spending allowance has been removed on-chain, `mandate.revokedAt` is set, and `mandate.status` becomes `revocation_succeeded`. This is terminal: the allowance is gone and the mandate can no longer be authorized against. It applies regardless of whether the mandate was previously canceled (`canceledAt` remains set).',
      operationId: 'acceptanceMandateRevocationSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceMandateRevocationFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceMandateRevocationFailedWebhookHeaders,
    body: 'AcceptanceMandateRevocationFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Mandates'],
      summary: 'Mandate revocation failed',
      description:
        'Triggered when a wallet revocation fails. `mandate.status` becomes `revocation_failed`. The spending allowance was not removed, so the mandate remains usable if it was usable before the attempt (`revokedAt` stays unset). Inspect `revocation.error` for the reason, then retry with a new wallet revocation.',
      operationId: 'acceptanceMandateRevocationFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceDisbursementPending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceDisbursementPendingWebhookHeaders,
    body: 'AcceptanceDisbursementPendingEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Disbursements'],
      summary: 'Disbursement pending',
      description:
        'Sends an `acceptance.disbursement.pending` event to your configured webhook URL when a disbursement is created with `pending` status.',
      operationId: 'acceptanceDisbursementPendingWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceDisbursementSucceeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceDisbursementSucceededWebhookHeaders,
    body: 'AcceptanceDisbursementSucceededEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Disbursements'],
      summary: 'Disbursement succeeded',
      description:
        'Sends an `acceptance.disbursement.succeeded` event to your configured webhook URL when a disbursement succeeds.',
      operationId: 'acceptanceDisbursementSucceededWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceDisbursementFailed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceDisbursementFailedWebhookHeaders,
    body: 'AcceptanceDisbursementFailedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Disbursements'],
      summary: 'Disbursement failed',
      description:
        'Sends an `acceptance.disbursement.failed` event to your configured webhook URL when a disbursement fails.',
      operationId: 'acceptanceDisbursementFailedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceTopUpLinkCreated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceTopUpLinkCreatedWebhookHeaders,
    body: 'AcceptanceTopUpLinkCreatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Top-Up Links'],
      summary: 'Top-Up Link created',
      description:
        "Triggered when the `acceptance.top_up_link.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. `data.topUpLink` carries the complete immutable Top-Up Link resource as created. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.",
      operationId: 'acceptanceTopUpLinkCreatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/acceptanceTopUpLinkFundsAdded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.acceptanceTopUpLinkFundsAddedWebhookHeaders,
    body: 'AcceptanceTopUpLinkFundsAddedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Top-Up Links'],
      summary: 'Top-Up Link funds added',
      description:
        "Triggered when the `acceptance.top_up_link.funds_added` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. The event reports the purchase that spent the link. Because a link funds a single purchase, it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts.",
      operationId: 'acceptanceTopUpLinkFundsAddedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/healthStatusUpdated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.healthStatusUpdatedWebhookHeaders,
    body: 'HealthStatusUpdatedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Health'],
      summary: 'Service health updated',
      description:
        'Fires whenever the operational status of a CDP service or operation changes — an outage begins, its severity changes, or it recovers to `operational`. Subscribe to react to CDP disruptions in real time.',
      operationId: 'healthStatusUpdatedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/healthMaintenanceScheduled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.healthMaintenanceScheduledWebhookHeaders,
    body: 'HealthMaintenanceScheduledEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Health'],
      summary: 'Maintenance scheduled',
      description:
        'Fires when a maintenance window is scheduled for a CDP service or operation, ahead of it starting. Subscribe for advance notice to plan around planned downtime.',
      operationId: 'healthMaintenanceScheduledWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/healthMaintenanceStarted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.healthMaintenanceStartedWebhookHeaders,
    body: 'HealthMaintenanceStartedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Health'],
      summary: 'Maintenance started',
      description:
        "Fires when a previously scheduled maintenance window begins; the affected service's or operation's effective status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority. Subscribe to react in real time when a dependency enters maintenance.",
      operationId: 'healthMaintenanceStartedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/healthMaintenanceCompleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.healthMaintenanceCompletedWebhookHeaders,
    body: 'HealthMaintenanceCompletedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Health'],
      summary: 'Maintenance completed',
      description:
        "Fires when a maintenance window ends normally; the affected service's or operation's effective status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
      operationId: 'healthMaintenanceCompletedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/healthMaintenanceCanceled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.healthMaintenanceCanceledWebhookHeaders,
    body: 'HealthMaintenanceCanceledEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Health'],
      summary: 'Maintenance canceled',
      description:
        'Fires when a previously scheduled maintenance window is canceled before it starts.',
      operationId: 'healthMaintenanceCanceledWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/customersCapabilityChanged', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customersCapabilityChangedWebhookHeaders,
    body: 'CustomersCapabilityChangedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'Customers capability changed',
      description:
        'Triggered when the `customers.capability.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'customersCapabilityChangedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/customersCustomerDeleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customersCustomerDeletedWebhookHeaders,
    body: 'CustomersCustomerDeletedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'Customer deleted',
      description:
        'Triggered when the `customers.customer.deleted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'customersCustomerDeletedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
  .post('/webhooks/customersRequirementChanged', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customersRequirementChangedWebhookHeaders,
    body: 'CustomersRequirementChangedEvent',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'Customers requirement changed',
      description:
        'Triggered when the `customers.requirement.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'customersRequirementChangedWebhook',
      security: [{ webhookSignature: [] }],
    },
  })
