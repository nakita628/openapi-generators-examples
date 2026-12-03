import { t } from 'elysia'

export const CapabilityProblemEntityRecursiveSchema = t.Object(
  {
    documents: t.Optional(
      t.Array(t.String(), {
        description:
          'List of document IDs to which the verification errors related to the capabilities correspond to.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the entity.' })),
    type: t.Optional(
      t.UnionEnum(['BankAccount', 'Document', 'LegalEntity'], {
        description:
          'The type of entity.\n\nPossible values: **LegalEntity**, **BankAccount**, or **Document**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemEntitySchema = t.Object(
  {
    documents: t.Optional(
      t.Array(t.String(), {
        description:
          'List of document IDs to which the verification errors related to the capabilities correspond to.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the entity.' })),
    owner: t.Optional(CapabilityProblemEntityRecursiveSchema),
    type: t.Optional(
      t.UnionEnum(['BankAccount', 'Document', 'LegalEntity'], {
        description:
          'The type of entity.\n\nPossible values: **LegalEntity**, **BankAccount**, or **Document**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const RemediatingActionSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The remediating action code.' })),
    message: t.Optional(
      t.String({ description: 'A description of how you can resolve the verification error.' }),
    ),
  },
  { additionalProperties: false },
)

export const VerificationErrorRecursiveSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The verification error code.' })),
    message: t.Optional(t.String({ description: 'The verification error message.' })),
    type: t.Optional(
      t.UnionEnum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus'], {
        description:
          'The type of verification error.\n\nPossible values: **invalidInput**, **dataMissing**, and **pendingStatus**.',
        default: undefined,
      }),
    ),
    remediatingActions: t.Optional(
      t.Array(RemediatingActionSchema, {
        description: 'The actions that you can take to resolve the verification error.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const VerificationErrorSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The verification error code.' })),
    message: t.Optional(t.String({ description: 'The verification error message.' })),
    remediatingActions: t.Optional(
      t.Array(RemediatingActionSchema, {
        description: 'The actions that you can take to resolve the verification error.',
      }),
    ),
    subErrors: t.Optional(t.Array(VerificationErrorRecursiveSchema)),
    type: t.Optional(
      t.UnionEnum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus'], {
        description:
          'The type of verification error.\n\nPossible values: **invalidInput**, **dataMissing**, and **pendingStatus**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemSchema = t.Object(
  {
    entity: t.Optional(CapabilityProblemEntitySchema),
    verificationErrors: t.Optional(
      t.Array(VerificationErrorSchema, { description: 'List of verification errors.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountCapabilityDataSchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
      }),
    ),
    allowedLevel: t.Optional(
      t.String({
        description:
          'The allowed level of the capability. Some capabilities have different levels which correspond to thresholds. Higher levels may require additional checks and increased monitoring.Possible values: **notApplicable**, **low**, **medium**, **high**.',
      }),
    ),
    capability: t.Optional(
      t.String({
        description: 'The name of the capability. For example, **sendToTransferInstrument**.',
      }),
    ),
    problems: t.Optional(
      t.Array(CapabilityProblemSchema, {
        description:
          'List of entities that have problems with verification. The information includes the details of the errors and the actions that you can take to resolve them.',
      }),
    ),
    requested: t.Boolean({ description: 'Indicates whether you requested the capability.' }),
    requestedLevel: t.String({
      description:
        'The level that you requested for the capability. Some capabilities have different levels which correspond to thresholds. Higher levels may require additional checks and increased monitoring.Possible values: **notApplicable**, **low**, **medium**, **high**.',
    }),
    verificationDeadline: t.Optional(
      t.Date({
        description:
          'The verification deadline for the capability that will be disallowed if verification errors are not resolved.',
      }),
    ),
    verificationStatus: t.Optional(
      t.String({
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification was successful.\n\n* **rejected**: Adyen checked the information and found reasons to not allow the capability.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountCreateNotificationDataSchema = t.Object(
  {
    capabilities: t.Record(t.String(), AccountCapabilityDataSchema, {
      description:
        'Key-value pairs that specify the actions that the merchant account can do and its settings. The key is a capability. For example, the **sendToTransferInstrument** is the capability required before you can pay out funds to the bank account. The value is an object containing the settings for the capability.',
    }),
    companyId: t.String({ description: 'The unique identifier of the company account.' }),
    legalEntityId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
      }),
    ),
    merchantId: t.String({ description: 'The unique identifier of the merchant account.' }),
    status: t.String({
      description:
        'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. The account cannot process new payments but can still modify payments, for example issue refunds. The account can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
    }),
  },
  { additionalProperties: false },
)

export const AccountNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountUpdateNotificationDataSchema = t.Object(
  {
    capabilities: t.Record(t.String(), AccountCapabilityDataSchema, {
      description:
        'Key-value pairs that specify what you can do with the merchant account and its settings. The key is a capability. For example, the **sendToTransferInstrument** is the capability required before you can pay out the funds of a merchant account to a [bank account](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). The value is an object containing the settings for the capability.',
    }),
    legalEntityId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
      }),
    ),
    merchantId: t.String({ description: 'The unique identifier of the merchant account.' }),
    status: t.String({
      description:
        'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. The account cannot process new payments but can still modify payments, for example issue refunds. The account can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
    }),
  },
  { additionalProperties: false },
)

export const MerchantCreatedNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: AccountCreateNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('merchant.created', { description: 'Type of notification.' }),
  },
  { additionalProperties: false },
)

