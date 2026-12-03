import * as z from 'zod'

export const NotificationEventConfigurationSchema = z
  .strictObject({
    eventType: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of event.\n\nPossible values: **ACCOUNT_CLOSED**, **ACCOUNT_CREATED**, **ACCOUNT_FUNDS_BELOW_THRESHOLD**, **ACCOUNT_HOLDER_CREATED**, **ACCOUNT_HOLDER_LIMIT_REACHED**, **ACCOUNT_HOLDER_PAYOUT**, **ACCOUNT_HOLDER_STATUS_CHANGE**, **ACCOUNT_HOLDER_STORE_STATUS_CHANGE**, **ACCOUNT_HOLDER_UPCOMING_DEADLINE**, **ACCOUNT_HOLDER_UPDATED**, **ACCOUNT_HOLDER_VERIFICATION**, **ACCOUNT_UPDATED**, **BENEFICIARY_SETUP**, **COMPENSATE_NEGATIVE_BALANCE**, **DIRECT_DEBIT_INITIATED**, **PAYMENT_FAILURE**, **REFUND_FUNDS_TRANSFER**, **REPORT_AVAILABLE**, **SCHEDULED_REFUNDS**, **TRANSFER_FUNDS**.',
      }),
    includeMode: z
      .enum(['EXCLUDE', 'INCLUDE'])
      .meta({
        description:
          'Indicates whether the specified `eventType` is sent to your webhook endpoint.\nPossible values:\n* **INCLUDE**: Send the specified `eventType`.\n* **EXCLUDE**: Send all event types except the specified `eventType` and other event types with the `includeMode` set to **EXCLUDE**.',
      }),
  })
  .meta({ ref: 'NotificationEventConfiguration' })

export type NotificationEventConfiguration = z.infer<typeof NotificationEventConfigurationSchema>

