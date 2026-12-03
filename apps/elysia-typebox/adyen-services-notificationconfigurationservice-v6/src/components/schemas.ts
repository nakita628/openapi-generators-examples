import { t } from 'elysia'

export const NotificationEventConfigurationSchema = t.Object(
  {
    eventType: t.UnionEnum(
      [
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
      ],
      {
        description:
          'The type of event.\n\nPossible values: **ACCOUNT_CLOSED**, **ACCOUNT_CREATED**, **ACCOUNT_FUNDS_BELOW_THRESHOLD**, **ACCOUNT_HOLDER_CREATED**, **ACCOUNT_HOLDER_LIMIT_REACHED**, **ACCOUNT_HOLDER_PAYOUT**, **ACCOUNT_HOLDER_STATUS_CHANGE**, **ACCOUNT_HOLDER_STORE_STATUS_CHANGE**, **ACCOUNT_HOLDER_UPCOMING_DEADLINE**, **ACCOUNT_HOLDER_UPDATED**, **ACCOUNT_HOLDER_VERIFICATION**, **ACCOUNT_UPDATED**, **BENEFICIARY_SETUP**, **COMPENSATE_NEGATIVE_BALANCE**, **DIRECT_DEBIT_INITIATED**, **PAYMENT_FAILURE**, **REFUND_FUNDS_TRANSFER**, **REPORT_AVAILABLE**, **SCHEDULED_REFUNDS**, **TRANSFER_FUNDS**.',
        default: undefined,
      },
    ),
    includeMode: t.UnionEnum(['EXCLUDE', 'INCLUDE'], {
      description:
        'Indicates whether the specified `eventType` is sent to your webhook endpoint.\nPossible values:\n* **INCLUDE**: Send the specified `eventType`.\n* **EXCLUDE**: Send all event types except the specified `eventType` and other event types with the `includeMode` set to **EXCLUDE**.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const NotificationConfigurationDetailsSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Indicates whether the notification subscription is active.' }),
    ),
    apiVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The version of the notification to which you are subscribing. To make sure that your integration can properly process the notification, subscribe to the same version as the API that you're using.",
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A description of the notification subscription configuration.' }),
    ),
    eventConfigs: t.Optional(
      t.Array(NotificationEventConfigurationSchema, {
        description: 'Contains objects that define event types and their subscription settings.',
      }),
    ),
    hmacSignatureKey: t.Optional(
      t.String({
        description:
          'A string with which to salt the notification(s) before hashing. If this field is provided, a hash value will be included under the notification header `HmacSignature` and the hash protocol will be included under the notification header `Protocol`. A notification body along with its `hmacSignatureKey` and `Protocol` can be used to calculate a hash value; matching this hash value with the `HmacSignature` will ensure that the notification body has not been tampered with or corrupted.\n\n>Must be a 32-byte hex-encoded string (i.e. a string containing 64 hexadecimal characters; e.g. "b0ea55c2fe60d4d1d605e9c385e0e7f7e6cafbb939ce07010f31a327a0871f27").\n\nThe omission of this field will preclude the provision of the `HmacSignature` and `Protocol` headers in notification(s).',
      }),
    ),
    notificationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Adyen-generated ID for the entry, returned in the response when you create a notification configuration. Required when updating an existing configuration using [`/updateNotificationConfiguration`](https://docs.adyen.com/api-explorer/#/NotificationConfigurationService/latest/post/updateNotificationConfiguration).',
      }),
    ),
    notifyPassword: t.Optional(
      t.String({
        description:
          'The password to use when accessing the notifyURL with the specified username.',
      }),
    ),
    notifyURL: t.Optional(
      t.String({ description: 'The URL to which the notifications are to be sent.' }),
    ),
    notifyUsername: t.Optional(
      t.String({ description: 'The username to use when accessing the notifyURL.' }),
    ),
    sslProtocol: t.Optional(
      t.UnionEnum(['TLSv12', 'TLSv13'], {
        description:
          'The SSL protocol employed by the endpoint.\n>Permitted values: `TLSv12`, `TLSv13`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateNotificationConfigurationRequestSchema = t.Object(
  { configurationDetails: NotificationConfigurationDetailsSchema },
  { additionalProperties: false },
)

export const DeleteNotificationConfigurationRequestSchema = t.Object(
  {
    notificationIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'A list of IDs of the notification subscription configurations to be deleted.',
    }),
  },
  { additionalProperties: false },
)

export const EmptyRequestSchema = t.Object({}, { additionalProperties: false })

export const FieldTypeSchema = t.Object(
  {
    field: t.Optional(t.String({ description: 'The full name of the property.' })),
    fieldName: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the field.', default: undefined },
      ),
    ),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ErrorFieldTypeSchema = t.Object(
  {
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The validation error code.',
      }),
    ),
    errorDescription: t.Optional(
      t.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: t.Optional(FieldTypeSchema),
  },
  { additionalProperties: false },
)

export const ExchangeMessageSchema = t.Object(
  { messageCode: t.Optional(t.String()), messageDescription: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const GenericResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const GetNotificationConfigurationListResponseSchema = t.Object(
  {
    configurations: t.Optional(
      t.Array(NotificationConfigurationDetailsSchema, {
        description: 'Details of the notification subscription configurations.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const GetNotificationConfigurationRequestSchema = t.Object(
  {
    notificationId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The ID of the notification subscription configuration whose details are to be retrieved.',
    }),
  },
  { additionalProperties: false },
)

export const GetNotificationConfigurationResponseSchema = t.Object(
  {
    configurationDetails: NotificationConfigurationDetailsSchema,
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TestNotificationConfigurationRequestSchema = t.Object(
  {
    eventTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The event types to test.  If left blank, then all of the configured event types will be tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
        },
      ),
    ),
    notificationId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the notification subscription configuration to be tested.',
    }),
  },
  { additionalProperties: false },
)

export const TestNotificationConfigurationResponseSchema = t.Object(
  {
    errorMessages: t.Optional(
      t.Array(t.String(), { description: 'Any error messages encountered.' }),
    ),
    eventTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The event types that were tested.\n>Permitted values: `ACCOUNT_HOLDER_CREATED`, `ACCOUNT_CREATED`, `ACCOUNT_UPDATED`, `ACCOUNT_HOLDER_UPDATED`, `ACCOUNT_HOLDER_STATUS_CHANGE`, `ACCOUNT_HOLDER_STORE_STATUS_CHANGE` `ACCOUNT_HOLDER_VERIFICATION`, `ACCOUNT_HOLDER_LIMIT_REACHED`, `ACCOUNT_HOLDER_PAYOUT`, `PAYMENT_FAILURE`, `SCHEDULED_REFUNDS`, `REPORT_AVAILABLE`, `TRANSFER_FUNDS`, `BENEFICIARY_SETUP`, `COMPENSATE_NEGATIVE_BALANCE`.',
        },
      ),
    ),
    exchangeMessages: t.Optional(
      t.Array(ExchangeMessageSchema, {
        description: 'The notification message and related response messages.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    notificationId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the notification subscription configuration.',
    }),
    okMessages: t.Optional(
      t.Array(t.String(), { description: 'A list of messages describing the testing steps.' }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const UpdateNotificationConfigurationRequestSchema = t.Object(
  { configurationDetails: NotificationConfigurationDetailsSchema },
  { additionalProperties: false },
)