export const MerchantUpdatedNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: AccountUpdateNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('merchant.updated', { description: 'Type of notification.' }),
  },
  { additionalProperties: false },
)

export const MidServiceNotificationDataSchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.\n\nOnly returned in webhooks that include the screening results for your merchant account.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).\n\nOnly reliable in webhooks that include the screening results for your merchant account.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the resource.' }),
    merchantId: t.String({ description: 'The unique identifier of the merchant account.' }),
    reference: t.Optional(t.String({ description: 'Your reference for the payment method.' })),
    status: t.UnionEnum(
      ['success', 'failure', 'capabilityPending', 'dataRequired', 'updatesExpected'],
      {
        description:
          'The status of the request to add a payment method. Possible values:\n\n* **success**: the payment method was added.\n* **failure**: the request failed.\n* **capabilityPending**: the **receivePayments** capability is not allowed.\n\nA webhook with `status` **success** is the last webhook for that payment method.',
        default: undefined,
      },
    ),
    storeId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/post/merchants/{id}/paymentMethodSettings__reqParam_storeId), if any.',
      }),
    ),
    type: t.String({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
    }),
    verificationStatus: t.Optional(
      t.UnionEnum(['valid', 'pending', 'invalid', 'rejected'], {
        description:
          'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**\n\nOnly returned in webhooks that include the screening results for your merchant account.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentMethodCreatedNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: MidServiceNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('paymentMethod.created', { description: 'Type of notification.' }),
  },
  { additionalProperties: false },
)

export const PaymentMethodNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentMethodRequestRemovedNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: MidServiceNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('paymentMethodRequest.removed', { description: 'Type of notification.' }),
  },
  { additionalProperties: false },
)

export const PaymentMethodScheduledForRemovalNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: MidServiceNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('paymentMethodRequest.scheduledForRemoval', {
      description: 'Type of notification.',
    }),
  },
  { additionalProperties: false },
)

export const TerminalAssignmentNotificationRequestSchema = t.Object(
  {
    assignedToAccount: t.String({
      description:
        'The unique identifier of the merchant/company account to which the terminal is assigned.',
    }),
    assignedToStore: t.Optional(
      t.String({
        description:
          'The store that the terminal is assigned to, identified by the store reference (also known as store code).',
      }),
    ),
    assignedToStoreId: t.Optional(
      t.String({
        description: 'The unique identifier of the store to which the terminal is assigned.',
      }),
    ),
    eventDate: t.String({ description: 'The date and time when an event has been completed.' }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
    uniqueTerminalId: t.String({ description: 'The unique identifier of the terminal.' }),
  },
  { additionalProperties: false },
)

export const TerminalAssignmentNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalBoardingDataSchema = t.Object(
  {
    companyId: t.String({ description: 'The unique identifier of the company account.' }),
    merchantId: t.Optional(
      t.String({ description: 'The unique identifier of the merchant account.' }),
    ),
    storeId: t.Optional(t.String({ description: 'The unique identifier of the store.' })),
    uniqueTerminalId: t.String({ description: 'The unique identifier of the terminal.' }),
  },
  { additionalProperties: false },
)

export const TerminalBoardingNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: TerminalBoardingDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('terminalBoarding.triggered', { description: 'Type of notification.' }),
  },
  { additionalProperties: false },
)

export const TerminalBoardingNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalSettingsDataSchema = t.Object(
  {
    companyId: t.Optional(
      t.String({ description: 'The unique identifier of the company account.' }),
    ),
    merchantId: t.Optional(
      t.String({ description: 'The unique identifier of the merchant account.' }),
    ),
    storeId: t.Optional(t.String({ description: 'The unique identifier of the store.' })),
    terminalId: t.Optional(t.String({ description: 'The unique identifier of the terminal.' })),
    updateSource: t.UnionEnum(['Customer Area', 'Management Api'], {
      description:
        'Indicates whether the terminal settings were updated using the Customer Area or the Management API.',
      default: undefined,
    }),
    user: t.String({
      description:
        'The user that updated the terminal settings. Can be Adyen or your API credential username.',
    }),
  },
  { additionalProperties: false },
)

export const TerminalSettingsNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: TerminalSettingsDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    type: t.Literal('terminalSettings.modified', { description: 'Type of notification.' }),
  },
  { additionalProperties: false },
)

export const TerminalSettingsNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)
