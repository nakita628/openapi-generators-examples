import { Elysia, t } from 'elysia'
import {
  AchNotificationOfChangeNotificationRequestSchema,
  AchNotificationOfChangeNotificationRequestDataSchema,
  AchNotificationOfChangeNotificationRequestDataNocSchema,
  AmountSchema,
  AuthorisationAdjustmentAdditionalDataSchema,
  AuthorisationAdjustmentNotificationRequestSchema,
  AuthorisationAdjustmentNotificationRequestItemSchema,
  AuthorisationAdjustmentNotificationRequestItemWrapperSchema,
  AuthorisationNotificationAdditionalDataSchema,
  AuthorisationNotificationRequestSchema,
  AuthorisationNotificationRequestItemSchema,
  AuthorisationNotificationRequestItemWrapperSchema,
  AutoRescueAdditionalDataSchema,
  AutoRescueNotificationRequestSchema,
  AutoRescueNotificationRequestItemSchema,
  AutoRescueNotificationRequestItemWrapperSchema,
  BaseModificationAdditionalDataSchema,
  CancelOrRefundAdditionalDataSchema,
  CancelOrRefundNotificationRequestSchema,
  CancelOrRefundNotificationRequestItemSchema,
  CancelOrRefundNotificationRequestItemWrapperSchema,
  CancellationAdditionalDataSchema,
  CancellationNotificationRequestSchema,
  CancellationNotificationRequestItemSchema,
  CancellationNotificationRequestItemWrapperSchema,
  CaptureAdditionalDataSchema,
  CaptureNotificationRequestSchema,
  CaptureNotificationRequestItemSchema,
  CaptureNotificationRequestItemWrapperSchema,
  ChargebackNotificationRequestSchema,
  ChargebackReversedNotificationRequestSchema,
  DirectDebitNoticeOfChangeNotificationRequestSchema,
  DirectDebitNoticeOfChangeNotificationRequestDataNocSchema,
  DirectDebitNotificationOfChangeNotificationRequestDataSchema,
  DisputeDefensePeriodEndedNotificationRequestSchema,
  DisputesNotificationAdditionalDataSchema,
  DisputesNotificationRequestItemSchema,
  DisputesNotificationRequestItemWrapperSchema,
  ExpireNotificationRequestSchema,
  ExpireNotificationRequestItemSchema,
  ExpireNotificationRequestItemWrapperSchema,
  InformationSuppliedNotificationRequestSchema,
  IssuerCommentsNotificationAdditionalDataSchema,
  IssuerCommentsNotificationRequestSchema,
  IssuerCommentsNotificationRequestItemSchema,
  IssuerCommentsNotificationRequestItemWrapperSchema,
  IssuerResponseTimeframeExpiredNotificationRequestSchema,
  ModificationNotificationRequestSchema,
  ModificationNotificationRequestItemSchema,
  ModificationNotificationRequestItemWrapperSchema,
  NotificationAdditionalDataSchema,
  NotificationOfChargebackNotificationRequestSchema,
  NotificationOfFraudNotificationRequestSchema,
  NotificationRequestSchema,
  NotificationRequestItemSchema,
  NotificationRequestItemWrapperSchema,
  PaidoutReversedNotificationRequestSchema,
  PaidoutReversedNotificationRequestItemSchema,
  PaidoutReversedNotificationRequestItemWrapperSchema,
  PayoutAdditionalDataSchema,
  PayoutNotificationRequestSchema,
  PayoutNotificationRequestItemSchema,
  PayoutNotificationRequestItemWrapperSchema,
  PrearbitrationAcceptedNotificationRequestSchema,
  PrearbitrationDeclineNotificationRequestSchema,
  PrearbitrationIssuerWithdrawnNotificationRequestSchema,
  PrearbitrationLostNotificationRequestSchema,
  PrearbitrationOpenNotificationRequestSchema,
  PrearbitrationSchemeArbitrationNotificationRequestSchema,
  PrearbitrationWonNotificationRequestSchema,
  RecurringContractNotificationAdditionalDataSchema,
  RecurringContractNotificationRequestSchema,
  RecurringContractNotificationRequestItemSchema,
  RecurringContractNotificationRequestItemWrapperSchema,
  RefundAdditionalDataSchema,
  RefundCaptureFailedNotificationRequestSchema,
  RefundCaptureFailedNotificationRequestItemSchema,
  RefundCaptureFailedNotificationRequestItemWrapperSchema,
  RefundFailedAdditionalDataSchema,
  RefundNotClearedNotificationRequestSchema,
  RefundNotClearedNotificationRequestItemSchema,
  RefundNotClearedNotificationRequestItemWrapperSchema,
  RefundNotificationRequestSchema,
  RefundNotificationRequestItemSchema,
  RefundNotificationRequestItemWrapperSchema,
  RefundWithDataAdditionalDataSchema,
  RefundWithDataNotificationRequestSchema,
  RefundWithDataNotificationRequestItemSchema,
  RefundWithDataNotificationRequestItemWrapperSchema,
  ReportAdditionalDataSchema,
  ReportAvailableNotificationRequestSchema,
  ReportAvailableNotificationRequestItemSchema,
  ReportAvailableNotificationRequestItemWrapperSchema,
  RequestForInformationNotificationRequestSchema,
  ReversalAdditionalDataSchema,
  ReversalNotificationRequestSchema,
  ReversalNotificationRequestItemSchema,
  ReversalNotificationRequestItemWrapperSchema,
  SchemeArbitrationLostNotificationRequestSchema,
  SchemeArbitrationWonNotificationRequestSchema,
  SecondChargebackNotificationRequestSchema,
  SettledReversedNotificationRequestSchema,
  SettledReversedNotificationRequestItemSchema,
  SettledReversedNotificationRequestItemWrapperSchema,
  SettlementReversalAdditionalDataSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AchNotificationOfChangeNotificationRequest: AchNotificationOfChangeNotificationRequestSchema,
    AchNotificationOfChangeNotificationRequestData:
      AchNotificationOfChangeNotificationRequestDataSchema,
    AchNotificationOfChangeNotificationRequestDataNoc:
      AchNotificationOfChangeNotificationRequestDataNocSchema,
    Amount: AmountSchema,
    AuthorisationAdjustmentAdditionalData: AuthorisationAdjustmentAdditionalDataSchema,
    AuthorisationAdjustmentNotificationRequest: AuthorisationAdjustmentNotificationRequestSchema,
    AuthorisationAdjustmentNotificationRequestItem:
      AuthorisationAdjustmentNotificationRequestItemSchema,
    AuthorisationAdjustmentNotificationRequestItemWrapper:
      AuthorisationAdjustmentNotificationRequestItemWrapperSchema,
    AuthorisationNotificationAdditionalData: AuthorisationNotificationAdditionalDataSchema,
    AuthorisationNotificationRequest: AuthorisationNotificationRequestSchema,
    AuthorisationNotificationRequestItem: AuthorisationNotificationRequestItemSchema,
    AuthorisationNotificationRequestItemWrapper: AuthorisationNotificationRequestItemWrapperSchema,
    AutoRescueAdditionalData: AutoRescueAdditionalDataSchema,
    AutoRescueNotificationRequest: AutoRescueNotificationRequestSchema,
    AutoRescueNotificationRequestItem: AutoRescueNotificationRequestItemSchema,
    AutoRescueNotificationRequestItemWrapper: AutoRescueNotificationRequestItemWrapperSchema,
    BaseModificationAdditionalData: BaseModificationAdditionalDataSchema,
    CancelOrRefundAdditionalData: CancelOrRefundAdditionalDataSchema,
    CancelOrRefundNotificationRequest: CancelOrRefundNotificationRequestSchema,
    CancelOrRefundNotificationRequestItem: CancelOrRefundNotificationRequestItemSchema,
    CancelOrRefundNotificationRequestItemWrapper:
      CancelOrRefundNotificationRequestItemWrapperSchema,
    CancellationAdditionalData: CancellationAdditionalDataSchema,
    CancellationNotificationRequest: CancellationNotificationRequestSchema,
    CancellationNotificationRequestItem: CancellationNotificationRequestItemSchema,
    CancellationNotificationRequestItemWrapper: CancellationNotificationRequestItemWrapperSchema,
    CaptureAdditionalData: CaptureAdditionalDataSchema,
    CaptureNotificationRequest: CaptureNotificationRequestSchema,
    CaptureNotificationRequestItem: CaptureNotificationRequestItemSchema,
    CaptureNotificationRequestItemWrapper: CaptureNotificationRequestItemWrapperSchema,
    ChargebackNotificationRequest: ChargebackNotificationRequestSchema,
    ChargebackReversedNotificationRequest: ChargebackReversedNotificationRequestSchema,
    DirectDebitNoticeOfChangeNotificationRequest:
      DirectDebitNoticeOfChangeNotificationRequestSchema,
    DirectDebitNoticeOfChangeNotificationRequestDataNoc:
      DirectDebitNoticeOfChangeNotificationRequestDataNocSchema,
    DirectDebitNotificationOfChangeNotificationRequestData:
      DirectDebitNotificationOfChangeNotificationRequestDataSchema,
    DisputeDefensePeriodEndedNotificationRequest:
      DisputeDefensePeriodEndedNotificationRequestSchema,
    DisputesNotificationAdditionalData: DisputesNotificationAdditionalDataSchema,
    DisputesNotificationRequestItem: DisputesNotificationRequestItemSchema,
    DisputesNotificationRequestItemWrapper: DisputesNotificationRequestItemWrapperSchema,
    ExpireNotificationRequest: ExpireNotificationRequestSchema,
    ExpireNotificationRequestItem: ExpireNotificationRequestItemSchema,
    ExpireNotificationRequestItemWrapper: ExpireNotificationRequestItemWrapperSchema,
    InformationSuppliedNotificationRequest: InformationSuppliedNotificationRequestSchema,
    IssuerCommentsNotificationAdditionalData: IssuerCommentsNotificationAdditionalDataSchema,
    IssuerCommentsNotificationRequest: IssuerCommentsNotificationRequestSchema,
    IssuerCommentsNotificationRequestItem: IssuerCommentsNotificationRequestItemSchema,
    IssuerCommentsNotificationRequestItemWrapper:
      IssuerCommentsNotificationRequestItemWrapperSchema,
    IssuerResponseTimeframeExpiredNotificationRequest:
      IssuerResponseTimeframeExpiredNotificationRequestSchema,
    ModificationNotificationRequest: ModificationNotificationRequestSchema,
    ModificationNotificationRequestItem: ModificationNotificationRequestItemSchema,
    ModificationNotificationRequestItemWrapper: ModificationNotificationRequestItemWrapperSchema,
    NotificationAdditionalData: NotificationAdditionalDataSchema,
    NotificationOfChargebackNotificationRequest: NotificationOfChargebackNotificationRequestSchema,
    NotificationOfFraudNotificationRequest: NotificationOfFraudNotificationRequestSchema,
    NotificationRequest: NotificationRequestSchema,
    NotificationRequestItem: NotificationRequestItemSchema,
    NotificationRequestItemWrapper: NotificationRequestItemWrapperSchema,
    PaidoutReversedNotificationRequest: PaidoutReversedNotificationRequestSchema,
    PaidoutReversedNotificationRequestItem: PaidoutReversedNotificationRequestItemSchema,
    PaidoutReversedNotificationRequestItemWrapper:
      PaidoutReversedNotificationRequestItemWrapperSchema,
    PayoutAdditionalData: PayoutAdditionalDataSchema,
    PayoutNotificationRequest: PayoutNotificationRequestSchema,
    PayoutNotificationRequestItem: PayoutNotificationRequestItemSchema,
    PayoutNotificationRequestItemWrapper: PayoutNotificationRequestItemWrapperSchema,
    PrearbitrationAcceptedNotificationRequest: PrearbitrationAcceptedNotificationRequestSchema,
    PrearbitrationDeclineNotificationRequest: PrearbitrationDeclineNotificationRequestSchema,
    PrearbitrationIssuerWithdrawnNotificationRequest:
      PrearbitrationIssuerWithdrawnNotificationRequestSchema,
    PrearbitrationLostNotificationRequest: PrearbitrationLostNotificationRequestSchema,
    PrearbitrationOpenNotificationRequest: PrearbitrationOpenNotificationRequestSchema,
    PrearbitrationSchemeArbitrationNotificationRequest:
      PrearbitrationSchemeArbitrationNotificationRequestSchema,
    PrearbitrationWonNotificationRequest: PrearbitrationWonNotificationRequestSchema,
    RecurringContractNotificationAdditionalData: RecurringContractNotificationAdditionalDataSchema,
    RecurringContractNotificationRequest: RecurringContractNotificationRequestSchema,
    RecurringContractNotificationRequestItem: RecurringContractNotificationRequestItemSchema,
    RecurringContractNotificationRequestItemWrapper:
      RecurringContractNotificationRequestItemWrapperSchema,
    RefundAdditionalData: RefundAdditionalDataSchema,
    RefundCaptureFailedNotificationRequest: RefundCaptureFailedNotificationRequestSchema,
    RefundCaptureFailedNotificationRequestItem: RefundCaptureFailedNotificationRequestItemSchema,
    RefundCaptureFailedNotificationRequestItemWrapper:
      RefundCaptureFailedNotificationRequestItemWrapperSchema,
    RefundFailedAdditionalData: RefundFailedAdditionalDataSchema,
    RefundNotClearedNotificationRequest: RefundNotClearedNotificationRequestSchema,
    RefundNotClearedNotificationRequestItem: RefundNotClearedNotificationRequestItemSchema,
    RefundNotClearedNotificationRequestItemWrapper:
      RefundNotClearedNotificationRequestItemWrapperSchema,
    RefundNotificationRequest: RefundNotificationRequestSchema,
    RefundNotificationRequestItem: RefundNotificationRequestItemSchema,
    RefundNotificationRequestItemWrapper: RefundNotificationRequestItemWrapperSchema,
    RefundWithDataAdditionalData: RefundWithDataAdditionalDataSchema,
    RefundWithDataNotificationRequest: RefundWithDataNotificationRequestSchema,
    RefundWithDataNotificationRequestItem: RefundWithDataNotificationRequestItemSchema,
    RefundWithDataNotificationRequestItemWrapper:
      RefundWithDataNotificationRequestItemWrapperSchema,
    ReportAdditionalData: ReportAdditionalDataSchema,
    ReportAvailableNotificationRequest: ReportAvailableNotificationRequestSchema,
    ReportAvailableNotificationRequestItem: ReportAvailableNotificationRequestItemSchema,
    ReportAvailableNotificationRequestItemWrapper:
      ReportAvailableNotificationRequestItemWrapperSchema,
    RequestForInformationNotificationRequest: RequestForInformationNotificationRequestSchema,
    ReversalAdditionalData: ReversalAdditionalDataSchema,
    ReversalNotificationRequest: ReversalNotificationRequestSchema,
    ReversalNotificationRequestItem: ReversalNotificationRequestItemSchema,
    ReversalNotificationRequestItemWrapper: ReversalNotificationRequestItemWrapperSchema,
    SchemeArbitrationLostNotificationRequest: SchemeArbitrationLostNotificationRequestSchema,
    SchemeArbitrationWonNotificationRequest: SchemeArbitrationWonNotificationRequestSchema,
    SecondChargebackNotificationRequest: SecondChargebackNotificationRequestSchema,
    SettledReversedNotificationRequest: SettledReversedNotificationRequestSchema,
    SettledReversedNotificationRequestItem: SettledReversedNotificationRequestItemSchema,
    SettledReversedNotificationRequestItemWrapper:
      SettledReversedNotificationRequestItemWrapperSchema,
    SettlementReversalAdditionalData: SettlementReversalAdditionalDataSchema,
  })
  .post('/webhooks/ACH_NOTIFICATION_OF_CHANGE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AchNotificationOfChangeNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Other webhooks'],
      summary: 'ACH Notification of Change',
      description:
        'An ACH Notification of Change was processed regarding changed bank account details.',
      operationId: 'post-ACH_NOTIFICATION_OF_CHANGE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/AUTHORISATION', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorisationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of authorisation request',
      description:
        'The result of the [authorisation request](https://docs.adyen.com/api-explorer/#/Payment/latest/post/authorise).',
      operationId: 'post-AUTHORISATION',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/AUTHORISATION_ADJUSTMENT', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorisationAdjustmentNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of payment authorisation adjustment request',
      description:
        'The result of the request to [adjust the authorised amount](https://docs.adyen.com/online-payments/adjust-authorisation) sent through the [/adjustAuthorisation](https://docs.adyen.com/api-explorer/#/Payment/latest/post/adjustAuthorisation) endpoint.',
      operationId: 'post-AUTHORISATION_ADJUSTMENT',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/AUTORESCUE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AutoRescueNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Auto Rescue process ended',
      description:
        'The [Auto Rescue process](https://docs.adyen.com/online-payments/auto-rescue#rescue-process-ended) ended.',
      operationId: 'post-AUTORESCUE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CANCELLATION', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancellationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of cancel request',
      description:
        'The result of the request to [cancel a payment](https://docs.adyen.com/online-payments/cancel).',
      operationId: 'post-CANCELLATION',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CANCEL_AUTORESCUE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AutoRescueNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Auto Rescue process canceled',
      description:
        'The [Auto Rescue process](https://docs.adyen.com/online-payments/auto-rescue) was canceled.',
      operationId: 'post-CANCEL_AUTORESCUE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CANCEL_OR_REFUND', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelOrRefundNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of cancel or refund request',
      description:
        'The result of the request to [cancel or refund a payment](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel-or-refund).',
      operationId: 'post-CANCEL_OR_REFUND',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CAPTURE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CaptureNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of capture request',
      description:
        'The result of the request to [capture a payment](https://docs.adyen.com/online-payments/capture).',
      operationId: 'post-CAPTURE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CAPTURE_FAILED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundCaptureFailedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Capture request failed due to scheme rejection',
      description:
        'The capture request [failed due to rejection by the card scheme](https://docs.adyen.com/online-payments/capture#failed-capture).',
      operationId: 'post-CAPTURE_FAILED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CHARGEBACK', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChargebackNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Payment charged back',
      description:
        'The payment was [charged back](https://docs.adyen.com/risk-management/disputes-api/dispute-notifications#chargeback), and the funds were deducted from your account.',
      operationId: 'post-CHARGEBACK',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/CHARGEBACK_REVERSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChargebackReversedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Chargeback successfully defended',
      description:
        'The chargeback was successfully [defended](https://docs.adyen.com/risk-management/understanding-disputes/defense-requirements) towards the issuing bank. This stage is not final. If the issuing bank presents a second chargeback, you can still lose the chargeback case.',
      operationId: 'post-CHARGEBACK_REVERSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/DIRECT_DEBIT_NOTICE_OF_CHANGE_NOTIFICATION', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DirectDebitNoticeOfChangeNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Other webhooks'],
      summary: 'Direct Debit Notice of Change Notification',
      description:
        'A Notice of Change (NOC) was processed for an update to bank account details. This applies to both ACH Direct Debit and EFT PAD transactions.',
      operationId: 'post-DIRECT_DEBIT_NOTICE_OF_CHANGE_NOTIFICATION',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/DISPUTE_DEFENSE_PERIOD_ENDED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisputeDefensePeriodEndedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Dispute defense period ended',
      description:
        'You have not defended the dispute within the timeframe, or the defense period ended because you accepted liability for the chargeback and will not defend the dispute.',
      operationId: 'post-DISPUTE_DEFENSE_PERIOD_ENDED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/EXPIRE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExpireNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Authorisation expired',
      description: 'The remaining uncaptured amount expired',
      operationId: 'post-EXPIRE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/INFORMATION_SUPPLIED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InformationSuppliedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Defense documents uploaded or dispute auto-defended',
      description:
        'You have successfully uploaded your dispute defense documents, or Adyen has auto-defended the dispute.',
      operationId: 'post-INFORMATION_SUPPLIED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ISSUER_COMMENTS', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuerCommentsNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Issuer included comments',
      description:
        'The issuer included [free-text comments](https://docs.adyen.com/risk-management/disputes-api/dispute-notifications/issuer-comments) with relevant information about the dispute process, such as why the issuer decided to initiate or continue the dispute. You can receive issuer comments for chargebacks and pre-arbitration cases.',
      operationId: 'post-ISSUER_COMMENTS',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ISSUER_RESPONSE_TIMEFRAME_EXPIRED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuerResponseTimeframeExpiredNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Issuer accepted defense or did not respond',
      description:
        'The issuer accepted your [defense of the dispute](https://docs.adyen.com/risk-management/manage-disputes/#defending-disputes) or [did not respond in time](https://docs.adyen.com/risk-management/understanding-disputes/dispute-timeframes/).',
      operationId: 'post-ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/MANUAL_REVIEW_ACCEPT', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Manual review accepted',
      description:
        'The [manual review](https://docs.adyen.com/risk-management/case-management) was accepted.',
      operationId: 'post-MANUAL_REVIEW_ACCEPT',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/MANUAL_REVIEW_REJECT', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Manual review rejected',
      description:
        'The [manual review](https://docs.adyen.com/risk-management/case-management) was rejected.',
      operationId: 'post-MANUAL_REVIEW_REJECT',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/NOTIFICATION_OF_CHARGEBACK', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationOfChargebackNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Dispute process opened',
      description:
        'The [dispute process](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) was opened. You should investigate the dispute and [supply the defense documents](https://docs.adyen.com/risk-management/disputes-api#supply-dispute-defense-documents).',
      operationId: 'post-NOTIFICATION_OF_CHARGEBACK',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/NOTIFICATION_OF_FRAUD', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationOfFraudNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Issuer sent fraud alert notification',
      description:
        'The issuer sent a [fraud alert notification](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) to schemes and to processors. Visa calls them TC40 and Mastercard calls them System to Avoid Fraud Effectively (SAFE). These are informational notifications from Adyen, providing you the opportunity to take action, such as blocking a shopper or issuing a refund before a chargeback happens.',
      operationId: 'post-NOTIFICATION_OF_FRAUD',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/OFFER_CLOSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Offer expired',
      description:
        'The offer expired, for example, because the shopper abandoned the session. For cards, offers expire after 12 hours by default.',
      operationId: 'post-OFFER_CLOSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ORDER_CLOSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of last partial payment for order',
      description:
        'The result of the last [partial payment](https://docs.adyen.com/online-payments/partial-payments) for the order.',
      operationId: 'post-ORDER_CLOSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ORDER_OPENED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'First partial payment request for order',
      description:
        'The first [partial payment](https://docs.adyen.com/online-payments/partial-payments) was made, and the order was created.',
      operationId: 'post-ORDER_OPENED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PAIDOUT_REVERSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaidoutReversedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Payout (deprecated)'],
      summary: 'Financial institution rejected payout',
      description:
        '> This webhook is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nThe financial institution [rejected the payout](https://docs.adyen.com/online-payments/online-payouts/payout-webhook). We will return the funds back to your account. \nThe reason field contains the bank statement description if present.',
      operationId: 'post-PAIDOUT_REVERSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PAYOUT_DECLINE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Payout (deprecated)'],
      summary: 'Payout declined',
      description:
        '> This webhook is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n[Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nThe [payout was declined](https://docs.adyen.com/online-payments/online-payouts/confirm-or-decline-payout).',
      operationId: 'post-PAYOUT_DECLINE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PAYOUT_EXPIRE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Payout (deprecated)'],
      summary: 'Payout expired',
      description:
        '> This webhook is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n[Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nThe [payout expired](https://docs.adyen.com/online-payments/online-payouts/payout-webhook/#payouts-to-bank-accounts-or-wallets).',
      operationId: 'post-PAYOUT_EXPIRE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PAYOUT_THIRDPARTY', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Payout (deprecated)'],
      summary: 'Result of payout request',
      description:
        '> This webhook is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n[Transfer Webhooks](https://docs.adyen.com/api-explorer/transfer-webhooks/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nThe result of the [payout request](https://docs.adyen.com/online-payments/online-payouts).',
      operationId: 'post-PAYOUT_THIRDPARTY',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/POSTPONED_REFUND', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Refund postponed until after payment capture',
      description:
        'The refund was postponed until after [payment capture](https://docs.adyen.com/online-payments/capture). To enable this notification, contact our [Support Team](https://www.adyen.help/hc/en-us/requests/new).',
      operationId: 'post-POSTPONED_REFUND',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PREARBITRATION_ACCEPTED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationAcceptedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'The pre-arbitration case was accepted',
      description:
        'The [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case was accepted.',
      operationId: 'post-PREARBITRATION_ACCEPTED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PREARBITRATION_DECLINED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationDeclineNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'The pre-arbitration case was declined',
      description:
        'The [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case was declined.',
      operationId: 'post-PREARBITRATION_DECLINED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PREARBITRATION_ISSUER_WITHDRAWN', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationIssuerWithdrawnNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'The pre-arbitration case was withdrawn by the issuer',
      description:
        'The [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case was withdrawn by the issuer.',
      operationId: 'post-PREARBITRATION_ISSUER_WITHDRAWN',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PREARBITRATION_LOST', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationLostNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: "Cardholder's bank declined pre-arbitration case",
      description:
        "The cardholder's bank declined the [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case.",
      operationId: 'post-PREARBITRATION_LOST',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PREARBITRATION_OPEN', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationOpenNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: "Cardholder's bank opened the pre-arbitration case",
      description:
        "The cardholder's bank opened the [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case.",
      operationId: 'post-PREARBITRATION_OPEN',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PREARBITRATION_WON', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationWonNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: "Cardholder's bank accepted pre-arbitration case",
      description:
        "The cardholder's bank accepted the [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case.",
      operationId: 'post-PREARBITRATION_WON',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/RECURRING_CONTRACT', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecurringContractNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Additional configuration'],
      summary: 'Recurring contract created',
      description:
        'A recurring contract has been created. [Enable this webhook](https://docs.adyen.com/development-resources/webhooks/webhook-types#non-default-event-codes) in your Customer Area.',
      operationId: 'post-RECURRING_CONTRACT',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REFUND', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of refund request',
      description:
        'The result of the request to [refund a payment](https://docs.adyen.com/online-payments/refund).',
      operationId: 'post-REFUND',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REFUNDED_REVERSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModificationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Refunded amount reversed',
      description:
        'The refunded amount was [reversed](https://docs.adyen.com/online-payments/refund#refunded-reversed) and returned to your bank account.',
      operationId: 'post-REFUNDED_REVERSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REFUND_FAILED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundCaptureFailedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Refund failed due to scheme rejection',
      description:
        'The refund [failed due to rejection by the card scheme](https://docs.adyen.com/online-payments/refund#refund-failed).',
      operationId: 'post-REFUND_FAILED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REFUND_NOT_CLEARED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundNotClearedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Refund failed to clear',
      description:
        "A refund hasn't been settled because the acquirer hasn't processed the refund 30 days after initiation. However, the customer has received the funds. This webhook is available for all payment methods for merchants on Sales Day Payout. [Enable this webhook](https://docs.adyen.com/development-resources/webhooks/webhook-types#non-default-event-codes) in your Customer Area.",
      operationId: 'post-REFUND_NOT_CLEARED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REFUND_WITH_DATA', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundWithDataNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of refund request with data',
      description:
        'The result of the request to [refund with data](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/refund#unreferenced-refund).',
      operationId: 'post-REFUND_WITH_DATA',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REPORT_AVAILABLE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportAvailableNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Report available',
      description: 'The report is generated and ready to be downloaded.',
      operationId: 'post-REPORT_AVAILABLE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REQUEST_FOR_INFORMATION', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestForInformationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Issuer opened Request for Information (RFI)',
      description:
        'The issuer opened a [Request for Information (RFI)](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process). You should [supply defense documents](https://docs.adyen.com/risk-management/disputes-api#supply-dispute-defense-documents) to help shopper understand the charge.',
      operationId: 'post-REQUEST_FOR_INFORMATION',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REVERSAL', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReversalNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of reversal request',
      description:
        'The result of a reversal request. The `modification.action` field indicates whether the original payment was cancelled or refunded, or an authorised refund was cancelled.',
      operationId: 'post-REVERSAL',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/SCHEME_ARBITRATION', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrearbitrationSchemeArbitrationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'The pre-arbitration case was escalated to scheme arbitration by the issuer',
      description:
        'The [pre-arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process) case was escalated by the issuer.',
      operationId: 'post-SCHEME_ARBITRATION',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/SCHEME_ARBITRATION_LOST', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SchemeArbitrationLostNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'The scheme has ruled in favor of the issuer.',
      description:
        'The pre-arbitration case was escalated to [scheme arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process), and the case was lost. The payment scheme has ruled that you are liable for the dispute.',
      operationId: 'post-SCHEME_ARBITRATION_LOST',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/SCHEME_ARBITRATION_WON', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SchemeArbitrationWonNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'The scheme has ruled in your favor.',
      description:
        'The pre-arbitration case was escalated to [scheme arbitration](https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow#dispute-process), and the case was won. The payment scheme has ruled that the issuer is liable for the dispute. The dispute is closed.',
      operationId: 'post-SCHEME_ARBITRATION_WON',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/SECOND_CHARGEBACK', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecondChargebackNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Dispute'],
      summary: 'Issuing bank declined chargeback defense',
      description:
        'The issuing bank declined the material submitted during [defense of the original chargeback](https://docs.adyen.com/risk-management/understanding-disputes/defense-requirements). The disputed amount is deducted from your account.',
      operationId: 'post-SECOND_CHARGEBACK',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/SETTLED_REVERSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SettledReversedNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Capture settlement reversed',
      description:
        "A debit that reverses a **settled** transaction for which Adyen hasn't received the funds from the card scheme or payment method within 30 days of capture. This webhook is available for all payment methods for merchants on Sales Day Payout. [Enable this webhook](https://docs.adyen.com/development-resources/webhooks/webhook-types#non-default-event-codes) in your Customer Area.",
      operationId: 'post-SETTLED_REVERSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/TECHNICAL_CANCEL', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModificationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of technical cancel request',
      description:
        'The result of the [technical cancel](https://docs.adyen.com/online-payments/cancel#technical-cancel-webhook) request.',
      operationId: 'post-TECHNICAL_CANCEL',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/VOID_PENDING_REFUND', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModificationNotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Standard'],
      summary: 'Result of request to cancel POS refund',
      description:
        'The result of the request to [cancel a POS refund](https://docs.adyen.com/point-of-sale/refund-payment/cancel-a-pos-refund-request).',
      operationId: 'post-VOID_PENDING_REFUND',
      security: [{ BasicAuth: [] }],
    },
  })
