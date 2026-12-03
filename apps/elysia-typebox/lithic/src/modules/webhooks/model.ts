import { t, type UnwrapSchema } from 'elysia'
import {
  AccountHolderCreatedSchema,
  AccountHolderDocumentUpdatedSchema,
  AccountHolderUpdatedSchema,
  AccountHolderVerificationSchema,
  AuthenticationSchema,
  AuthorizationSchema,
  AuthorizationChallengeEventSchema,
  BacktestReportSchema,
  BalanceUpdatedSchema,
  BankAccountApiResponseSchema,
  BookTransferTransactionCreatedSchema,
  BookTransferTransactionUpdatedSchema,
  CardAuthorizationChallengeResponseSchema,
  CardConvertedSchema,
  CardCreatedSchema,
  CardPinUpdatedSchema,
  CardReissuedSchema,
  CardRenewedSchema,
  CardShippedSchema,
  CardTransactionEnhancedDataCreatedSchema,
  CardTransactionEnhancedDataUpdatedSchema,
  CardUpdatedSchema,
  CardTransactionSchema,
  ChallengeEventSchema,
  ClaimSchema,
  ClaimDocumentSchema,
  DigitalWalletTokenizationResultSchema,
  DigitalWalletTokenizationTwoFactorAuthenticationCodeSchema,
  DigitalWalletTokenizationTwoFactorAuthenticationCodeSentSchema,
  DigitalWalletTokenizationUpdatedSchema,
  DisputeSchema,
  DisputeEvidenceUploadFailedSchema,
  DisputeUpdatedSchema,
  EmbedSessionGeneratedSchema,
  EmbedViewedSchema,
  ExternalPaymentResponseSchema,
  FinancialAccountResponseSchema,
  FundingEventsCreatedWebhookSchema,
  InternalAdjustmentTransactionSchema,
  LoanTapeResponseSchema,
  ManagementOperationTransactionSchema,
  NetworkTotalSchema,
  PaymentTransactionCreatedSchema,
  PaymentTransactionUpdatedSchema,
  SettlementReportSchema,
  StatementsCreatedWebhookSchema,
  TokenizationApprovalRequestSchema,
  TokenizationResultSchema,
  TokenizationTwoFactorAuthenticationCodeSchema,
  TokenizationTwoFactorAuthenticationCodeSentSchema,
  TokenizationUpdatedSchema,
} from '../../components/schemas'

