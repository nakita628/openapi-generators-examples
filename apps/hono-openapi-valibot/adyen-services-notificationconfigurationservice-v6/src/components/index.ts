import * as v from 'valibot'

export const NotificationEventConfigurationSchema = v.pipe(
  v.strictObject({
    eventType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The type of event.\n\nPossible values: **ACCOUNT_CLOSED**, **ACCOUNT_CREATED**, **ACCOUNT_FUNDS_BELOW_THRESHOLD**, **ACCOUNT_HOLDER_CREATED**, **ACCOUNT_HOLDER_LIMIT_REACHED**, **ACCOUNT_HOLDER_PAYOUT**, **ACCOUNT_HOLDER_STATUS_CHANGE**, **ACCOUNT_HOLDER_STORE_STATUS_CHANGE**, **ACCOUNT_HOLDER_UPCOMING_DEADLINE**, **ACCOUNT_HOLDER_UPDATED**, **ACCOUNT_HOLDER_VERIFICATION**, **ACCOUNT_UPDATED**, **BENEFICIARY_SETUP**, **COMPENSATE_NEGATIVE_BALANCE**, **DIRECT_DEBIT_INITIATED**, **PAYMENT_FAILURE**, **REFUND_FUNDS_TRANSFER**, **REPORT_AVAILABLE**, **SCHEDULED_REFUNDS**, **TRANSFER_FUNDS**.',
      ),
    ),
    includeMode: v.pipe(
      v.picklist(['EXCLUDE', 'INCLUDE']),
      v.description(
        'Indicates whether the specified `eventType` is sent to your webhook endpoint.\nPossible values:\n* **INCLUDE**: Send the specified `eventType`.\n* **EXCLUDE**: Send all event types except the specified `eventType` and other event types with the `includeMode` set to **EXCLUDE**.',
      ),
    ),
  }),
  v.metadata({ ref: 'NotificationEventConfiguration' }),
)

export type NotificationEventConfiguration = v.InferOutput<
  typeof NotificationEventConfigurationSchema
>

export const NotificationConfigurationDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      active: v.pipe(
        v.boolean(),
        v.description('Indicates whether the notification subscription is active.'),
      ),
      apiVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The version of the notification to which you are subscribing. To make sure that your integration can properly process the notification, subscribe to the same version as the API that you're using.",
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description of the notification subscription configuration.'),
      ),
      eventConfigs: v.pipe(
        v.array(NotificationEventConfigurationSchema),
        v.description('Contains objects that define event types and their subscription settings.'),
      ),
      hmacSignatureKey: v.pipe(
        v.string(),
        v.description(
          'A string with which to salt the notification(s) before hashing. If this field is provided, a hash value will be included under the notification header `HmacSignature` and the hash protocol will be included under the notification header `Protocol`. A notification body along with its `hmacSignatureKey` and `Protocol` can be used to calculate a hash value; matching this hash value with the `HmacSignature` will ensure that the notification body has not been tampered with or corrupted.\n\n>Must be a 32-byte hex-encoded string (i.e. a string containing 64 hexadecimal characters; e.g. "b0ea55c2fe60d4d1d605e9c385e0e7f7e6cafbb939ce07010f31a327a0871f27").\n\nThe omission of this field will preclude the provision of the `HmacSignature` and `Protocol` headers in notification(s).',
        ),
      ),
      notificationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Adyen-generated ID for the entry, returned in the response when you create a notification configuration. Required when updating an existing configuration using [`/updateNotificationConfiguration`](https://docs.adyen.com/api-explorer/#/NotificationConfigurationService/latest/post/updateNotificationConfiguration).',
        ),
      ),
      notifyPassword: v.pipe(
        v.string(),
        v.description(
          'The password to use when accessing the notifyURL with the specified username.',
        ),
      ),
      notifyURL: v.pipe(
        v.string(),
        v.description('The URL to which the notifications are to be sent.'),
      ),
      notifyUsername: v.pipe(
        v.string(),
        v.description('The username to use when accessing the notifyURL.'),
      ),
      sslProtocol: v.pipe(
        v.picklist(['TLSv12', 'TLSv13']),
        v.description(
          'The SSL protocol employed by the endpoint.\n>Permitted values: `TLSv12`, `TLSv13`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationConfigurationDetails' }),
)

export type NotificationConfigurationDetails = v.InferOutput<
  typeof NotificationConfigurationDetailsSchema
>

export const CreateNotificationConfigurationRequestSchema = v.pipe(
  v.strictObject({
    configurationDetails: v.pipe(
      NotificationConfigurationDetailsSchema,
      v.description('Details of the prospective notification subscription configuration.'),
    ),
  }),
  v.metadata({ ref: 'CreateNotificationConfigurationRequest' }),
)

export type CreateNotificationConfigurationRequest = v.InferOutput<
  typeof CreateNotificationConfigurationRequestSchema
>

