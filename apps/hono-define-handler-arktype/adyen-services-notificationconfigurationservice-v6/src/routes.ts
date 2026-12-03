import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NotificationEventConfigurationSchema = type({
  eventType: type
    .enumerated(
      'ACCOUNT_CLOSED',
      'ACCOUNT_CREATED',
      'ACCOUNT_FUNDS_BELOW_THRESHOLD',
      'ACCOUNT_HOLDER_CREATED',
      'ACCOUNT_HOLDER_LIMIT_REACHED',
      'ACCOUNT_HOLDER_MIGRATED',
      'ACCOUNT_HOLDER_PAYOUT',
      'ACCOUNT_HOLDER_STATUS_CHANGE',
      'ACCOUNT_HOLDER_STORE_STATUS_CHANGE',
      'ACCOUNT_HOLDER_UPCOMING_DEADLINE',
      'ACCOUNT_HOLDER_UPDATED',
      'ACCOUNT_HOLDER_VERIFICATION',
      'ACCOUNT_UPDATED',
      'BENEFICIARY_SETUP',
      'COMPENSATE_NEGATIVE_BALANCE',
      'DIRECT_DEBIT_INITIATED',
      'FUNDS_MIGRATED',
      'PAYMENT_FAILURE',
      'PENDING_CREDIT',
      'REFUND_FUNDS_TRANSFER',
      'REPORT_AVAILABLE',
      'SCHEDULED_REFUNDS',
      'SCORE_SIGNAL_TRIGGERED',
      'TRANSFER_FUNDS',
      'TRANSFER_NOT_PAIDOUT_TRANSFERS',
    )
    .describe(
      'The type of event.\n\nPossible values: **ACCOUNT_CLOSED**, **ACCOUNT_CREATED**, **ACCOUNT_FUNDS_BELOW_THRESHOLD**, **ACCOUNT_HOLDER_CREATED**, **ACCOUNT_HOLDER_LIMIT_REACHED**, **ACCOUNT_HOLDER_PAYOUT**, **ACCOUNT_HOLDER_STATUS_CHANGE**, **ACCOUNT_HOLDER_STORE_STATUS_CHANGE**, **ACCOUNT_HOLDER_UPCOMING_DEADLINE**, **ACCOUNT_HOLDER_UPDATED**, **ACCOUNT_HOLDER_VERIFICATION**, **ACCOUNT_UPDATED**, **BENEFICIARY_SETUP**, **COMPENSATE_NEGATIVE_BALANCE**, **DIRECT_DEBIT_INITIATED**, **PAYMENT_FAILURE**, **REFUND_FUNDS_TRANSFER**, **REPORT_AVAILABLE**, **SCHEDULED_REFUNDS**, **TRANSFER_FUNDS**.',
    ),
  includeMode: type("'EXCLUDE' | 'INCLUDE'").describe(
    'Indicates whether the specified `eventType` is sent to your webhook endpoint.\nPossible values:\n* **INCLUDE**: Send the specified `eventType`.\n* **EXCLUDE**: Send all event types except the specified `eventType` and other event types with the `includeMode` set to **EXCLUDE**.',
  ),
  '+': 'reject',
})

export type NotificationEventConfiguration = typeof NotificationEventConfigurationSchema.infer

export const NotificationConfigurationDetailsSchema = type({
  'active?': type('boolean').describe('Indicates whether the notification subscription is active.'),
  'apiVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The version of the notification to which you are subscribing. To make sure that your integration can properly process the notification, subscribe to the same version as the API that you're using.",
  ),
  'description?': type('string').describe(
    'A description of the notification subscription configuration.',
  ),
  'eventConfigs?': type(NotificationEventConfigurationSchema)
    .array()
    .describe('Contains objects that define event types and their subscription settings.'),
  'hmacSignatureKey?': type('string').describe(
    'A string with which to salt the notification(s) before hashing. If this field is provided, a hash value will be included under the notification header `HmacSignature` and the hash protocol will be included under the notification header `Protocol`. A notification body along with its `hmacSignatureKey` and `Protocol` can be used to calculate a hash value; matching this hash value with the `HmacSignature` will ensure that the notification body has not been tampered with or corrupted.\n\n>Must be a 32-byte hex-encoded string (i.e. a string containing 64 hexadecimal characters; e.g. "b0ea55c2fe60d4d1d605e9c385e0e7f7e6cafbb939ce07010f31a327a0871f27").\n\nThe omission of this field will preclude the provision of the `HmacSignature` and `Protocol` headers in notification(s).',
  ),
  'notificationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Adyen-generated ID for the entry, returned in the response when you create a notification configuration. Required when updating an existing configuration using [`/updateNotificationConfiguration`](https://docs.adyen.com/api-explorer/#/NotificationConfigurationService/latest/post/updateNotificationConfiguration).',
    ),
  'notifyPassword?': type('string').describe(
    'The password to use when accessing the notifyURL with the specified username.',
  ),
  'notifyURL?': type('string').describe('The URL to which the notifications are to be sent.'),
  'notifyUsername?': type('string').describe('The username to use when accessing the notifyURL.'),
  'sslProtocol?': type("'TLSv12' | 'TLSv13'").describe(
    'The SSL protocol employed by the endpoint.\n>Permitted values: `TLSv12`, `TLSv13`.',
  ),
  '+': 'reject',
})

