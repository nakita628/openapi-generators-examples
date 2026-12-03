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

export type NotificationEventConfigurationSchema = Schema.Schema.Type<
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

export type NotificationConfigurationDetailsSchema = Schema.Schema.Type<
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

export type CreateNotificationConfigurationRequestSchema = Schema.Schema.Type<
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

export type DeleteNotificationConfigurationRequestSchema = Schema.Schema.Type<
  typeof DeleteNotificationConfigurationRequestSchema
>

export const EmptyRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type EmptyRequestSchema = Schema.Schema.Type<typeof EmptyRequestSchema>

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

export type FieldTypeSchema = Schema.Schema.Type<typeof FieldTypeSchema>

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

export type ErrorFieldTypeSchema = Schema.Schema.Type<typeof ErrorFieldTypeSchema>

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

export type ExchangeMessageSchema = Schema.Schema.Type<typeof ExchangeMessageSchema>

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

export type GenericResponseSchema = Schema.Schema.Type<typeof GenericResponseSchema>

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

export type GetNotificationConfigurationListResponseSchema = Schema.Schema.Type<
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

export type GetNotificationConfigurationRequestSchema = Schema.Schema.Type<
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

export type GetNotificationConfigurationResponseSchema = Schema.Schema.Type<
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

export type ServiceErrorSchema = Schema.Schema.Type<typeof ServiceErrorSchema>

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

export type TestNotificationConfigurationRequestSchema = Schema.Schema.Type<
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

export type TestNotificationConfigurationResponseSchema = Schema.Schema.Type<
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

export type UpdateNotificationConfigurationRequestSchema = Schema.Schema.Type<
  typeof UpdateNotificationConfigurationRequestSchema
>
