import { Elysia } from 'elysia'
import {
  AccountCloseNotificationSchema,
  AccountCreateNotificationSchema,
  AccountEventSchema,
  AccountFundsBelowThresholdNotificationSchema,
  AccountFundsBelowThresholdNotificationContentSchema,
  AccountHolderCreateNotificationSchema,
  AccountHolderDetailsSchema,
  AccountHolderPayoutNotificationSchema,
  AccountHolderPayoutNotificationContentSchema,
  AccountHolderStatusSchema,
  AccountHolderStatusChangeNotificationSchema,
  AccountHolderStatusChangeNotificationContentSchema,
  AccountHolderStoreStatusChangeNotificationSchema,
  AccountHolderStoreStatusChangeNotificationContentSchema,
  AccountHolderUpcomingDeadlineNotificationSchema,
  AccountHolderUpcomingDeadlineNotificationContentSchema,
  AccountHolderUpdateNotificationSchema,
  AccountHolderVerificationNotificationSchema,
  AccountHolderVerificationNotificationContentSchema,
  AccountPayoutStateSchema,
  AccountProcessingStateSchema,
  AccountUpdateNotificationSchema,
  AmountSchema,
  BankAccountDetailSchema,
  BeneficiarySetupNotificationSchema,
  BeneficiarySetupNotificationContentSchema,
  BusinessDetailsSchema,
  CloseAccountResponseSchema,
  CompensateNegativeBalanceNotificationSchema,
  CompensateNegativeBalanceNotificationContentSchema,
  CompensateNegativeBalanceNotificationRecordSchema,
  CreateAccountHolderResponseSchema,
  CreateAccountResponseSchema,
  DirectDebitInitiatedNotificationSchema,
  DirectDebitInitiatedNotificationContentSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  IndividualDetailsSchema,
  KYCCheckResultSchema,
  KYCCheckStatusDataSchema,
  KYCCheckSummarySchema,
  KYCLegalArrangementCheckResultSchema,
  KYCLegalArrangementEntityCheckResultSchema,
  KYCPayoutMethodCheckResultSchema,
  KYCShareholderCheckResultSchema,
  KYCSignatoryCheckResultSchema,
  KYCUltimateParentCompanyCheckResultSchema,
  KYCVerificationResultSchema,
  LegalArrangementDetailSchema,
  LegalArrangementEntityDetailSchema,
  LocalDateSchema,
  MessageSchema,
  NotificationErrorContainerSchema,
  NotificationResponseSchema,
  OperationStatusSchema,
  PaymentFailureNotificationSchema,
  PaymentFailureNotificationContentSchema,
  PayoutMethodSchema,
  PayoutScheduleResponseSchema,
  PersonalDocumentDataSchema,
  RefundFundsTransferNotificationSchema,
  RefundFundsTransferNotificationContentSchema,
  RefundResultSchema,
  ReportAvailableNotificationSchema,
  ReportAvailableNotificationContentSchema,
  ScheduledRefundsNotificationSchema,
  ScheduledRefundsNotificationContentSchema,
  ShareholderContactSchema,
  SignatoryContactSchema,
  SplitSchema,
  SplitAmountSchema,
  StoreDetailSchema,
  TransactionSchema,
  TransferFundsNotificationSchema,
  TransferFundsNotificationContentSchema,
  UltimateParentCompanySchema,
  UltimateParentCompanyBusinessDetailsSchema,
  UpdateAccountHolderResponseSchema,
  UpdateAccountResponseSchema,
  ViasAddressSchema,
  ViasNameSchema,
  ViasPersonalDataSchema,
  ViasPhoneNumberSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AccountCloseNotification: AccountCloseNotificationSchema,
    AccountCreateNotification: AccountCreateNotificationSchema,
    AccountEvent: AccountEventSchema,
    AccountFundsBelowThresholdNotification: AccountFundsBelowThresholdNotificationSchema,
    AccountFundsBelowThresholdNotificationContent:
      AccountFundsBelowThresholdNotificationContentSchema,
    AccountHolderCreateNotification: AccountHolderCreateNotificationSchema,
    AccountHolderDetails: AccountHolderDetailsSchema,
    AccountHolderPayoutNotification: AccountHolderPayoutNotificationSchema,
    AccountHolderPayoutNotificationContent: AccountHolderPayoutNotificationContentSchema,
    AccountHolderStatus: AccountHolderStatusSchema,
    AccountHolderStatusChangeNotification: AccountHolderStatusChangeNotificationSchema,
    AccountHolderStatusChangeNotificationContent:
      AccountHolderStatusChangeNotificationContentSchema,
    AccountHolderStoreStatusChangeNotification: AccountHolderStoreStatusChangeNotificationSchema,
    AccountHolderStoreStatusChangeNotificationContent:
      AccountHolderStoreStatusChangeNotificationContentSchema,
    AccountHolderUpcomingDeadlineNotification: AccountHolderUpcomingDeadlineNotificationSchema,
    AccountHolderUpcomingDeadlineNotificationContent:
      AccountHolderUpcomingDeadlineNotificationContentSchema,
    AccountHolderUpdateNotification: AccountHolderUpdateNotificationSchema,
    AccountHolderVerificationNotification: AccountHolderVerificationNotificationSchema,
    AccountHolderVerificationNotificationContent:
      AccountHolderVerificationNotificationContentSchema,
    AccountPayoutState: AccountPayoutStateSchema,
    AccountProcessingState: AccountProcessingStateSchema,
    AccountUpdateNotification: AccountUpdateNotificationSchema,
    Amount: AmountSchema,
    BankAccountDetail: BankAccountDetailSchema,
    BeneficiarySetupNotification: BeneficiarySetupNotificationSchema,
    BeneficiarySetupNotificationContent: BeneficiarySetupNotificationContentSchema,
    BusinessDetails: BusinessDetailsSchema,
    CloseAccountResponse: CloseAccountResponseSchema,
    CompensateNegativeBalanceNotification: CompensateNegativeBalanceNotificationSchema,
    CompensateNegativeBalanceNotificationContent:
      CompensateNegativeBalanceNotificationContentSchema,
    CompensateNegativeBalanceNotificationRecord: CompensateNegativeBalanceNotificationRecordSchema,
    CreateAccountHolderResponse: CreateAccountHolderResponseSchema,
    CreateAccountResponse: CreateAccountResponseSchema,
    DirectDebitInitiatedNotification: DirectDebitInitiatedNotificationSchema,
    DirectDebitInitiatedNotificationContent: DirectDebitInitiatedNotificationContentSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    IndividualDetails: IndividualDetailsSchema,
    KYCCheckResult: KYCCheckResultSchema,
    KYCCheckStatusData: KYCCheckStatusDataSchema,
    KYCCheckSummary: KYCCheckSummarySchema,
    KYCLegalArrangementCheckResult: KYCLegalArrangementCheckResultSchema,
    KYCLegalArrangementEntityCheckResult: KYCLegalArrangementEntityCheckResultSchema,
    KYCPayoutMethodCheckResult: KYCPayoutMethodCheckResultSchema,
    KYCShareholderCheckResult: KYCShareholderCheckResultSchema,
    KYCSignatoryCheckResult: KYCSignatoryCheckResultSchema,
    KYCUltimateParentCompanyCheckResult: KYCUltimateParentCompanyCheckResultSchema,
    KYCVerificationResult: KYCVerificationResultSchema,
    LegalArrangementDetail: LegalArrangementDetailSchema,
    LegalArrangementEntityDetail: LegalArrangementEntityDetailSchema,
    LocalDate: LocalDateSchema,
    Message: MessageSchema,
    NotificationErrorContainer: NotificationErrorContainerSchema,
    NotificationResponse: NotificationResponseSchema,
    OperationStatus: OperationStatusSchema,
    PaymentFailureNotification: PaymentFailureNotificationSchema,
    PaymentFailureNotificationContent: PaymentFailureNotificationContentSchema,
    PayoutMethod: PayoutMethodSchema,
    PayoutScheduleResponse: PayoutScheduleResponseSchema,
    PersonalDocumentData: PersonalDocumentDataSchema,
    RefundFundsTransferNotification: RefundFundsTransferNotificationSchema,
    RefundFundsTransferNotificationContent: RefundFundsTransferNotificationContentSchema,
    RefundResult: RefundResultSchema,
    ReportAvailableNotification: ReportAvailableNotificationSchema,
    ReportAvailableNotificationContent: ReportAvailableNotificationContentSchema,
    ScheduledRefundsNotification: ScheduledRefundsNotificationSchema,
    ScheduledRefundsNotificationContent: ScheduledRefundsNotificationContentSchema,
    ShareholderContact: ShareholderContactSchema,
    SignatoryContact: SignatoryContactSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    StoreDetail: StoreDetailSchema,
    Transaction: TransactionSchema,
    TransferFundsNotification: TransferFundsNotificationSchema,
    TransferFundsNotificationContent: TransferFundsNotificationContentSchema,
    UltimateParentCompany: UltimateParentCompanySchema,
    UltimateParentCompanyBusinessDetails: UltimateParentCompanyBusinessDetailsSchema,
    UpdateAccountHolderResponse: UpdateAccountHolderResponseSchema,
    UpdateAccountResponse: UpdateAccountResponseSchema,
    ViasAddress: ViasAddressSchema,
    ViasName: ViasNameSchema,
    ViasPersonalData: ViasPersonalDataSchema,
    ViasPhoneNumber: ViasPhoneNumberSchema,
  })
  .post('/webhooks/ACCOUNT_CLOSED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCloseNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Account closed',
      description:
        'Adyen sends this webhook when [an account is closed](https://docs.adyen.com/api-explorer/#/Account/latest/post/closeAccount).',
      operationId: 'post-ACCOUNT_CLOSED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_CREATED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreateNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Account created',
      description:
        'Adyen sends this webhook when [an account is created](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccount).',
      operationId: 'post-ACCOUNT_CREATED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_FUNDS_BELOW_THRESHOLD', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountFundsBelowThresholdNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: "Liable account's funds are below configured threshold",
      description:
        'Adyen sends this notification when the current funds of your liable account are below the configured threshold.',
      operationId: 'post-ACCOUNT_FUNDS_BELOW_THRESHOLD',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_CREATED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderCreateNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Account holders'],
      summary: 'Account holder created',
      description:
        'Adyen sends this webhook when [an account holder is created](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder).',
      operationId: 'post-ACCOUNT_HOLDER_CREATED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_PAYOUT', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderPayoutNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: 'Paid out to account holder',
      description:
        'Adyen sends this notification when a [payout request](https://docs.adyen.com/api-explorer/#/Fund/latest/post/payoutAccountHolder) to an account holder is processed and the payout is scheduled.',
      operationId: 'post-ACCOUNT_HOLDER_PAYOUT',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_STATUS_CHANGE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderStatusChangeNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Account holders'],
      summary: 'Account holder status changed',
      description:
        'Adyen sends this webhook when [the status of an account holder is changed](https://docs.adyen.com/api-explorer/#/Account/latest/post/updateAccountHolderState).',
      operationId: 'post-ACCOUNT_HOLDER_STATUS_CHANGE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_STORE_STATUS_CHANGE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderStoreStatusChangeNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Account holders'],
      summary: 'Store status changed',
      description:
        'Adyen sends this webhook when [the status of a store](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__reqParam_accountHolderDetails-storeDetails-status) associated with an account holder is changed.',
      operationId: 'post-ACCOUNT_HOLDER_STORE_STATUS_CHANGE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_UPCOMING_DEADLINE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderUpcomingDeadlineNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Account holders'],
      summary: 'Upcoming deadline',
      description:
        "Adyen sends this notification when an account holder's deadline to fulfill the requirements of a specific event is coming up.",
      operationId: 'post-ACCOUNT_HOLDER_UPCOMING_DEADLINE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_UPDATED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderUpdateNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Account holders'],
      summary: 'Account holder updated',
      description:
        'Adyen sends this webhook when [an account holder is updated](https://docs.adyen.com/api-explorer/#/Account/latest/post/updateAccountHolder).',
      operationId: 'post-ACCOUNT_HOLDER_UPDATED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_HOLDER_VERIFICATION', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderVerificationNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Account holders'],
      summary: 'Verification results received',
      description: 'Adyen sends this webhook when verification results are available.',
      operationId: 'post-ACCOUNT_HOLDER_VERIFICATION',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/ACCOUNT_UPDATED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountUpdateNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Account updated',
      description:
        'Adyen sends this webhook when [an account is updated](https://docs.adyen.com/api-explorer/#/Account/latest/post/updateAccount).',
      operationId: 'post-ACCOUNT_UPDATED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/BENEFICIARY_SETUP', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BeneficiarySetupNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: 'Beneficiary defined',
      description:
        'Adyen sends this notification when a [benefactor/beneficiary relationship is created](https://docs.adyen.com/api-explorer/#/Fund/latest/post/transferFunds).',
      operationId: 'post-BENEFICIARY_SETUP',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/COMPENSATE_NEGATIVE_BALANCE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompensateNegativeBalanceNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: 'Negative account balances compensated',
      description:
        "Adyen sends this notification when funds are transferred from your platform's liable account to an overdrawn account to compensate for the overdraft.",
      operationId: 'post-COMPENSATE_NEGATIVE_BALANCE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/DIRECT_DEBIT_INITIATED', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DirectDebitInitiatedNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: 'Automated direct debit initiated',
      description:
        'Adyen sends this notification when a [direct debit is initiated](https://docs.adyen.com/api-explorer/#/Fund/latest/post/debitAccountHolder).',
      operationId: 'post-DIRECT_DEBIT_INITIATED',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/PAYMENT_FAILURE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentFailureNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Other'],
      summary: 'Booking for a capture or refund failed',
      description:
        "Adyen sends this notification when a [split payment](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information) booking for a capture or refund fails. When a booking fails due to an invalid account status or an unknown `accountCode`, the funds are credited or debited to or fromyour platform's liable account instead of the account specified in the split data.",
      operationId: 'post-PAYMENT_FAILURE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REFUND_FUNDS_TRANSFER', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundFundsTransferNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: 'Funds transfer between accounts refunded',
      description:
        'Adyen sends this notification when [funds transferred between accounts are refunded](https://docs.adyen.com/api-explorer/#/Fund/v6/latest/refundFundsTransfer).',
      operationId: 'post-REFUND_FUNDS_TRANSFER',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/REPORT_AVAILABLE', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportAvailableNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Other'],
      summary: 'Report available',
      description:
        'Adyen sends this notification when a report has been generated and it is available for download.',
      operationId: 'post-REPORT_AVAILABLE',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/SCHEDULED_REFUNDS', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScheduledRefundsNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: "'Refund Transfers Not Paid Out' call processed and refunds scheduled",
      description:
        'Adyen sends this notification when a request to [refund transfers that are not yet paid out](https://docs.adyen.com/api-explorer/#/Fund/latest/refundNotPaidOutTransfers) is processed and the associated refunds are scheduled.',
      operationId: 'post-SCHEDULED_REFUNDS',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/TRANSFER_FUNDS', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferFundsNotification',
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Fund management'],
      summary: 'Funds transferred between accounts',
      description:
        'Adyen sends this notification when [funds are transferred between accounts](https://docs.adyen.com/api-explorer/#/Fund/latest/post/transferFunds).',
      operationId: 'post-TRANSFER_FUNDS',
      security: [{ BasicAuth: [] }],
    },
  })
