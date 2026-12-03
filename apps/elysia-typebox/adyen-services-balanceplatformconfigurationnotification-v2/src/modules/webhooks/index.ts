import { Elysia } from 'elysia'
import {
  AccountHolderSchema,
  AccountHolderCapabilitySchema,
  AccountHolderNotificationDataSchema,
  AccountHolderNotificationRequestSchema,
  AccountPayoutAutoApplicationNotificationRequestSchema,
  AccountPayoutAutoApplicationWebhookDataSchema,
  AccountPayoutConfigWebhookDataSchema,
  AccountSupportingEntityCapabilitySchema,
  AddressSchema,
  AmountSchema,
  AuthenticationSchema,
  BalanceSchema,
  BalanceAccountSchema,
  BalanceAccountNotificationDataSchema,
  BalanceAccountNotificationRequestSchema,
  BalancePlatformNotificationResponseSchema,
  BankAccountDetailsSchema,
  BankScoreSignalTriggeredDataSchema,
  BulkAddressSchema,
  CapabilityProblemSchema,
  CapabilityProblemEntitySchema,
  CapabilityProblemEntityRecursiveSchema,
  CapabilitySettingsSchema,
  CardSchema,
  CardConfigurationSchema,
  CardOrderItemSchema,
  CardOrderItemDeliveryStatusSchema,
  CardOrderNotificationRequestSchema,
  ContactDetailsSchema,
  DeliveryAddressSchema,
  DeliveryContactSchema,
  DeviceSchema,
  ExpirySchema,
  IbanAccountIdentificationSchema,
  MandateSchema,
  MandateBankAccountSchema,
  MandateNotificationDataSchema,
  MandateNotificationRequestSchema,
  MandatePartyIdentificationSchema,
  NameSchema,
  NetworkTokenNotificationDataV2Schema,
  NetworkTokenNotificationRequestSchema,
  NetworkTokenRequestorSchema,
  NetworkTokenRiskRuleDataSchema,
  NetworkTokenRiskRuleSourceSchema,
  NetworkTokenTransactionRulesResultSchema,
  NetworkTokenTriggeredRiskRuleSchema,
  PaymentInstrumentSchema,
  PaymentInstrumentNotificationDataSchema,
  PaymentNotificationRequestSchema,
  PayoutScheduleBANotificationRequestSchema,
  PayoutScheduleBPNotificationRequestSchema,
  PayoutScheduleStateNotificationRequestSchema,
  PayoutStateWebhookDataSchema,
  PhoneSchema,
  PhoneNumberSchema,
  PlatformPaymentConfigurationSchema,
  PlatformPayoutConfigWebhookDataSchema,
  RemediatingActionSchema,
  ResourceReferenceSchema,
  ScoreNotificationRequestSchema,
  SweepConfigurationNotificationDataSchema,
  SweepConfigurationNotificationRequestSchema,
  SweepConfigurationV2Schema,
  SweepCounterpartySchema,
  SweepExecutionNotificationDataSchema,
  SweepExecutionNotificationRequestSchema,
  SweepScheduleSchema,
  TokenAuthenticationSchema,
  TopUpConfigurationEventRequestSchema,
  TopUpConfigurationUpdatedEventRequestSchema,
  TopUpUpdatedWebhookDataSchema,
  TopUpWebhookDataSchema,
  UKLocalMandateAccountIdentificationSchema,
  ValidationFactsSchema,
  VerificationDeadlineSchema,
  VerificationErrorSchema,
  VerificationErrorRecursiveSchema,
  WalletSchema,
  WebhookAmountSchema,
  WebhookTopUpAmountSchema,
  WebhookTopUpConfigurationSchema,
  WebhookTopUpConfigurationUpdatedSchema,
  WebhookTopUpCounterpartySchema,
  WebhookTopUpMandateSchema,
  WebhookTopUpTriggerSchema,
  ResultDetailsSchema,
  SweepResultDetailsSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AccountHolder: AccountHolderSchema,
    AccountHolderCapability: AccountHolderCapabilitySchema,
    AccountHolderNotificationData: AccountHolderNotificationDataSchema,
    AccountHolderNotificationRequest: AccountHolderNotificationRequestSchema,
    AccountPayoutAutoApplicationNotificationRequest:
      AccountPayoutAutoApplicationNotificationRequestSchema,
    AccountPayoutAutoApplicationWebhookData: AccountPayoutAutoApplicationWebhookDataSchema,
    AccountPayoutConfigWebhookData: AccountPayoutConfigWebhookDataSchema,
    AccountSupportingEntityCapability: AccountSupportingEntityCapabilitySchema,
    Address: AddressSchema,
    Amount: AmountSchema,
    Authentication: AuthenticationSchema,
    Balance: BalanceSchema,
    BalanceAccount: BalanceAccountSchema,
    BalanceAccountNotificationData: BalanceAccountNotificationDataSchema,
    BalanceAccountNotificationRequest: BalanceAccountNotificationRequestSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    BankAccountDetails: BankAccountDetailsSchema,
    BankScoreSignalTriggeredData: BankScoreSignalTriggeredDataSchema,
    BulkAddress: BulkAddressSchema,
    CapabilityProblem: CapabilityProblemSchema,
    CapabilityProblemEntity: CapabilityProblemEntitySchema,
    CapabilityProblemEntityRecursive: CapabilityProblemEntityRecursiveSchema,
    CapabilitySettings: CapabilitySettingsSchema,
    Card: CardSchema,
    CardConfiguration: CardConfigurationSchema,
    CardOrderItem: CardOrderItemSchema,
    CardOrderItemDeliveryStatus: CardOrderItemDeliveryStatusSchema,
    CardOrderNotificationRequest: CardOrderNotificationRequestSchema,
    ContactDetails: ContactDetailsSchema,
    DeliveryAddress: DeliveryAddressSchema,
    DeliveryContact: DeliveryContactSchema,
    Device: DeviceSchema,
    Expiry: ExpirySchema,
    IbanAccountIdentification: IbanAccountIdentificationSchema,
    Mandate: MandateSchema,
    MandateBankAccount: MandateBankAccountSchema,
    MandateNotificationData: MandateNotificationDataSchema,
    MandateNotificationRequest: MandateNotificationRequestSchema,
    MandatePartyIdentification: MandatePartyIdentificationSchema,
    Name: NameSchema,
    NetworkTokenNotificationDataV2: NetworkTokenNotificationDataV2Schema,
    NetworkTokenNotificationRequest: NetworkTokenNotificationRequestSchema,
    NetworkTokenRequestor: NetworkTokenRequestorSchema,
    NetworkTokenRiskRuleData: NetworkTokenRiskRuleDataSchema,
    NetworkTokenRiskRuleSource: NetworkTokenRiskRuleSourceSchema,
    NetworkTokenTransactionRulesResult: NetworkTokenTransactionRulesResultSchema,
    NetworkTokenTriggeredRiskRule: NetworkTokenTriggeredRiskRuleSchema,
    PaymentInstrument: PaymentInstrumentSchema,
    PaymentInstrumentNotificationData: PaymentInstrumentNotificationDataSchema,
    PaymentNotificationRequest: PaymentNotificationRequestSchema,
    PayoutScheduleBANotificationRequest: PayoutScheduleBANotificationRequestSchema,
    PayoutScheduleBPNotificationRequest: PayoutScheduleBPNotificationRequestSchema,
    PayoutScheduleStateNotificationRequest: PayoutScheduleStateNotificationRequestSchema,
    PayoutStateWebhookData: PayoutStateWebhookDataSchema,
    Phone: PhoneSchema,
    PhoneNumber: PhoneNumberSchema,
    PlatformPaymentConfiguration: PlatformPaymentConfigurationSchema,
    PlatformPayoutConfigWebhookData: PlatformPayoutConfigWebhookDataSchema,
    RemediatingAction: RemediatingActionSchema,
    ResourceReference: ResourceReferenceSchema,
    ScoreNotificationRequest: ScoreNotificationRequestSchema,
    SweepConfigurationNotificationData: SweepConfigurationNotificationDataSchema,
    SweepConfigurationNotificationRequest: SweepConfigurationNotificationRequestSchema,
    SweepConfigurationV2: SweepConfigurationV2Schema,
    SweepCounterparty: SweepCounterpartySchema,
    SweepExecutionNotificationData: SweepExecutionNotificationDataSchema,
    SweepExecutionNotificationRequest: SweepExecutionNotificationRequestSchema,
    SweepSchedule: SweepScheduleSchema,
    TokenAuthentication: TokenAuthenticationSchema,
    TopUpConfigurationEventRequest: TopUpConfigurationEventRequestSchema,
    TopUpConfigurationUpdatedEventRequest: TopUpConfigurationUpdatedEventRequestSchema,
    TopUpUpdatedWebhookData: TopUpUpdatedWebhookDataSchema,
    TopUpWebhookData: TopUpWebhookDataSchema,
    UKLocalMandateAccountIdentification: UKLocalMandateAccountIdentificationSchema,
    ValidationFacts: ValidationFactsSchema,
    VerificationDeadline: VerificationDeadlineSchema,
    VerificationError: VerificationErrorSchema,
    VerificationErrorRecursive: VerificationErrorRecursiveSchema,
    Wallet: WalletSchema,
    WebhookAmount: WebhookAmountSchema,
    WebhookTopUpAmount: WebhookTopUpAmountSchema,
    WebhookTopUpConfiguration: WebhookTopUpConfigurationSchema,
    WebhookTopUpConfigurationUpdated: WebhookTopUpConfigurationUpdatedSchema,
    WebhookTopUpCounterparty: WebhookTopUpCounterpartySchema,
    WebhookTopUpMandate: WebhookTopUpMandateSchema,
    WebhookTopUpTrigger: WebhookTopUpTriggerSchema,
    ResultDetails: ResultDetailsSchema,
    SweepResultDetails: SweepResultDetailsSchema,
  })
  .post('/webhooks/balancePlatform.accountHolder.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Account holder'],
      summary: 'Account holder created',
      description:
        'Adyen sends this webhook when you successfully [create an account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders).',
      operationId: 'post-balancePlatform.accountHolder.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.accountHolder.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Account holder'],
      summary: 'Account holder updated',
      description:
        'Adyen sends this webhook when you successfully [update an account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/patch/accountHolders/_id_).',
      operationId: 'post-balancePlatform.accountHolder.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccount.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BalanceAccountNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Balance account created',
      description:
        'Adyen sends this webhook when you successfully [create a balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts).',
      operationId: 'post-balancePlatform.balanceAccount.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccount.recurringTopUp.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TopUpConfigurationEventRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Recurring top ups'],
      summary: 'Recurring top-up created',
      description:
        'Adyen sends this webhook when a [recurring top-up](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts/_balanceAccountId_/recurringTopUps) is successfully created for a balance account.',
      operationId: 'post-balancePlatform.balanceAccount.recurringTopUp.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccount.recurringTopUp.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TopUpConfigurationEventRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Recurring top ups'],
      summary: 'Recurring top-up deleted',
      description:
        'Adyen sends this webhook when a [recurring top-up](https://docs.adyen.com/api-explorer/balanceplatform/latest/delete/balanceAccounts/_balanceAccountId_/recurringTopUps/_recurringTopUpId_) is successfully deleted from a balance account.',
      operationId: 'post-balancePlatform.balanceAccount.recurringTopUp.deleted',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccount.recurringTopUp.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TopUpConfigurationUpdatedEventRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Recurring top ups'],
      summary: 'Recurring top-up updated',
      description:
        'Adyen sends this webhook when a [recurring top-up](https://docs.adyen.com/api-explorer/balanceplatform/latest/patch/balanceAccounts/_balanceAccountId_/recurringTopUps/_recurringTopUpId_) is successfully updated for a balance account.',
      operationId: 'post-balancePlatform.balanceAccount.recurringTopUp.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccount.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BalanceAccountNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Balance account updated',
      description:
        'Adyen sends this webhook when you successfully [update a balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/patch/balanceAccounts/_id_).',
      operationId: 'post-balancePlatform.balanceAccount.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountPayoutSchedule.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutScheduleBANotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payout schedules'],
      summary: 'Managed payout schedule created on a balance account',
      description:
        'Adyen sends this webhook when you successfully create a managed payout schedule on a balance account.',
      operationId: 'post-balancePlatform.balanceAccountPayoutSchedule.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountPayoutSchedule.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutScheduleBANotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payout schedules'],
      summary: 'Managed payout schedule deleted from a balance account',
      description:
        'Adyen sends this webhook when you successfully delete a payout schedule from a balance account.',
      operationId: 'post-balancePlatform.balanceAccountPayoutSchedule.deleted',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountPayoutSchedule.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutScheduleBANotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payout schedules'],
      summary: 'Managed payout schedule updated on a balance account',
      description:
        'Adyen sends this webhook when you successfully update a managed payout schedule on a balance account.',
      operationId: 'post-balancePlatform.balanceAccountPayoutSchedule.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/webhooks/balancePlatform.balanceAccountPayoutScheduleAutoApplication.failed',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'AccountPayoutAutoApplicationNotificationRequest',
      response: { 200: 'BalancePlatformNotificationResponse' },
      detail: {
        tags: ['Payout schedules'],
        summary: 'Automatic application of a managed payout schedule failed',
        description:
          'Adyen sends this webhook when a managed payout schedule could not be automatically applied to a balance account.',
        operationId: 'post-balancePlatform.balanceAccountPayoutScheduleAutoApplication.failed',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/webhooks/balancePlatform.balanceAccountPayoutScheduleExecution.failed',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'PayoutScheduleStateNotificationRequest',
      response: { 200: 'BalancePlatformNotificationResponse' },
      detail: {
        tags: ['Payout schedules'],
        summary: 'Payout schedule execution failed',
        description: 'Adyen sends this webhook when a scheduled payout execution fails.',
        operationId: 'post-balancePlatform.balanceAccountPayoutScheduleExecution.failed',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/webhooks/balancePlatform.balanceAccountPayoutScheduleExecution.skipped',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'PayoutScheduleStateNotificationRequest',
      response: { 200: 'BalancePlatformNotificationResponse' },
      detail: {
        tags: ['Payout schedules'],
        summary: 'Payout schedule execution skipped',
        description: 'Adyen sends this webhook when a scheduled payout execution is skipped.',
        operationId: 'post-balancePlatform.balanceAccountPayoutScheduleExecution.skipped',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/webhooks/balancePlatform.balanceAccountPayoutScheduleExecution.succeeded',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'PayoutScheduleStateNotificationRequest',
      response: { 200: 'BalancePlatformNotificationResponse' },
      detail: {
        tags: ['Payout schedules'],
        summary: 'Payout schedule execution succeeded',
        description: 'Adyen sends this webhook when a scheduled payout execution succeeds.',
        operationId: 'post-balancePlatform.balanceAccountPayoutScheduleExecution.succeeded',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post('/webhooks/balancePlatform.balanceAccountSweep.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SweepConfigurationNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Sweep created',
      description:
        'Adyen sends this webhook when you successfully [create a sweep](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts/_balanceAccountId_/sweeps).',
      operationId: 'post-balancePlatform.balanceAccountSweep.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountSweep.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SweepConfigurationNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Sweep deleted',
      description:
        'Adyen sends this webhook when you successfully [delete a sweep](https://docs.adyen.com/api-explorer/balanceplatform/latest/delete/balanceAccounts/_balanceAccountId_/sweeps/_sweepId_).',
      operationId: 'post-balancePlatform.balanceAccountSweep.deleted',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountSweep.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SweepConfigurationNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Sweep updated',
      description:
        'Adyen sends this webhook when you successfully [update a sweep](https://docs.adyen.com/api-explorer/balanceplatform/latest/patch/balanceAccounts/_balanceAccountId_/sweeps/_sweepId_).',
      operationId: 'post-balancePlatform.balanceAccountSweep.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountSweepExecution.failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SweepExecutionNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Sweep execution failed',
      description: 'Adyen sends this webhook when a sweep execution fails.',
      operationId: 'post-balancePlatform.balanceAccountSweepExecution.failed',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountSweepExecution.skipped', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SweepExecutionNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Sweep skipped',
      description: 'Adyen sends this webhook when a sweep execution is skipped.',
      operationId: 'post-balancePlatform.balanceAccountSweepExecution.skipped',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balanceAccountSweepExecution.succeeded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SweepExecutionNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balance account'],
      summary: 'Sweep execution succeeded',
      description: 'Adyen sends this webhook when a sweep execution succeeds.',
      operationId: 'post-balancePlatform.balanceAccountSweepExecution.succeeded',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balancePlatformPayoutSchedule.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutScheduleBPNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payout schedules'],
      summary: 'Managed payout schedule created on your balance platform',
      description:
        'Adyen sends this webhook when a managed payout schedule is successfully created on your balance platform.',
      operationId: 'post-balancePlatform.balancePlatformPayoutSchedule.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balancePlatformPayoutSchedule.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutScheduleBPNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payout schedules'],
      summary: 'Managed payout schedule deleted from your balance platform',
      description:
        'Adyen sends this webhook when you successfully delete a payout schedule on a balance platform.',
      operationId: 'post-balancePlatform.balancePlatformPayoutSchedule.deleted',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.balancePlatformPayoutSchedule.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutScheduleBPNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payout schedules'],
      summary: 'Managed payout schedule updated on your balance platform',
      description:
        'Adyen sends this webhook when a managed payout schedule is successfully updated on your balance platform.',
      operationId: 'post-balancePlatform.balancePlatformPayoutSchedule.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.cardorder.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardOrderNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Card order'],
      summary: 'Card order created',
      description:
        'Adyen sends this webhook to indicate a successful creation of a card order after you create a [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments) of `type` **card** and `formFactor` **physical**.',
      operationId: 'post-balancePlatform.cardorder.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.cardorder.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardOrderNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Card order'],
      summary: 'Card order updated',
      description: 'Adyen sends this webhook when there is an update in card order status.',
      operationId: 'post-balancePlatform.cardorder.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.mandate.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MandateNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Direct debit mandates'],
      summary: 'Mandate created',
      description:
        'Adyen sends this webhook when a [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk) is created.',
      operationId: 'post-balancePlatform.mandate.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.mandate.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MandateNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Direct debit mandates'],
      summary: 'Mandate updated',
      description:
        'Adyen sends this webhook when a [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk) is updated.',
      operationId: 'post-balancePlatform.mandate.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.networkToken.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkTokenNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Network token'],
      summary: 'Network token created',
      description:
        'Adyen sends this webhook when you initiate a request for provisioning a network token.',
      operationId: 'post-balancePlatform.networkToken.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.networkToken.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkTokenNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Network token'],
      summary: 'Network token updated',
      description:
        'Adyen sends this webhook when there is an internal status update for the network token during the provisioning process.',
      operationId: 'post-balancePlatform.networkToken.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.paymentInstrument.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payment instrument'],
      summary: 'Payment instrument created',
      description:
        'Adyen sends this webhook when you successfully [create a payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments). \n>The webhook does not include the card number when creating virtual cards. You can only get the card number in the response of the POST [/paymentInstruments](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-card-number) request.',
      operationId: 'post-balancePlatform.paymentInstrument.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.paymentInstrument.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payment instrument'],
      summary: 'Payment instrument updated',
      description:
        'Adyen sends this webhook when you successfully [update a payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/patch/paymentInstruments/_id_). ',
      operationId: 'post-balancePlatform.paymentInstrument.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.score.triggered', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScoreNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Score'],
      summary: 'Score signal triggered',
      description:
        'For merchants who opt in to the Score product, Adyen sends this webhook when a score signal is triggered against an account holder.',
      operationId: 'post-balancePlatform.score.triggered',
      security: [{ BasicAuth: [] }],
    },
  })