export const WebhooksModel = {
  accountHolderCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('account_holder.created', {
        example: 'account_holder.created',
        description: 'The type of event that occurred.',
      }),
    }),
    AccountHolderCreatedSchema,
  ]),
  accountHolderUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('account_holder.updated', {
        example: 'account_holder.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    AccountHolderUpdatedSchema,
  ]),
  accountHolderVerificationWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('account_holder.verification', {
        example: 'account_holder.verification',
        description: 'The type of event that occurred.',
      }),
    }),
    AccountHolderVerificationSchema,
  ]),
  accountHolderDocumentUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('account_holder_document.updated', {
        example: 'account_holder_document.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    AccountHolderDocumentUpdatedSchema,
  ]),
  cardAuthorizationApprovalRequestWebhookHeaders: t.Object({
    'webhook-id': t.Optional(t.String({ format: 'uuid' })),
    'webhook-timestamp': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'webhook-signature': t.Optional(t.String()),
  }),
  cardAuthorizationApprovalRequestWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card_authorization.approval_request', {
        example: 'card_authorization.approval_request',
      }),
    }),
    AuthorizationSchema,
  ]),
  cardAuthorizationChallengeWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card_authorization.challenge', {
        example: 'card_authorization.challenge',
        description: 'The type of event that occurred.',
      }),
    }),
    AuthorizationChallengeEventSchema,
  ]),
  cardAuthorizationChallengeResponseWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card_authorization.challenge_response', {
        example: 'card_authorization.challenge_response',
        description: 'The type of event that occurred.',
      }),
    }),
    CardAuthorizationChallengeResponseSchema,
  ]),
  authRulesBacktestReportCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('auth_rules.backtest_report.created', {
        example: 'auth_rules.backtest_report.created',
        description: 'The type of event that occurred.',
      }),
    }),
    BacktestReportSchema,
  ]),
  balanceUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('balance.updated', {
        example: 'balance.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    BalanceUpdatedSchema,
  ]),
  bookTransferTransactionCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('book_transfer_transaction.created', {
        example: 'book_transfer_transaction.created',
        description: 'The type of event that occurred.',
      }),
    }),
    BookTransferTransactionCreatedSchema,
  ]),
  bookTransferTransactionUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('book_transfer_transaction.updated', {
        example: 'book_transfer_transaction.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    BookTransferTransactionUpdatedSchema,
  ]),
  cardCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.created', {
        example: 'card.created',
        description: 'The type of event that occurred.',
      }),
    }),
    CardCreatedSchema,
  ]),
  cardConvertedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.converted', {
        example: 'card.converted',
        description: 'The type of event that occurred.',
      }),
    }),
    CardConvertedSchema,
  ]),
  cardPinUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.pin_updated', {
        example: 'card.pin_updated',
        description: 'The type of event that occurred.',
      }),
    }),
    CardPinUpdatedSchema,
  ]),
  cardRenewedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.renewed', {
        example: 'card.renewed',
        description: 'The type of event that occurred.',
      }),
    }),
    CardRenewedSchema,
  ]),
  cardReissuedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.reissued', {
        example: 'card.reissued',
        description: 'The type of event that occurred.',
      }),
    }),
    CardReissuedSchema,
  ]),
  cardShippedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.shipped', {
        example: 'card.shipped',
        description: 'The type of event that occurred.',
      }),
    }),
    CardShippedSchema,
  ]),
  cardUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card.updated', {
        example: 'card.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    CardUpdatedSchema,
  ]),
  cardTransactionUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card_transaction.updated', {
        example: 'card_transaction.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    CardTransactionSchema,
  ]),
  cardTransactionEnhancedDataCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card_transaction.enhanced_data.created', {
        example: 'card_transaction.enhanced_data.created',
        description: 'The type of event that occurred.',
      }),
    }),
    CardTransactionEnhancedDataCreatedSchema,
  ]),
  cardTransactionEnhancedDataUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('card_transaction.enhanced_data.updated', {
        example: 'card_transaction.enhanced_data.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    CardTransactionEnhancedDataUpdatedSchema,
  ]),
  claimCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('claim.created', {
        example: 'claim.created',
        description: 'The type of event that occurred.',
      }),
    }),
    ClaimSchema,
  ]),
  claimUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('claim.updated', {
        example: 'claim.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    ClaimSchema,
  ]),
  claimDocumentUploadedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('claim_document.uploaded', {
        example: 'claim_document.uploaded',
        description: 'The type of event that occurred.',
      }),
    }),
    ClaimDocumentSchema,
  ]),
  claimDocumentAcceptedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('claim_document.accepted', {
        example: 'claim_document.accepted',
        description: 'The type of event that occurred.',
      }),
    }),
    ClaimDocumentSchema,
  ]),
  claimDocumentRejectedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('claim_document.rejected', {
        example: 'claim_document.rejected',
        description: 'The type of event that occurred.',
      }),
    }),
    ClaimDocumentSchema,
  ]),
  digitalWalletTokenizationApprovalRequestWebhookHeaders: t.Object({
    'webhook-id': t.Optional(t.String({ format: 'uuid' })),
    'webhook-timestamp': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'webhook-signature': t.Optional(t.String()),
  }),
  digitalWalletTokenizationResultWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('digital_wallet.tokenization_result', {
        example: 'digital_wallet.tokenization_result',
        description: 'The type of event that occurred.',
      }),
    }),
    DigitalWalletTokenizationResultSchema,
  ]),
  digitalWalletTokenizationTwoFactorAuthenticationCodeWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('digital_wallet.tokenization_two_factor_authentication_code', {
        example: 'digital_wallet.tokenization_two_factor_authentication_code',
        description: 'The type of event that occurred.',
      }),
    }),
    DigitalWalletTokenizationTwoFactorAuthenticationCodeSchema,
  ]),
  digitalWalletTokenizationTwoFactorAuthenticationCodeSentWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('digital_wallet.tokenization_two_factor_authentication_code_sent', {
        example: 'digital_wallet.tokenization_two_factor_authentication_code_sent',
        description: 'The type of event that occurred.',
      }),
    }),
    DigitalWalletTokenizationTwoFactorAuthenticationCodeSentSchema,
  ]),
  digitalWalletTokenizationUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('digital_wallet.tokenization_updated', {
        example: 'digital_wallet.tokenization_updated',
        description: 'The type of event that occurred.',
      }),
    }),
    DigitalWalletTokenizationUpdatedSchema,
  ]),
  disputeUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('dispute.updated', {
        example: 'dispute.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    DisputeUpdatedSchema,
  ]),
  disputeEvidenceUploadFailedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('dispute_evidence.upload_failed', {
        example: 'dispute_evidence.upload_failed',
        description: 'The type of event that occurred.',
      }),
    }),
    DisputeEvidenceUploadFailedSchema,
  ]),
  embedSessionGeneratedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('embed.session_generated', {
        example: 'embed.session_generated',
        description: 'The type of event that occurred.',
      }),
    }),
    EmbedSessionGeneratedSchema,
  ]),
  embedViewedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('embed.viewed', {
        example: 'embed.viewed',
        description: 'The type of event that occurred.',
      }),
    }),
    EmbedViewedSchema,
  ]),
  externalBankAccountCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('external_bank_account.created', {
        example: 'external_bank_account.created',
        description: 'The type of event that occurred.',
      }),
    }),
    BankAccountApiResponseSchema,
  ]),
  externalBankAccountUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('external_bank_account.updated', {
        example: 'external_bank_account.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    BankAccountApiResponseSchema,
  ]),
  externalPaymentCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('external_payment.created', {
        example: 'external_payment.created',
        description: 'The type of event that occurred.',
      }),
    }),
    ExternalPaymentResponseSchema,
  ]),
  externalPaymentUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('external_payment.updated', {
        example: 'external_payment.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    ExternalPaymentResponseSchema,
  ]),
  financialAccountCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('financial_account.created', {
        example: 'financial_account.created',
        description: 'The type of event that occurred.',
      }),
    }),
    FinancialAccountResponseSchema,
  ]),
  financialAccountUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('financial_account.updated', {
        example: 'financial_account.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    FinancialAccountResponseSchema,
  ]),
  fundingEventCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('funding_event.created', {
        example: 'funding_event.created',
        description: 'The type of event that occurred.',
      }),
    }),
    FundingEventsCreatedWebhookSchema,
  ]),
  loanTapeCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('loan_tape.created', {
        example: 'loan_tape.created',
        description: 'The type of event that occurred.',
      }),
    }),
    LoanTapeResponseSchema,
  ]),
  loanTapeUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('loan_tape.updated', {
        example: 'loan_tape.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    LoanTapeResponseSchema,
  ]),
  managementOperationCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('management_operation.created', {
        example: 'management_operation.created',
        description: 'The type of event that occurred.',
      }),
    }),
    ManagementOperationTransactionSchema,
  ]),
  managementOperationUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('management_operation.updated', {
        example: 'management_operation.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    ManagementOperationTransactionSchema,
  ]),
  internalTransactionCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('internal_transaction.created', {
        example: 'internal_transaction.created',
        description: 'The type of event that occurred.',
      }),
    }),
    InternalAdjustmentTransactionSchema,
  ]),
  internalTransactionUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('internal_transaction.updated', {
        example: 'internal_transaction.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    InternalAdjustmentTransactionSchema,
  ]),
  networkTotalCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('network_total.created', {
        example: 'network_total.created',
        description: 'The type of event that occurred.',
      }),
    }),
    NetworkTotalSchema,
  ]),
  networkTotalUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('network_total.updated', {
        example: 'network_total.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    NetworkTotalSchema,
  ]),
  paymentTransactionCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('payment_transaction.created', {
        example: 'payment_transaction.created',
        description: 'The type of event that occurred.',
      }),
    }),
    PaymentTransactionCreatedSchema,
  ]),
  paymentTransactionUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('payment_transaction.updated', {
        example: 'payment_transaction.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    PaymentTransactionUpdatedSchema,
  ]),
  settlementReportUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('settlement_report.updated', {
        example: 'settlement_report.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    SettlementReportSchema,
  ]),
  statementsCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('statements.created', {
        example: 'statements.created',
        description: 'The type of event that occurred.',
      }),
    }),
    StatementsCreatedWebhookSchema,
  ]),
  threeDsAuthenticationCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('three_ds_authentication.created', {
        example: 'three_ds_authentication.created',
        description: 'The type of event that occurred.',
      }),
    }),
    AuthenticationSchema,
  ]),
  threeDsAuthenticationUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('three_ds_authentication.updated', {
        example: 'three_ds_authentication.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    AuthenticationSchema,
  ]),
  threeDsAuthenticationChallengeWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('three_ds_authentication.challenge', {
        example: 'three_ds_authentication.challenge',
        description: 'The type of event that occurred.',
      }),
    }),
    ChallengeEventSchema,
  ]),
  tokenizationApprovalRequestWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('tokenization.approval_request', {
        example: 'tokenization.approval_request',
        description: 'The type of event that occurred.',
      }),
    }),
    TokenizationApprovalRequestSchema,
  ]),
  tokenizationResultWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('tokenization.result', {
        example: 'tokenization.result',
        description: 'The type of event that occurred.',
      }),
    }),
    TokenizationResultSchema,
  ]),
  tokenizationTwoFactorAuthenticationCodeWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('tokenization.two_factor_authentication_code', {
        example: 'tokenization.two_factor_authentication_code',
        description: 'The type of event that occurred.',
      }),
    }),
    TokenizationTwoFactorAuthenticationCodeSchema,
  ]),
  tokenizationTwoFactorAuthenticationCodeSentWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('tokenization.two_factor_authentication_code_sent', {
        example: 'tokenization.two_factor_authentication_code_sent',
        description: 'The type of event that occurred.',
      }),
    }),
    TokenizationTwoFactorAuthenticationCodeSentSchema,
  ]),
  tokenizationUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('tokenization.updated', {
        example: 'tokenization.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    TokenizationUpdatedSchema,
  ]),
  threeDsAuthenticationApprovalRequestWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('three_ds_authentication.approval_request', {
        example: 'three_ds_authentication.approval_request',
      }),
    }),
    AuthenticationSchema,
  ]),
  disputeTransactionCreatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('dispute_transaction.created', {
        example: 'dispute_transaction.created',
        description: 'The type of event that occurred.',
      }),
    }),
    DisputeSchema,
  ]),
  disputeTransactionUpdatedWebhookBody: t.Intersect([
    t.Object({
      event_type: t.Literal('dispute_transaction.updated', {
        example: 'dispute_transaction.updated',
        description: 'The type of event that occurred.',
      }),
    }),
    DisputeSchema,
  ]),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
