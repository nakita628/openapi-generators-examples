import { Type, type Static } from 'typebox'

export const NotificationEventConfigurationSchema = Type.Object(
  {
    eventType: Type.Union(
      [
        Type.Literal('ACCOUNT_CLOSED'),
        Type.Literal('ACCOUNT_CREATED'),
        Type.Literal('ACCOUNT_FUNDS_BELOW_THRESHOLD'),
        Type.Literal('ACCOUNT_HOLDER_CREATED'),
        Type.Literal('ACCOUNT_HOLDER_LIMIT_REACHED'),
        Type.Literal('ACCOUNT_HOLDER_MIGRATED'),
        Type.Literal('ACCOUNT_HOLDER_PAYOUT'),
        Type.Literal('ACCOUNT_HOLDER_STATUS_CHANGE'),
        Type.Literal('ACCOUNT_HOLDER_STORE_STATUS_CHANGE'),
        Type.Literal('ACCOUNT_HOLDER_UPCOMING_DEADLINE'),
        Type.Literal('ACCOUNT_HOLDER_UPDATED'),
        Type.Literal('ACCOUNT_HOLDER_VERIFICATION'),
        Type.Literal('ACCOUNT_UPDATED'),
        Type.Literal('BENEFICIARY_SETUP'),
        Type.Literal('COMPENSATE_NEGATIVE_BALANCE'),
        Type.Literal('DIRECT_DEBIT_INITIATED'),
        Type.Literal('FUNDS_MIGRATED'),
        Type.Literal('PAYMENT_FAILURE'),
        Type.Literal('PENDING_CREDIT'),
        Type.Literal('REFUND_FUNDS_TRANSFER'),
        Type.Literal('REPORT_AVAILABLE'),
        Type.Literal('SCHEDULED_REFUNDS'),
        Type.Literal('SCORE_SIGNAL_TRIGGERED'),
        Type.Literal('TRANSFER_FUNDS'),
        Type.Literal('TRANSFER_NOT_PAIDOUT_TRANSFERS'),
      ],
      {
        description:
          'The type of event.\n\nPossible values: **ACCOUNT_CLOSED**, **ACCOUNT_CREATED**, **ACCOUNT_FUNDS_BELOW_THRESHOLD**, **ACCOUNT_HOLDER_CREATED**, **ACCOUNT_HOLDER_LIMIT_REACHED**, **ACCOUNT_HOLDER_PAYOUT**, **ACCOUNT_HOLDER_STATUS_CHANGE**, **ACCOUNT_HOLDER_STORE_STATUS_CHANGE**, **ACCOUNT_HOLDER_UPCOMING_DEADLINE**, **ACCOUNT_HOLDER_UPDATED**, **ACCOUNT_HOLDER_VERIFICATION**, **ACCOUNT_UPDATED**, **BENEFICIARY_SETUP**, **COMPENSATE_NEGATIVE_BALANCE**, **DIRECT_DEBIT_INITIATED**, **PAYMENT_FAILURE**, **REFUND_FUNDS_TRANSFER**, **REPORT_AVAILABLE**, **SCHEDULED_REFUNDS**, **TRANSFER_FUNDS**.',
      },
    ),
    includeMode: Type.Union([Type.Literal('EXCLUDE'), Type.Literal('INCLUDE')], {
      description:
        'Indicates whether the specified `eventType` is sent to your webhook endpoint.\nPossible values:\n* **INCLUDE**: Send the specified `eventType`.\n* **EXCLUDE**: Send all event types except the specified `eventType` and other event types with the `includeMode` set to **EXCLUDE**.',
    }),
  },
  { ref: 'NotificationEventConfiguration', additionalProperties: false },
)

export type NotificationEventConfiguration = Static<typeof NotificationEventConfigurationSchema>

export const NotificationConfigurationDetailsSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the notification subscription is active.' }),
    ),
    apiVersion: Type.Optional(
      Type.Integer({
        description:
          "The version of the notification to which you are subscribing. To make sure that your integration can properly process the notification, subscribe to the same version as the API that you're using.",
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the notification subscription configuration.' }),
    ),
    eventConfigs: Type.Optional(
      Type.Array(NotificationEventConfigurationSchema, {
        description: 'Contains objects that define event types and their subscription settings.',
      }),
    ),
    hmacSignatureKey: Type.Optional(
      Type.String({
        description:
          'A string with which to salt the notification(s) before hashing. If this field is provided, a hash value will be included under the notification header `HmacSignature` and the hash protocol will be included under the notification header `Protocol`. A notification body along with its `hmacSignatureKey` and `Protocol` can be used to calculate a hash value; matching this hash value with the `HmacSignature` will ensure that the notification body has not been tampered with or corrupted.\n\n>Must be a 32-byte hex-encoded string (i.e. a string containing 64 hexadecimal characters; e.g. "b0ea55c2fe60d4d1d605e9c385e0e7f7e6cafbb939ce07010f31a327a0871f27").\n\nThe omission of this field will preclude the provision of the `HmacSignature` and `Protocol` headers in notification(s).',
      }),
    ),
    notificationId: Type.Optional(
      Type.Integer({
        description:
          'Adyen-generated ID for the entry, returned in the response when you create a notification configuration. Required when updating an existing configuration using [`/updateNotificationConfiguration`](https://docs.adyen.com/api-explorer/#/NotificationConfigurationService/latest/post/updateNotificationConfiguration).',
      }),
    ),
    notifyPassword: Type.Optional(
      Type.String({
        description:
          'The password to use when accessing the notifyURL with the specified username.',
      }),
    ),
    notifyURL: Type.Optional(
      Type.String({ description: 'The URL to which the notifications are to be sent.' }),
    ),
    notifyUsername: Type.Optional(
      Type.String({ description: 'The username to use when accessing the notifyURL.' }),
    ),
    sslProtocol: Type.Optional(
      Type.Union([Type.Literal('TLSv12'), Type.Literal('TLSv13')], {
        description:
          'The SSL protocol employed by the endpoint.\n>Permitted values: `TLSv12`, `TLSv13`.',
      }),
    ),
  },
  { ref: 'NotificationConfigurationDetails', additionalProperties: false },
)

export type NotificationConfigurationDetails = Static<typeof NotificationConfigurationDetailsSchema>

export const CreateNotificationConfigurationRequestSchema = Type.Object(
  { configurationDetails: NotificationConfigurationDetailsSchema },
  { ref: 'CreateNotificationConfigurationRequest', additionalProperties: false },
)

export type CreateNotificationConfigurationRequest = Static<
  typeof CreateNotificationConfigurationRequestSchema
>

export const DeleteNotificationConfigurationRequestSchema = Type.Object(
  {
    notificationIds: Type.Array(Type.Integer(), {
      description: 'A list of IDs of the notification subscription configurations to be deleted.',
    }),
  },
  { ref: 'DeleteNotificationConfigurationRequest', additionalProperties: false },
)

export type DeleteNotificationConfigurationRequest = Static<
  typeof DeleteNotificationConfigurationRequestSchema
>

export const EmptyRequestSchema = Type.Object(
  {},
  { ref: 'EmptyRequest', additionalProperties: false },
)

export type EmptyRequest = Static<typeof EmptyRequestSchema>

