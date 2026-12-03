import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const NotificationEventConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literals([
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
    ]).annotate({
      description:
        'The type of event.\n\nPossible values: **ACCOUNT_CLOSED**, **ACCOUNT_CREATED**, **ACCOUNT_FUNDS_BELOW_THRESHOLD**, **ACCOUNT_HOLDER_CREATED**, **ACCOUNT_HOLDER_LIMIT_REACHED**, **ACCOUNT_HOLDER_PAYOUT**, **ACCOUNT_HOLDER_STATUS_CHANGE**, **ACCOUNT_HOLDER_STORE_STATUS_CHANGE**, **ACCOUNT_HOLDER_UPCOMING_DEADLINE**, **ACCOUNT_HOLDER_UPDATED**, **ACCOUNT_HOLDER_VERIFICATION**, **ACCOUNT_UPDATED**, **BENEFICIARY_SETUP**, **COMPENSATE_NEGATIVE_BALANCE**, **DIRECT_DEBIT_INITIATED**, **PAYMENT_FAILURE**, **REFUND_FUNDS_TRANSFER**, **REPORT_AVAILABLE**, **SCHEDULED_REFUNDS**, **TRANSFER_FUNDS**.',
    }),
    includeMode: Schema.Literals(['EXCLUDE', 'INCLUDE']).annotate({
      description:
        'Indicates whether the specified `eventType` is sent to your webhook endpoint.\nPossible values:\n* **INCLUDE**: Send the specified `eventType`.\n* **EXCLUDE**: Send all event types except the specified `eventType` and other event types with the `includeMode` set to **EXCLUDE**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['eventType', 'includeMode'].includes(key)),
  ),
)

export type NotificationEventConfiguration = Schema.Schema.Type<
  typeof NotificationEventConfigurationSchema
>

export const NotificationConfigurationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the notification subscription is active.',
      }),
    ),
    apiVersion: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          "The version of the notification to which you are subscribing. To make sure that your integration can properly process the notification, subscribe to the same version as the API that you're using.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A description of the notification subscription configuration.',
      }),
    ),
    eventConfigs: Schema.optionalKey(
      Schema.Array(NotificationEventConfigurationSchema).annotate({
        description: 'Contains objects that define event types and their subscription settings.',
      }),
    ),
    hmacSignatureKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A string with which to salt the notification(s) before hashing. If this field is provided, a hash value will be included under the notification header `HmacSignature` and the hash protocol will be included under the notification header `Protocol`. A notification body along with its `hmacSignatureKey` and `Protocol` can be used to calculate a hash value; matching this hash value with the `HmacSignature` will ensure that the notification body has not been tampered with or corrupted.\n\n>Must be a 32-byte hex-encoded string (i.e. a string containing 64 hexadecimal characters; e.g. "b0ea55c2fe60d4d1d605e9c385e0e7f7e6cafbb939ce07010f31a327a0871f27").\n\nThe omission of this field will preclude the provision of the `HmacSignature` and `Protocol` headers in notification(s).',
      }),
    ),
    notificationId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Adyen-generated ID for the entry, returned in the response when you create a notification configuration. Required when updating an existing configuration using [`/updateNotificationConfiguration`](https://docs.adyen.com/api-explorer/#/NotificationConfigurationService/latest/post/updateNotificationConfiguration).',
        }),
    ),
    notifyPassword: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password to use when accessing the notifyURL with the specified username.',
      }),
    ),
    notifyURL: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL to which the notifications are to be sent.' }),
    ),
    notifyUsername: Schema.optionalKey(
      Schema.String.annotate({ description: 'The username to use when accessing the notifyURL.' }),
    ),
    sslProtocol: Schema.optionalKey(
      Schema.Literals(['TLSv12', 'TLSv13']).annotate({
        description:
          'The SSL protocol employed by the endpoint.\n>Permitted values: `TLSv12`, `TLSv13`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'active',
        'apiVersion',
        'description',
        'eventConfigs',
        'hmacSignatureKey',
        'notificationId',
        'notifyPassword',
        'notifyURL',
        'notifyUsername',
        'sslProtocol',
      ].includes(key),
    ),
  ),
)

export type NotificationConfigurationDetails = Schema.Schema.Type<
  typeof NotificationConfigurationDetailsSchema
>

export const CreateNotificationConfigurationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    configurationDetails: NotificationConfigurationDetailsSchema.annotate({
      description: 'Details of the prospective notification subscription configuration.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['configurationDetails'].includes(key)),
  ),
)