export const DeleteNotificationConfigurationRequestSchema = v.pipe(
  v.strictObject({
    notificationIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('A list of IDs of the notification subscription configurations to be deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeleteNotificationConfigurationRequest' }),
)

export type DeleteNotificationConfigurationRequest = v.InferOutput<
  typeof DeleteNotificationConfigurationRequestSchema
>

export const EmptyRequestSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'EmptyRequest' }),
)

export type EmptyRequest = v.InferOutput<typeof EmptyRequestSchema>

export const FieldTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      field: v.pipe(v.string(), v.description('The full name of the property.')),
      fieldName: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of the field.'),
      ),
      shareholderCode: v.pipe(
        v.string(),
        v.description(
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FieldType' }),
)

export type FieldType = v.InferOutput<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The validation error code.'),
      ),
      errorDescription: v.pipe(v.string(), v.description('A description of the validation error.')),
      fieldType: v.pipe(FieldTypeSchema, v.description('The type of error field.')),
    }),
  ),
  v.metadata({ ref: 'ErrorFieldType' }),
)

export type ErrorFieldType = v.InferOutput<typeof ErrorFieldTypeSchema>

export const ExchangeMessageSchema = v.pipe(
  v.partial(v.strictObject({ messageCode: v.string(), messageDescription: v.string() })),
  v.metadata({ ref: 'ExchangeMessage' }),
)

export type ExchangeMessage = v.InferOutput<typeof ExchangeMessageSchema>

export const GenericResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'GenericResponse' }),
)

export type GenericResponse = v.InferOutput<typeof GenericResponseSchema>

export const GetNotificationConfigurationListResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      configurations: v.pipe(
        v.array(NotificationConfigurationDetailsSchema),
        v.description('Details of the notification subscription configurations.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'GetNotificationConfigurationListResponse' }),
)

export type GetNotificationConfigurationListResponse = v.InferOutput<
  typeof GetNotificationConfigurationListResponseSchema
>

export const GetNotificationConfigurationRequestSchema = v.pipe(
  v.strictObject({
    notificationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the notification subscription configuration whose details are to be retrieved.',
      ),
    ),
  }),
  v.metadata({ ref: 'GetNotificationConfigurationRequest' }),
)

export type GetNotificationConfigurationRequest = v.InferOutput<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetNotificationConfigurationResponseSchema = v.pipe(
  v.strictObject({
    configurationDetails: v.pipe(
      NotificationConfigurationDetailsSchema,
      v.description('Details of the notification subscription configuration.'),
    ),
    invalidFields: v.optional(
      v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
    ),
    resultCode: v.optional(v.pipe(v.string(), v.description('The result code.'))),
  }),
  v.metadata({ ref: 'GetNotificationConfigurationResponse' }),
)

export type GetNotificationConfigurationResponse = v.InferOutput<
  typeof GetNotificationConfigurationResponseSchema
>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
      errorType: v.pipe(v.string(), v.description('The category of the error.')),
      message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
      pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceError' }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const TestNotificationConfigurationRequestSchema = v.pipe(
  v.strictObject({
    eventTypes: v.optional(
      v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description(
          'The event types to test.  If left blank, then all of the configured event types will be tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
        ),
      ),
    ),
    notificationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the notification subscription configuration to be tested.'),
    ),
  }),
  v.metadata({ ref: 'TestNotificationConfigurationRequest' }),
)

export type TestNotificationConfigurationRequest = v.InferOutput<
  typeof TestNotificationConfigurationRequestSchema
>

export const TestNotificationConfigurationResponseSchema = v.pipe(
  v.strictObject({
    errorMessages: v.optional(
      v.pipe(v.array(v.string()), v.description('Any error messages encountered.')),
    ),
    eventTypes: v.optional(
      v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description(
          'The event types that were tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
        ),
      ),
    ),
    exchangeMessages: v.optional(
      v.pipe(
        v.array(ExchangeMessageSchema),
        v.description('The notification message and related response messages.'),
      ),
    ),
    invalidFields: v.optional(
      v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
    ),
    notificationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the notification subscription configuration.'),
    ),
    okMessages: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of messages describing the testing steps.'),
      ),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
    ),
    resultCode: v.optional(v.pipe(v.string(), v.description('The result code.'))),
  }),
  v.metadata({ ref: 'TestNotificationConfigurationResponse' }),
)

export type TestNotificationConfigurationResponse = v.InferOutput<
  typeof TestNotificationConfigurationResponseSchema
>

export const UpdateNotificationConfigurationRequestSchema = v.pipe(
  v.strictObject({
    configurationDetails: v.pipe(
      NotificationConfigurationDetailsSchema,
      v.description('Details of the notification subscription configuration to be updated.'),
    ),
  }),
  v.metadata({ ref: 'UpdateNotificationConfigurationRequest' }),
)

export type UpdateNotificationConfigurationRequest = v.InferOutput<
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