export const FieldTypeSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ description: 'The full name of the property.' })),
    fieldName: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountCode'),
          Type.Literal('accountHolderCode'),
          Type.Literal('accountHolderDetails'),
          Type.Literal('accountNumber'),
          Type.Literal('accountStateType'),
          Type.Literal('accountStatus'),
          Type.Literal('accountType'),
          Type.Literal('address'),
          Type.Literal('balanceAccount'),
          Type.Literal('balanceAccountActive'),
          Type.Literal('balanceAccountCode'),
          Type.Literal('balanceAccountId'),
          Type.Literal('bankAccount'),
          Type.Literal('bankAccountCode'),
          Type.Literal('bankAccountName'),
          Type.Literal('bankAccountUUID'),
          Type.Literal('bankBicSwift'),
          Type.Literal('bankCity'),
          Type.Literal('bankCode'),
          Type.Literal('bankName'),
          Type.Literal('bankStatement'),
          Type.Literal('branchCode'),
          Type.Literal('businessContact'),
          Type.Literal('cardToken'),
          Type.Literal('checkCode'),
          Type.Literal('city'),
          Type.Literal('companyRegistration'),
          Type.Literal('constitutionalDocument'),
          Type.Literal('controller'),
          Type.Literal('country'),
          Type.Literal('countryCode'),
          Type.Literal('currency'),
          Type.Literal('currencyCode'),
          Type.Literal('dateOfBirth'),
          Type.Literal('description'),
          Type.Literal('destinationAccountCode'),
          Type.Literal('document'),
          Type.Literal('documentContent'),
          Type.Literal('documentExpirationDate'),
          Type.Literal('documentIssuerCountry'),
          Type.Literal('documentIssuerState'),
          Type.Literal('documentName'),
          Type.Literal('documentNumber'),
          Type.Literal('documentType'),
          Type.Literal('doingBusinessAs'),
          Type.Literal('drivingLicence'),
          Type.Literal('drivingLicenceBack'),
          Type.Literal('drivingLicenceFront'),
          Type.Literal('drivingLicense'),
          Type.Literal('email'),
          Type.Literal('firstName'),
          Type.Literal('formType'),
          Type.Literal('fullPhoneNumber'),
          Type.Literal('gender'),
          Type.Literal('hopWebserviceUser'),
          Type.Literal('houseNumberOrName'),
          Type.Literal('iban'),
          Type.Literal('idCard'),
          Type.Literal('idCardBack'),
          Type.Literal('idCardFront'),
          Type.Literal('idNumber'),
          Type.Literal('identityDocument'),
          Type.Literal('individualDetails'),
          Type.Literal('infix'),
          Type.Literal('jobTitle'),
          Type.Literal('lastName'),
          Type.Literal('lastReviewDate'),
          Type.Literal('legalArrangement'),
          Type.Literal('legalArrangementCode'),
          Type.Literal('legalArrangementEntity'),
          Type.Literal('legalArrangementEntityCode'),
          Type.Literal('legalArrangementLegalForm'),
          Type.Literal('legalArrangementMember'),
          Type.Literal('legalArrangementMembers'),
          Type.Literal('legalArrangementName'),
          Type.Literal('legalArrangementReference'),
          Type.Literal('legalArrangementRegistrationNumber'),
          Type.Literal('legalArrangementTaxNumber'),
          Type.Literal('legalArrangementType'),
          Type.Literal('legalBusinessName'),
          Type.Literal('legalEntity'),
          Type.Literal('legalEntityType'),
          Type.Literal('linkedViasVirtualAccount'),
          Type.Literal('logo'),
          Type.Literal('merchantAccount'),
          Type.Literal('merchantCategoryCode'),
          Type.Literal('merchantHouseNumber'),
          Type.Literal('merchantReference'),
          Type.Literal('microDeposit'),
          Type.Literal('name'),
          Type.Literal('nationality'),
          Type.Literal('originalReference'),
          Type.Literal('ownerCity'),
          Type.Literal('ownerCountryCode'),
          Type.Literal('ownerDateOfBirth'),
          Type.Literal('ownerHouseNumberOrName'),
          Type.Literal('ownerName'),
          Type.Literal('ownerPostalCode'),
          Type.Literal('ownerState'),
          Type.Literal('ownerStreet'),
          Type.Literal('passport'),
          Type.Literal('passportNumber'),
          Type.Literal('payoutMethod'),
          Type.Literal('payoutMethodCode'),
          Type.Literal('payoutSchedule'),
          Type.Literal('pciSelfAssessment'),
          Type.Literal('personalData'),
          Type.Literal('phoneCountryCode'),
          Type.Literal('phoneNumber'),
          Type.Literal('postalCode'),
          Type.Literal('primaryCurrency'),
          Type.Literal('reason'),
          Type.Literal('registrationNumber'),
          Type.Literal('returnUrl'),
          Type.Literal('schedule'),
          Type.Literal('shareholder'),
          Type.Literal('shareholderCode'),
          Type.Literal('shareholderCodeAndSignatoryCode'),
          Type.Literal('shareholderCodeOrSignatoryCode'),
          Type.Literal('shareholderType'),
          Type.Literal('shareholderTypes'),
          Type.Literal('shopperInteraction'),
          Type.Literal('signatory'),
          Type.Literal('signatoryCode'),
          Type.Literal('socialSecurityNumber'),
          Type.Literal('sourceAccountCode'),
          Type.Literal('splitAccount'),
          Type.Literal('splitConfigurationUUID'),
          Type.Literal('splitCurrency'),
          Type.Literal('splitValue'),
          Type.Literal('splits'),
          Type.Literal('stateOrProvince'),
          Type.Literal('status'),
          Type.Literal('stockExchange'),
          Type.Literal('stockNumber'),
          Type.Literal('stockTicker'),
          Type.Literal('store'),
          Type.Literal('storeDetail'),
          Type.Literal('storeName'),
          Type.Literal('storeReference'),
          Type.Literal('street'),
          Type.Literal('taxId'),
          Type.Literal('tier'),
          Type.Literal('tierNumber'),
          Type.Literal('transferCode'),
          Type.Literal('ultimateParentCompany'),
          Type.Literal('ultimateParentCompanyAddressDetails'),
          Type.Literal('ultimateParentCompanyAddressDetailsCountry'),
          Type.Literal('ultimateParentCompanyBusinessDetails'),
          Type.Literal('ultimateParentCompanyBusinessDetailsLegalBusinessName'),
          Type.Literal('ultimateParentCompanyBusinessDetailsRegistrationNumber'),
          Type.Literal('ultimateParentCompanyCode'),
          Type.Literal('ultimateParentCompanyStockExchange'),
          Type.Literal('ultimateParentCompanyStockNumber'),
          Type.Literal('ultimateParentCompanyStockNumberOrStockTicker'),
          Type.Literal('ultimateParentCompanyStockTicker'),
          Type.Literal('unknown'),
          Type.Literal('value'),
          Type.Literal('verificationType'),
          Type.Literal('virtualAccount'),
          Type.Literal('visaNumber'),
          Type.Literal('webAddress'),
          Type.Literal('year'),
        ],
        { description: 'The type of the field.' },
      ),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { ref: 'FieldType', additionalProperties: false },
)

