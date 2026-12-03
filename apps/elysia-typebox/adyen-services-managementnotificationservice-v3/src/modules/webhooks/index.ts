import { Elysia } from 'elysia'
import {
  AccountCapabilityDataSchema,
  AccountCreateNotificationDataSchema,
  AccountNotificationResponseSchema,
  AccountUpdateNotificationDataSchema,
  CapabilityProblemSchema,
  CapabilityProblemEntitySchema,
  CapabilityProblemEntityRecursiveSchema,
  MerchantCreatedNotificationRequestSchema,
  MerchantUpdatedNotificationRequestSchema,
  MidServiceNotificationDataSchema,
  PaymentMethodCreatedNotificationRequestSchema,
  PaymentMethodNotificationResponseSchema,
  PaymentMethodRequestRemovedNotificationRequestSchema,
  PaymentMethodScheduledForRemovalNotificationRequestSchema,
  RemediatingActionSchema,
  TerminalAssignmentNotificationRequestSchema,
  TerminalAssignmentNotificationResponseSchema,
  TerminalBoardingDataSchema,
  TerminalBoardingNotificationRequestSchema,
  TerminalBoardingNotificationResponseSchema,
  TerminalSettingsDataSchema,
  TerminalSettingsNotificationRequestSchema,
  TerminalSettingsNotificationResponseSchema,
  VerificationErrorSchema,
  VerificationErrorRecursiveSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AccountCapabilityData: AccountCapabilityDataSchema,
    AccountCreateNotificationData: AccountCreateNotificationDataSchema,
    AccountNotificationResponse: AccountNotificationResponseSchema,
    AccountUpdateNotificationData: AccountUpdateNotificationDataSchema,
    CapabilityProblem: CapabilityProblemSchema,
    CapabilityProblemEntity: CapabilityProblemEntitySchema,
    CapabilityProblemEntityRecursive: CapabilityProblemEntityRecursiveSchema,
    MerchantCreatedNotificationRequest: MerchantCreatedNotificationRequestSchema,
    MerchantUpdatedNotificationRequest: MerchantUpdatedNotificationRequestSchema,
    MidServiceNotificationData: MidServiceNotificationDataSchema,
    PaymentMethodCreatedNotificationRequest: PaymentMethodCreatedNotificationRequestSchema,
    PaymentMethodNotificationResponse: PaymentMethodNotificationResponseSchema,
    PaymentMethodRequestRemovedNotificationRequest:
      PaymentMethodRequestRemovedNotificationRequestSchema,
    PaymentMethodScheduledForRemovalNotificationRequest:
      PaymentMethodScheduledForRemovalNotificationRequestSchema,
    RemediatingAction: RemediatingActionSchema,
    TerminalAssignmentNotificationRequest: TerminalAssignmentNotificationRequestSchema,
    TerminalAssignmentNotificationResponse: TerminalAssignmentNotificationResponseSchema,
    TerminalBoardingData: TerminalBoardingDataSchema,
    TerminalBoardingNotificationRequest: TerminalBoardingNotificationRequestSchema,
    TerminalBoardingNotificationResponse: TerminalBoardingNotificationResponseSchema,
    TerminalSettingsData: TerminalSettingsDataSchema,
    TerminalSettingsNotificationRequest: TerminalSettingsNotificationRequestSchema,
    TerminalSettingsNotificationResponse: TerminalSettingsNotificationResponseSchema,
    VerificationError: VerificationErrorSchema,
    VerificationErrorRecursive: VerificationErrorRecursiveSchema,
  })
  .post('/webhooks/merchant.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MerchantCreatedNotificationRequest',
    response: { 200: 'AccountNotificationResponse' },
    detail: {
      tags: ['Merchant account'],
      summary: 'Merchant account created',
      description:
        'A merchant account [was created](https://docs.adyen.com/api-explorer/#/ManagementService/latest/post/merchants).',
      operationId: 'post-merchant.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/merchant.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MerchantUpdatedNotificationRequest',
    response: { 200: 'AccountNotificationResponse' },
    detail: {
      tags: ['Merchant account'],
      summary: 'Merchant account capability updated',
      description:
        'There were changes to the verification status and capabilities of a [merchant account](https://docs.adyen.com/api-explorer/#/ManagementService/latest/post/merchants). If the verification fails, this webhook includes the errors and the actions that you can take to resolve them.',
      operationId: 'post-merchant.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/paymentMethod.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentMethodCreatedNotificationRequest',
    response: { 200: 'PaymentMethodNotificationResponse' },
    detail: {
      tags: ['Payment method'],
      summary: 'Payment method created',
      description:
        'A request to [add a payment method](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings) was completed.',
      operationId: 'post-paymentMethod.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/paymentMethodRequest.removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentMethodRequestRemovedNotificationRequest',
    response: { 200: 'PaymentMethodNotificationResponse' },
    detail: {
      tags: ['Payment method'],
      summary: 'Payment method request removed',
      description:
        'A request to add a payment method is removed. You must make another request to [add a payment method](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings).',
      operationId: 'post-paymentMethodRequest.removed',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/paymentMethodRequest.scheduledForRemoval', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentMethodScheduledForRemovalNotificationRequest',
    response: { 200: 'PaymentMethodNotificationResponse' },
    detail: {
      tags: ['Payment method'],
      summary: 'Payment method request scheduled for removal',
      description:
        'A request to [add a payment method](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings) will be removed in 30 days. To make sure the payment method is added, provide the missing [KYC information](https://docs.adyen.com/platforms/onboard-users).',
      operationId: 'post-paymentMethodRequest.scheduledForRemoval',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/terminalAssignment.completed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TerminalAssignmentNotificationRequest',
    response: { 200: 'TerminalAssignmentNotificationResponse' },
    detail: {
      tags: ['Terminal management'],
      summary: 'Terminal assignment completed',
      description:
        'A request to [reassign a terminal](https://docs.adyen.com/api-explorer/Management/3/post/terminals/(terminalId)/reassign) was completed.',
      operationId: 'post-terminalAssignment.completed',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/terminalBoarding.triggered', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TerminalBoardingNotificationRequest',
    response: { 200: 'TerminalBoardingNotificationResponse' },
    detail: {
      tags: ['Terminal management'],
      summary: 'Result of terminal boarding',
      description: 'The boarding of a payment terminal succeeded.',
      operationId: 'post-terminalBoarding.triggered',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/terminalSettings.modified', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TerminalSettingsNotificationRequest',
    response: { 200: 'TerminalSettingsNotificationResponse' },
    detail: {
      tags: ['Terminal management'],
      summary: 'Terminal settings updated',
      description:
        'A request to [update terminal settings](https://docs.adyen.com/api-explorer/Management/latest/patch/terminals/(terminalId)/terminalSettings) was completed.',
      operationId: 'post-terminalSettings.modified',
      security: [{ BasicAuth: [] }],
    },
  })