export const NotificationConfigurationDetailsSchema = z
  .strictObject({
    active: z
      .boolean()
      .meta({ description: 'Indicates whether the notification subscription is active.' })
      .exactOptional(),
    apiVersion: z
      .int32()
      .meta({
        description:
          "The version of the notification to which you are subscribing. To make sure that your integration can properly process the notification, subscribe to the same version as the API that you're using.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the notification subscription configuration.' })
      .exactOptional(),
    eventConfigs: z
      .array(NotificationEventConfigurationSchema)
      .meta({
        description: 'Contains objects that define event types and their subscription settings.',
      })
      .exactOptional(),
    hmacSignatureKey: z
      .string()
      .meta({
        description:
          'A string with which to salt the notification(s) before hashing. If this field is provided, a hash value will be included under the notification header `HmacSignature` and the hash protocol will be included under the notification header `Protocol`. A notification body along with its `hmacSignatureKey` and `Protocol` can be used to calculate a hash value; matching this hash value with the `HmacSignature` will ensure that the notification body has not been tampered with or corrupted.\n\n>Must be a 32-byte hex-encoded string (i.e. a string containing 64 hexadecimal characters; e.g. "b0ea55c2fe60d4d1d605e9c385e0e7f7e6cafbb939ce07010f31a327a0871f27").\n\nThe omission of this field will preclude the provision of the `HmacSignature` and `Protocol` headers in notification(s).',
      })
      .exactOptional(),
    notificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Adyen-generated ID for the entry, returned in the response when you create a notification configuration. Required when updating an existing configuration using [`/updateNotificationConfiguration`](https://docs.adyen.com/api-explorer/#/NotificationConfigurationService/latest/post/updateNotificationConfiguration).',
      })
      .exactOptional(),
    notifyPassword: z
      .string()
      .meta({
        description:
          'The password to use when accessing the notifyURL with the specified username.',
      })
      .exactOptional(),
    notifyURL: z
      .string()
      .meta({ description: 'The URL to which the notifications are to be sent.' })
      .exactOptional(),
    notifyUsername: z
      .string()
      .meta({ description: 'The username to use when accessing the notifyURL.' })
      .exactOptional(),
    sslProtocol: z
      .enum(['TLSv12', 'TLSv13'])
      .meta({
        description:
          'The SSL protocol employed by the endpoint.\n>Permitted values: `TLSv12`, `TLSv13`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationConfigurationDetails' })

export type NotificationConfigurationDetails = z.infer<
  typeof NotificationConfigurationDetailsSchema
>

export const CreateNotificationConfigurationRequestSchema = z
  .strictObject({
    configurationDetails: NotificationConfigurationDetailsSchema.meta({
      description: 'Details of the prospective notification subscription configuration.',
    }),
  })
  .meta({ ref: 'CreateNotificationConfigurationRequest' })

export type CreateNotificationConfigurationRequest = z.infer<
  typeof CreateNotificationConfigurationRequestSchema
>

export const DeleteNotificationConfigurationRequestSchema = z
  .strictObject({
    notificationIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'A list of IDs of the notification subscription configurations to be deleted.',
      }),
  })
  .meta({ ref: 'DeleteNotificationConfigurationRequest' })

export type DeleteNotificationConfigurationRequest = z.infer<
  typeof DeleteNotificationConfigurationRequestSchema
>

export const EmptyRequestSchema = z.strictObject({}).meta({ ref: 'EmptyRequest' })

export type EmptyRequest = z.infer<typeof EmptyRequestSchema>

export const FieldTypeSchema = z
  .strictObject({
    field: z.string().meta({ description: 'The full name of the property.' }).exactOptional(),
    fieldName: z
      .enum([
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
      ])
      .meta({ description: 'The type of the field.' })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FieldType' })

export type FieldType = z.infer<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = z
  .strictObject({
    errorCode: z.int32().meta({ description: 'The validation error code.' }).exactOptional(),
    errorDescription: z
      .string()
      .meta({ description: 'A description of the validation error.' })
      .exactOptional(),
    fieldType: FieldTypeSchema.meta({ description: 'The type of error field.' }).exactOptional(),
  })
  .meta({ ref: 'ErrorFieldType' })

export type ErrorFieldType = z.infer<typeof ErrorFieldTypeSchema>

export const ExchangeMessageSchema = z
  .strictObject({
    messageCode: z.string().exactOptional(),
    messageDescription: z.string().exactOptional(),
  })
  .meta({ ref: 'ExchangeMessage' })

export type ExchangeMessage = z.infer<typeof ExchangeMessageSchema>

export const GenericResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GenericResponse' })

export type GenericResponse = z.infer<typeof GenericResponseSchema>

export const GetNotificationConfigurationListResponseSchema = z
  .strictObject({
    configurations: z
      .array(NotificationConfigurationDetailsSchema)
      .meta({ description: 'Details of the notification subscription configurations.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetNotificationConfigurationListResponse' })

export type GetNotificationConfigurationListResponse = z.infer<
  typeof GetNotificationConfigurationListResponseSchema
>

export const GetNotificationConfigurationRequestSchema = z
  .strictObject({
    notificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the notification subscription configuration whose details are to be retrieved.',
      }),
  })
  .meta({ ref: 'GetNotificationConfigurationRequest' })

export type GetNotificationConfigurationRequest = z.infer<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetNotificationConfigurationResponseSchema = z
  .strictObject({
    configurationDetails: NotificationConfigurationDetailsSchema.meta({
      description: 'Details of the notification subscription configuration.',
    }),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetNotificationConfigurationResponse' })

export type GetNotificationConfigurationResponse = z.infer<
  typeof GetNotificationConfigurationResponseSchema
>

export const ServiceErrorSchema = z
  .strictObject({
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const TestNotificationConfigurationRequestSchema = z
  .strictObject({
    eventTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The event types to test.  If left blank, then all of the configured event types will be tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
      })
      .exactOptional(),
    notificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the notification subscription configuration to be tested.' }),
  })
  .meta({ ref: 'TestNotificationConfigurationRequest' })

export type TestNotificationConfigurationRequest = z.infer<
  typeof TestNotificationConfigurationRequestSchema
>

export const TestNotificationConfigurationResponseSchema = z
  .strictObject({
    errorMessages: z
      .array(z.string())
      .meta({ description: 'Any error messages encountered.' })
      .exactOptional(),
    eventTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The event types that were tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
      })
      .exactOptional(),
    exchangeMessages: z
      .array(ExchangeMessageSchema)
      .meta({ description: 'The notification message and related response messages.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    notificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the notification subscription configuration.' }),
    okMessages: z
      .array(z.string())
      .meta({ description: 'A list of messages describing the testing steps.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'TestNotificationConfigurationResponse' })

export type TestNotificationConfigurationResponse = z.infer<
  typeof TestNotificationConfigurationResponseSchema
>

export const UpdateNotificationConfigurationRequestSchema = z
  .strictObject({
    configurationDetails: NotificationConfigurationDetailsSchema.meta({
      description: 'Details of the notification subscription configuration to be updated.',
    }),
  })
  .meta({ ref: 'UpdateNotificationConfigurationRequest' })

export type UpdateNotificationConfigurationRequest = z.infer<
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