export type FieldType = Static<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.Integer({ description: 'The validation error code.' })),
    errorDescription: Type.Optional(
      Type.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: Type.Optional(FieldTypeSchema),
  },
  { ref: 'ErrorFieldType', additionalProperties: false },
)

export type ErrorFieldType = Static<typeof ErrorFieldTypeSchema>

export const ExchangeMessageSchema = Type.Object(
  { messageCode: Type.Optional(Type.String()), messageDescription: Type.Optional(Type.String()) },
  { ref: 'ExchangeMessage', additionalProperties: false },
)

export type ExchangeMessage = Static<typeof ExchangeMessageSchema>

export const GenericResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GenericResponse', additionalProperties: false },
)

export type GenericResponse = Static<typeof GenericResponseSchema>

export const GetNotificationConfigurationListResponseSchema = Type.Object(
  {
    configurations: Type.Optional(
      Type.Array(NotificationConfigurationDetailsSchema, {
        description: 'Details of the notification subscription configurations.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetNotificationConfigurationListResponse', additionalProperties: false },
)

export type GetNotificationConfigurationListResponse = Static<
  typeof GetNotificationConfigurationListResponseSchema
>

export const GetNotificationConfigurationRequestSchema = Type.Object(
  {
    notificationId: Type.Integer({
      description:
        'The ID of the notification subscription configuration whose details are to be retrieved.',
    }),
  },
  { ref: 'GetNotificationConfigurationRequest', additionalProperties: false },
)

export type GetNotificationConfigurationRequest = Static<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetNotificationConfigurationResponseSchema = Type.Object(
  {
    configurationDetails: NotificationConfigurationDetailsSchema,
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetNotificationConfigurationResponse', additionalProperties: false },
)

export type GetNotificationConfigurationResponse = Static<
  typeof GetNotificationConfigurationResponseSchema
>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const TestNotificationConfigurationRequestSchema = Type.Object(
  {
    eventTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACCOUNT_CLOSED'),
          Type.Literal('ACCOUNT_CREATED'),
          Type.Literal('ACCOUNT_FUNDS_BELOW_THRESHOLD'),
          Type.Literal('ACCOUNT_HOLDER_CREATED'),
          Type.Literal('ACCOUNT_HOLDER_LIMIT_REACHED'),
          Type.Literal('ACCOUNT_HOLDER_MIGRATED'),
          Type.Literal('ACCOUNT_HOLDER_PAYOUT'),
          Type.Literal('ACCOUNT_HOLDER_STATUS_CHANGE'),
          Type.Literal('ACCOUNT_HOLDER_STORE_STATUS_CHANGE'),
          Type.Literal('ACCOUNT_HOLDER_UPCOMING_DEADLINE'),
          Type.Literal('ACCOUNT_HOLDER_UPDATED'),
          Type.Literal('ACCOUNT_HOLDER_VERIFICATION'),
          Type.Literal('ACCOUNT_UPDATED'),
          Type.Literal('BENEFICIARY_SETUP'),
          Type.Literal('COMPENSATE_NEGATIVE_BALANCE'),
          Type.Literal('DIRECT_DEBIT_INITIATED'),
          Type.Literal('FUNDS_MIGRATED'),
          Type.Literal('PAYMENT_FAILURE'),
          Type.Literal('PENDING_CREDIT'),
          Type.Literal('REFUND_FUNDS_TRANSFER'),
          Type.Literal('REPORT_AVAILABLE'),
          Type.Literal('SCHEDULED_REFUNDS'),
          Type.Literal('SCORE_SIGNAL_TRIGGERED'),
          Type.Literal('TRANSFER_FUNDS'),
          Type.Literal('TRANSFER_NOT_PAIDOUT_TRANSFERS'),
        ]),
        {
          description:
            'The event types to test.  If left blank, then all of the configured event types will be tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
        },
      ),
    ),
    notificationId: Type.Integer({
      description: 'The ID of the notification subscription configuration to be tested.',
    }),
  },
  { ref: 'TestNotificationConfigurationRequest', additionalProperties: false },
)

