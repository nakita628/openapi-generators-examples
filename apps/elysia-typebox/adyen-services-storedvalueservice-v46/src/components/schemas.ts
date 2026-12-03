import { t } from 'elysia'

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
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

export const StoredValueBalanceCheckRequestSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: t.Optional(t.String()),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperReference: t.Optional(t.String()),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueBalanceCheckResponseSchema = t.Object(
  {
    currentBalance: t.Optional(AmountSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Success', 'Refused', 'Error', 'NotEnoughBalance'], {
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        default: undefined,
      }),
    ),
    thirdPartyRefusalReason: t.Optional(
      t.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueBalanceMergeRequestSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: t.Optional(t.String()),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperReference: t.Optional(t.String()),
    sourcePaymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the source payment method and its specific information if available. Note that type should not be included since it is inferred from the (target) payment method',
    }),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueBalanceMergeResponseSchema = t.Object(
  {
    authCode: t.Optional(
      t.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: t.Optional(AmountSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Success', 'Refused', 'Error', 'NotEnoughBalance'], {
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        default: undefined,
      }),
    ),
    thirdPartyRefusalReason: t.Optional(
      t.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueIssueRequestSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: t.Optional(t.String()),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperReference: t.Optional(t.String()),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueIssueResponseSchema = t.Object(
  {
    authCode: t.Optional(
      t.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: t.Optional(AmountSchema),
    paymentMethod: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Success', 'Refused', 'Error', 'NotEnoughBalance'], {
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        default: undefined,
      }),
    ),
    thirdPartyRefusalReason: t.Optional(
      t.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueLoadRequestSchema = t.Object(
  {
    amount: AmountSchema,
    loadType: t.Optional(
      t.UnionEnum(['merchandiseReturn', 'load'], {
        description: "The type of load you are trying to do, when absent we default to 'load'",
        default: undefined,
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: t.Optional(t.String()),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperReference: t.Optional(t.String()),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueLoadResponseSchema = t.Object(
  {
    authCode: t.Optional(
      t.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: t.Optional(AmountSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Success', 'Refused', 'Error', 'NotEnoughBalance'], {
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        default: undefined,
      }),
    ),
    thirdPartyRefusalReason: t.Optional(
      t.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueStatusChangeRequestSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: t.Optional(t.String()),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperReference: t.Optional(t.String()),
    status: t.UnionEnum(['active', 'inactive'], {
      description: 'The status you want to change to',
      default: undefined,
    }),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueStatusChangeResponseSchema = t.Object(
  {
    authCode: t.Optional(
      t.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: t.Optional(AmountSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Success', 'Refused', 'Error', 'NotEnoughBalance'], {
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        default: undefined,
      }),
    ),
    thirdPartyRefusalReason: t.Optional(
      t.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoredValueVoidRequestSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    originalReference: t.String({
      description: 'The original pspReference of the payment to modify.',
    }),
    reference: t.Optional(
      t.String({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
    tenderReference: t.Optional(t.String({ description: 'The reference of the tender.' })),
    uniqueTerminalId: t.Optional(t.String({ description: 'The unique ID of a POS terminal.' })),
  },
  { additionalProperties: false },
)

export const StoredValueVoidResponseSchema = t.Object(
  {
    currentBalance: t.Optional(AmountSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Success', 'Refused', 'Error', 'NotEnoughBalance'], {
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        default: undefined,
      }),
    ),
    thirdPartyRefusalReason: t.Optional(
      t.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { additionalProperties: false },
)