export type CreateNotificationConfigurationRequest = Schema.Schema.Type<
  typeof CreateNotificationConfigurationRequestSchema
>

export const DeleteNotificationConfigurationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    notificationIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'A list of IDs of the notification subscription configurations to be deleted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['notificationIds'].includes(key)),
  ),
)

export type DeleteNotificationConfigurationRequest = Schema.Schema.Type<
  typeof DeleteNotificationConfigurationRequestSchema
>

export const EmptyRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type EmptyRequest = Schema.Schema.Type<typeof EmptyRequestSchema>

export const FieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full name of the property.' }),
    ),
    fieldName: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The type of the field.' }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'fieldName', 'shareholderCode'].includes(key)),
  ),
)

export type FieldType = Schema.Schema.Type<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The validation error code.' }),
    ),
    errorDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the validation error.' }),
    ),
    fieldType: Schema.optionalKey(
      FieldTypeSchema.annotate({ description: 'The type of error field.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['errorCode', 'errorDescription', 'fieldType'].includes(key)),
  ),
)

export type ErrorFieldType = Schema.Schema.Type<typeof ErrorFieldTypeSchema>

export const ExchangeMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    messageCode: Schema.optionalKey(Schema.String),
    messageDescription: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['messageCode', 'messageDescription'].includes(key)),
  ),
)

export type ExchangeMessage = Schema.Schema.Type<typeof ExchangeMessageSchema>

export const GenericResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['invalidFields', 'pspReference', 'resultCode'].includes(key),
    ),
  ),
)

export type GenericResponse = Schema.Schema.Type<typeof GenericResponseSchema>

export const GetNotificationConfigurationListResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    configurations: Schema.optionalKey(
      Schema.Array(NotificationConfigurationDetailsSchema).annotate({
        description: 'Details of the notification subscription configurations.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['configurations', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
    ),
  ),
)

export type GetNotificationConfigurationListResponse = Schema.Schema.Type<
  typeof GetNotificationConfigurationListResponseSchema
>

export const GetNotificationConfigurationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    notificationId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the notification subscription configuration whose details are to be retrieved.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['notificationId'].includes(key))),
)

export type GetNotificationConfigurationRequest = Schema.Schema.Type<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetNotificationConfigurationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    configurationDetails: NotificationConfigurationDetailsSchema.annotate({
      description: 'Details of the notification subscription configuration.',
    }),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['configurationDetails', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
    ),
  ),
)

export type GetNotificationConfigurationResponse = Schema.Schema.Type<
  typeof GetNotificationConfigurationResponseSchema
>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
    ),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const TestNotificationConfigurationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    eventTypes: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description:
          'The event types to test.  If left blank, then all of the configured event types will be tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
      }),
    ),
    notificationId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the notification subscription configuration to be tested.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['eventTypes', 'notificationId'].includes(key)),
  ),
)

export type TestNotificationConfigurationRequest = Schema.Schema.Type<
  typeof TestNotificationConfigurationRequestSchema
>

export const TestNotificationConfigurationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Any error messages encountered.' }),
    ),
    eventTypes: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description:
          'The event types that were tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
      }),
    ),
    exchangeMessages: Schema.optionalKey(
      Schema.Array(ExchangeMessageSchema).annotate({
        description: 'The notification message and related response messages.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    notificationId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the notification subscription configuration.' }),
    okMessages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of messages describing the testing steps.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'errorMessages',
        'eventTypes',
        'exchangeMessages',
        'invalidFields',
        'notificationId',
        'okMessages',
        'pspReference',
        'resultCode',
      ].includes(key),
    ),
  ),
)

export type TestNotificationConfigurationResponse = Schema.Schema.Type<
  typeof TestNotificationConfigurationResponseSchema
>

export const UpdateNotificationConfigurationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    configurationDetails: NotificationConfigurationDetailsSchema.annotate({
      description: 'Details of the notification subscription configuration to be updated.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['configurationDetails'].includes(key)),
  ),
)

export type UpdateNotificationConfigurationRequest = Schema.Schema.Type<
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

export const postCreateNotificationConfigurationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateNotificationConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema),
})

export const postDeleteNotificationConfigurationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteNotificationConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postGetNotificationConfigurationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetNotificationConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema),
})

export const postGetNotificationConfigurationListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmptyRequestSchema),
  response: Schema.toStandardSchemaV1(GetNotificationConfigurationListResponseSchema),
})

export const postTestNotificationConfigurationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TestNotificationConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(TestNotificationConfigurationResponseSchema),
})

export const postUpdateNotificationConfigurationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateNotificationConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema),
})