export type TestNotificationConfigurationRequest = Static<
  typeof TestNotificationConfigurationRequestSchema
>

export const TestNotificationConfigurationResponseSchema = Type.Object(
  {
    errorMessages: Type.Optional(
      Type.Array(Type.String(), { description: 'Any error messages encountered.' }),
    ),
    eventTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACCOUNT_CLOSED'),
          Type.Literal('ACCOUNT_CREATED'),
          Type.Literal('ACCOUNT_FUNDS_BELOW_THRESHOLD'),
          Type.Literal('ACCOUNT_HOLDER_CREATED'),
          Type.Literal('ACCOUNT_HOLDER_LIMIT_REACHED'),
          Type.Literal('ACCOUNT_HOLDER_MIGRATED'),
          Type.Literal('ACCOUNT_HOLDER_PAYOUT'),
          Type.Literal('ACCOUNT_HOLDER_STATUS_CHANGE'),
          Type.Literal('ACCOUNT_HOLDER_STORE_STATUS_CHANGE'),
          Type.Literal('ACCOUNT_HOLDER_UPCOMING_DEADLINE'),
          Type.Literal('ACCOUNT_HOLDER_UPDATED'),
          Type.Literal('ACCOUNT_HOLDER_VERIFICATION'),
          Type.Literal('ACCOUNT_UPDATED'),
          Type.Literal('BENEFICIARY_SETUP'),
          Type.Literal('COMPENSATE_NEGATIVE_BALANCE'),
          Type.Literal('DIRECT_DEBIT_INITIATED'),
          Type.Literal('FUNDS_MIGRATED'),
          Type.Literal('PAYMENT_FAILURE'),
          Type.Literal('PENDING_CREDIT'),
          Type.Literal('REFUND_FUNDS_TRANSFER'),
          Type.Literal('REPORT_AVAILABLE'),
          Type.Literal('SCHEDULED_REFUNDS'),
          Type.Literal('SCORE_SIGNAL_TRIGGERED'),
          Type.Literal('TRANSFER_FUNDS'),
          Type.Literal('TRANSFER_NOT_PAIDOUT_TRANSFERS'),
        ]),
        {
          description:
            'The event types that were tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
        },
      ),
    ),
    exchangeMessages: Type.Optional(
      Type.Array(ExchangeMessageSchema, {
        description: 'The notification message and related response messages.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    notificationId: Type.Integer({
      description: 'The ID of the notification subscription configuration.',
    }),
    okMessages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of messages describing the testing steps.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'TestNotificationConfigurationResponse', additionalProperties: false },
)

export type TestNotificationConfigurationResponse = Static<
  typeof TestNotificationConfigurationResponseSchema
>

export const UpdateNotificationConfigurationRequestSchema = Type.Object(
  { configurationDetails: NotificationConfigurationDetailsSchema },
  { ref: 'UpdateNotificationConfigurationRequest', additionalProperties: false },
)

export type UpdateNotificationConfigurationRequest = Static<
  typeof UpdateNotificationConfigurationRequestSchema
>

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