export type NotificationConfigurationDetails = typeof NotificationConfigurationDetailsSchema.infer

export const CreateNotificationConfigurationRequestSchema = type({
  configurationDetails: NotificationConfigurationDetailsSchema.describe(
    'Details of the prospective notification subscription configuration.',
  ),
  '+': 'reject',
})

export type CreateNotificationConfigurationRequest =
  typeof CreateNotificationConfigurationRequestSchema.infer

export const DeleteNotificationConfigurationRequestSchema = type({
  notificationIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('A list of IDs of the notification subscription configurations to be deleted.'),
  '+': 'reject',
})

export type DeleteNotificationConfigurationRequest =
  typeof DeleteNotificationConfigurationRequestSchema.infer

export const EmptyRequestSchema = type({ '+': 'reject' })

export type EmptyRequest = typeof EmptyRequestSchema.infer

export const FieldTypeSchema = type({
  'field?': type('string').describe('The full name of the property.'),
  'fieldName?': type
    .enumerated(
      'accountCode',
      'accountHolderCode',
      'accountHolderDetails',
      'accountNumber',
      'accountStateType',
      'accountStatus',
      'accountType',
      'address',
      'balanceAccount',
      'balanceAccountActive',
      'balanceAccountCode',
      'balanceAccountId',
      'bankAccount',
      'bankAccountCode',
      'bankAccountName',
      'bankAccountUUID',
      'bankBicSwift',
      'bankCity',
      'bankCode',
      'bankName',
      'bankStatement',
      'branchCode',
      'businessContact',
      'cardToken',
      'checkCode',
      'city',
      'companyRegistration',
      'constitutionalDocument',
      'controller',
      'country',
      'countryCode',
      'currency',
      'currencyCode',
      'dateOfBirth',
      'description',
      'destinationAccountCode',
      'document',
      'documentContent',
      'documentExpirationDate',
      'documentIssuerCountry',
      'documentIssuerState',
      'documentName',
      'documentNumber',
      'documentType',
      'doingBusinessAs',
      'drivingLicence',
      'drivingLicenceBack',
      'drivingLicenceFront',
      'drivingLicense',
      'email',
      'firstName',
      'formType',
      'fullPhoneNumber',
      'gender',
      'hopWebserviceUser',
      'houseNumberOrName',
      'iban',
      'idCard',
      'idCardBack',
      'idCardFront',
      'idNumber',
      'identityDocument',
      'individualDetails',
      'infix',
      'jobTitle',
      'lastName',
      'lastReviewDate',
      'legalArrangement',
      'legalArrangementCode',
      'legalArrangementEntity',
      'legalArrangementEntityCode',
      'legalArrangementLegalForm',
      'legalArrangementMember',
      'legalArrangementMembers',
      'legalArrangementName',
      'legalArrangementReference',
      'legalArrangementRegistrationNumber',
      'legalArrangementTaxNumber',
      'legalArrangementType',
      'legalBusinessName',
      'legalEntity',
      'legalEntityType',
      'linkedViasVirtualAccount',
      'logo',
      'merchantAccount',
      'merchantCategoryCode',
      'merchantHouseNumber',
      'merchantReference',
      'microDeposit',
      'name',
      'nationality',
      'originalReference',
      'ownerCity',
      'ownerCountryCode',
      'ownerDateOfBirth',
      'ownerHouseNumberOrName',
      'ownerName',
      'ownerPostalCode',
      'ownerState',
      'ownerStreet',
      'passport',
      'passportNumber',
      'payoutMethod',
      'payoutMethodCode',
      'payoutSchedule',
      'pciSelfAssessment',
      'personalData',
      'phoneCountryCode',
      'phoneNumber',
      'postalCode',
      'primaryCurrency',
      'reason',
      'registrationNumber',
      'returnUrl',
      'schedule',
      'shareholder',
      'shareholderCode',
      'shareholderCodeAndSignatoryCode',
      'shareholderCodeOrSignatoryCode',
      'shareholderType',
      'shareholderTypes',
      'shopperInteraction',
      'signatory',
      'signatoryCode',
      'socialSecurityNumber',
      'sourceAccountCode',
      'splitAccount',
      'splitConfigurationUUID',
      'splitCurrency',
      'splitValue',
      'splits',
      'stateOrProvince',
      'status',
      'stockExchange',
      'stockNumber',
      'stockTicker',
      'store',
      'storeDetail',
      'storeName',
      'storeReference',
      'street',
      'taxId',
      'tier',
      'tierNumber',
      'transferCode',
      'ultimateParentCompany',
      'ultimateParentCompanyAddressDetails',
      'ultimateParentCompanyAddressDetailsCountry',
      'ultimateParentCompanyBusinessDetails',
      'ultimateParentCompanyBusinessDetailsLegalBusinessName',
      'ultimateParentCompanyBusinessDetailsRegistrationNumber',
      'ultimateParentCompanyCode',
      'ultimateParentCompanyStockExchange',
      'ultimateParentCompanyStockNumber',
      'ultimateParentCompanyStockNumberOrStockTicker',
      'ultimateParentCompanyStockTicker',
      'unknown',
      'value',
      'verificationType',
      'virtualAccount',
      'visaNumber',
      'webAddress',
      'year',
    )
    .describe('The type of the field.'),
  'shareholderCode?': type('string').describe(
    'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
  ),
  '+': 'reject',
})

