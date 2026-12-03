import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  onchainActivityDetectedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletActivityDetectedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletActivityMultiWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionSignedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionBroadcastWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionReplacedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionPendingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionConfirmedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTransactionFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletDelegationCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletDelegationRevokedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletTypedDataSignedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletMessageSignedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  walletHashSignedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersQuotedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersProcessingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersCompletedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersExpiredWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersTravelRuleIncompleteWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsTransfersTravelRuleCompletedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsDepositDestinationsInitiatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsDepositDestinationsActivatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  paymentsDepositDestinationsDeactivatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  onrampTransactionCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  onrampTransactionUpdatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  onrampTransactionSuccessWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  onrampTransactionFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  offrampTransactionCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  offrampTransactionUpdatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  offrampTransactionSuccessWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  offrampTransactionFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionCanceledWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionAuthorizationPendingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionAuthorizationSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionAuthorizationFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionCapturePendingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionCaptureSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionCaptureFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionRefundPendingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionRefundSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionRefundFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionVoidPendingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionVoidSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptancePaymentSessionVoidFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateCanceledWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateApprovalInitiatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateApprovalSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateApprovalFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateRevocationInitiatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateRevocationSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceMandateRevocationFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceDisbursementPendingWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceDisbursementSucceededWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceDisbursementFailedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceTopUpLinkCreatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  acceptanceTopUpLinkFundsAddedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  healthStatusUpdatedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  healthMaintenanceScheduledWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  healthMaintenanceStartedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  healthMaintenanceCompletedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  healthMaintenanceCanceledWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  customersCapabilityChangedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  customersCustomerDeletedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
  customersRequirementChangedWebhookHeaders: t.Object({
    'x-webhook-signature': t.String(),
    'x-hook0-signature': t.String(),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