export type FieldType = typeof FieldTypeSchema.infer

export const ErrorFieldTypeSchema = type({
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The validation error code.',
  ),
  'errorDescription?': type('string').describe('A description of the validation error.'),
  'fieldType?': FieldTypeSchema.describe('The type of error field.'),
  '+': 'reject',
})

export type ErrorFieldType = typeof ErrorFieldTypeSchema.infer

export const ExchangeMessageSchema = type({
  'messageCode?': 'string',
  'messageDescription?': 'string',
  '+': 'reject',
})

export type ExchangeMessage = typeof ExchangeMessageSchema.infer

export const GenericResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GenericResponse = typeof GenericResponseSchema.infer

export const GetNotificationConfigurationListResponseSchema = type({
  'configurations?': type(NotificationConfigurationDetailsSchema)
    .array()
    .describe('Details of the notification subscription configurations.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetNotificationConfigurationListResponse =
  typeof GetNotificationConfigurationListResponseSchema.infer

export const GetNotificationConfigurationRequestSchema = type({
  notificationId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the notification subscription configuration whose details are to be retrieved.',
    ),
  '+': 'reject',
})

export type GetNotificationConfigurationRequest =
  typeof GetNotificationConfigurationRequestSchema.infer

export const GetNotificationConfigurationResponseSchema = type({
  configurationDetails: NotificationConfigurationDetailsSchema.describe(
    'Details of the notification subscription configuration.',
  ),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetNotificationConfigurationResponse =
  typeof GetNotificationConfigurationResponseSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const TestNotificationConfigurationRequestSchema = type({
  'eventTypes?': type(
    type.enumerated(
      'ACCOUNT_CLOSED',
      'ACCOUNT_CREATED',
      'ACCOUNT_FUNDS_BELOW_THRESHOLD',
      'ACCOUNT_HOLDER_CREATED',
      'ACCOUNT_HOLDER_LIMIT_REACHED',
      'ACCOUNT_HOLDER_MIGRATED',
      'ACCOUNT_HOLDER_PAYOUT',
      'ACCOUNT_HOLDER_STATUS_CHANGE',
      'ACCOUNT_HOLDER_STORE_STATUS_CHANGE',
      'ACCOUNT_HOLDER_UPCOMING_DEADLINE',
      'ACCOUNT_HOLDER_UPDATED',
      'ACCOUNT_HOLDER_VERIFICATION',
      'ACCOUNT_UPDATED',
      'BENEFICIARY_SETUP',
      'COMPENSATE_NEGATIVE_BALANCE',
      'DIRECT_DEBIT_INITIATED',
      'FUNDS_MIGRATED',
      'PAYMENT_FAILURE',
      'PENDING_CREDIT',
      'REFUND_FUNDS_TRANSFER',
      'REPORT_AVAILABLE',
      'SCHEDULED_REFUNDS',
      'SCORE_SIGNAL_TRIGGERED',
      'TRANSFER_FUNDS',
      'TRANSFER_NOT_PAIDOUT_TRANSFERS',
    ),
  )
    .array()
    .describe(
      'The event types to test.  If left blank, then all of the configured event types will be tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
    ),
  notificationId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the notification subscription configuration to be tested.'),
  '+': 'reject',
})

export type TestNotificationConfigurationRequest =
  typeof TestNotificationConfigurationRequestSchema.infer

export const TestNotificationConfigurationResponseSchema = type({
  'errorMessages?': type('string[]').describe('Any error messages encountered.'),
  'eventTypes?': type(
    type.enumerated(
      'ACCOUNT_CLOSED',
      'ACCOUNT_CREATED',
      'ACCOUNT_FUNDS_BELOW_THRESHOLD',
      'ACCOUNT_HOLDER_CREATED',
      'ACCOUNT_HOLDER_LIMIT_REACHED',
      'ACCOUNT_HOLDER_MIGRATED',
      'ACCOUNT_HOLDER_PAYOUT',
      'ACCOUNT_HOLDER_STATUS_CHANGE',
      'ACCOUNT_HOLDER_STORE_STATUS_CHANGE',
      'ACCOUNT_HOLDER_UPCOMING_DEADLINE',
      'ACCOUNT_HOLDER_UPDATED',
      'ACCOUNT_HOLDER_VERIFICATION',
      'ACCOUNT_UPDATED',
      'BENEFICIARY_SETUP',
      'COMPENSATE_NEGATIVE_BALANCE',
      'DIRECT_DEBIT_INITIATED',
      'FUNDS_MIGRATED',
      'PAYMENT_FAILURE',
      'PENDING_CREDIT',
      'REFUND_FUNDS_TRANSFER',
      'REPORT_AVAILABLE',
      'SCHEDULED_REFUNDS',
      'SCORE_SIGNAL_TRIGGERED',
      'TRANSFER_FUNDS',
      'TRANSFER_NOT_PAIDOUT_TRANSFERS',
    ),
  )
    .array()
    .describe(
      'The event types that were tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
    ),
  'exchangeMessages?': type(ExchangeMessageSchema)
    .array()
    .describe('The notification message and related response messages.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  notificationId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the notification subscription configuration.'),
  'okMessages?': type('string[]').describe('A list of messages describing the testing steps.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type TestNotificationConfigurationResponse =
  typeof TestNotificationConfigurationResponseSchema.infer

export const UpdateNotificationConfigurationRequestSchema = type({
  configurationDetails: NotificationConfigurationDetailsSchema.describe(
    'Details of the notification subscription configuration to be updated.',
  ),
  '+': 'reject',
})

export type UpdateNotificationConfigurationRequest =
  typeof UpdateNotificationConfigurationRequestSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const PostCreateNotificationConfigurationBasicExample = {
  summary: 'Create a notification configuration',
  value: {
    configurationDetails: {
      active: true,
      description: 'Unique description 123',
      eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
      notifyURL: 'https://www.adyen.com/notification-handler',
      notifyUsername: 'testUserName',
      notifyPassword: 'testPassword',
      sslProtocol: 'TLSv13',
    },
  },
}
export const PostCreateNotificationConfigurationBasic200Example = {
  summary: "Example response for request 'basic'",
  value: {
    pspReference: '8516178952380553',
    configurationDetails: {
      active: true,
      description: 'Unique description 123',
      eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
      notificationId: 28468,
      notifyURL: 'https://www.adyen.com/notification-handler',
      sslProtocol: 'TLSv13',
    },
  },
}
export const PostDeleteNotificationConfigurationsBasicExample = {
  summary: 'Delete a notification configuration',
  description: 'Deletes an existing notification subscription configuration',
  value: { notificationIds: [27891] },
}
export const PostDeleteNotificationConfigurationsBasic200Example = {
  summary: 'Delete a notification configuration',
  description: 'Example response of deleting a notification configuration',
  value: { pspReference: '8516480472498802' },
}
export const PostGetNotificationConfigurationBasicExample = {
  summary: 'Get a notification configuration',
  description: 'Returns the details of the configuration of a notification subscription',
  value: { notificationId: 21259 },
}
export const PostGetNotificationConfigurationBasic200Example = {
  summary: 'Get a notification configuration',
  description: 'Example response with a notification configuration',
  value: {
    pspReference: '8616480378704419',
    configurationDetails: {
      active: true,
      apiVersion: 5,
      description: 'test',
      eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
      notificationId: 50054,
      notifyURL: 'https://www.adyen.com/notification-handler',
      sslProtocol: 'TLSv13',
    },
  },
}
export const PostGetNotificationConfigurationListBasicExample = {
  summary: 'Get a list of configurations',
  description:
    'Returns the details of the configurations of all of the notification subscriptions in the platform of the executing user.',
  value: {},
}
export const PostGetNotificationConfigurationListBasic200Example = {
  summary: 'Get a list of configuration',
  description: 'Example response with a list of notification configurations for the executing user',
  value: {
    pspReference: '8516480437185726',
    configurations: [
      {
        active: true,
        description: 'Unique description 12223',
        eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
        notificationId: 27893,
        notifyURL: 'https://www.adyen.com/notification-handler',
        sslProtocol: 'TLSv13',
      },
      {
        active: true,
        description: 'just testing things',
        eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
        notificationId: 25032,
        notifyURL: 'https://www.adyen.com/notification-handler',
        sslProtocol: 'TLSv13',
      },
    ],
  },
}
export const PostTestNotificationConfigurationBasicExample = {
  summary: 'Test a notification configuration',
  description: 'Returns the test result for a notification subscription',
  value: { eventTypes: ['ACCOUNT_HOLDER_VERIFICATION'], notificationId: 25032 },
}
export const PostTestNotificationConfigurationBasic200Example = {
  summary: 'Test a notification configuration',
  description: 'Example response of a test notification configuration request',
  value: {
    pspReference: '8616480452462678',
    errorMessages: ['The server did not respond with HTTP 2XX'],
    eventTypes: ['ACCOUNT_HOLDER_VERIFICATION'],
    exchangeMessages: [
      { messageCode: 'Number', messageDescription: '1' },
      { messageCode: 'Title', messageDescription: 'Test 1: 8616480452462678' },
    ],
    notificationId: 25032,
    okMessages: ['...', 'ResponseTime_ms: 262', 'ResponseCode: 404'],
  },
}
export const PostUpdateNotificationConfigurationBasicExample = {
  summary: 'Update notification configurations',
  value: {
    configurationDetails: {
      active: false,
      description: 'Test notif config 756',
      eventConfigs: [
        { eventType: 'ACCOUNT_HOLDER_CREATED', includeMode: 'EXCLUDE' },
        { eventType: 'ACCOUNT_CREATED', includeMode: 'INCLUDE' },
      ],
      notificationId: 21259,
      notifyPassword: 'testPassword2',
      notifyURL: 'https://www.adyen.com/notification-handler',
      notifyUsername: 'testUserName2',
      sslProtocol: 'TLSv13',
    },
  },
}
export const PostUpdateNotificationConfigurationBasic200Example = {
  summary: "Example response for request 'basic'",
  value: {
    pspReference: '8516178952580574',
    configurationDetails: {
      active: false,
      description: 'Test notif config 756',
      eventConfigs: [
        { eventType: 'ACCOUNT_CREATED', includeMode: 'INCLUDE' },
        { eventType: 'ACCOUNT_HOLDER_CREATED', includeMode: 'EXCLUDE' },
      ],
      notificationId: 21259,
      notifyURL: 'https://www.adyen.com/notification-handler',
      sslProtocol: 'TLSv13',
    },
  },
}

export const postCreateNotificationConfigurationHandler = defineHandler({
  json: { '~standard': CreateNotificationConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetNotificationConfigurationResponseSchema['~standard'] },
})

export const postDeleteNotificationConfigurationsHandler = defineHandler({
  json: { '~standard': DeleteNotificationConfigurationRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postGetNotificationConfigurationHandler = defineHandler({
  json: { '~standard': GetNotificationConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetNotificationConfigurationResponseSchema['~standard'] },
})

export const postGetNotificationConfigurationListHandler = defineHandler({
  json: { '~standard': EmptyRequestSchema['~standard'] },
  response: { '~standard': GetNotificationConfigurationListResponseSchema['~standard'] },
})

export const postTestNotificationConfigurationHandler = defineHandler({
  json: { '~standard': TestNotificationConfigurationRequestSchema['~standard'] },
  response: { '~standard': TestNotificationConfigurationResponseSchema['~standard'] },
})

export const postUpdateNotificationConfigurationHandler = defineHandler({
  json: { '~standard': UpdateNotificationConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetNotificationConfigurationResponseSchema['~standard'] },
})
