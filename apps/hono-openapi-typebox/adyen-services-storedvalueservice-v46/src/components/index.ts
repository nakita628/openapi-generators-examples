import { Type, type Static } from 'typebox'

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const ServiceErrorSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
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

export const StoredValueBalanceCheckRequestSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Type.Optional(Type.String()),
    reference: Type.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperReference: Type.Optional(Type.String()),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { ref: 'StoredValueBalanceCheckRequest', additionalProperties: false },
)

export type StoredValueBalanceCheckRequest = Static<typeof StoredValueBalanceCheckRequestSchema>

export const StoredValueBalanceCheckResponseSchema = Type.Object(
  {
    currentBalance: Type.Optional(AmountSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('Success'),
          Type.Literal('Refused'),
          Type.Literal('Error'),
          Type.Literal('NotEnoughBalance'),
        ],
        {
          description:
            'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        },
      ),
    ),
    thirdPartyRefusalReason: Type.Optional(
      Type.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { ref: 'StoredValueBalanceCheckResponse', additionalProperties: false },
)

export type StoredValueBalanceCheckResponse = Static<typeof StoredValueBalanceCheckResponseSchema>

export const StoredValueBalanceMergeRequestSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Type.Optional(Type.String()),
    reference: Type.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperReference: Type.Optional(Type.String()),
    sourcePaymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the source payment method and its specific information if available. Note that type should not be included since it is inferred from the (target) payment method',
    }),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { ref: 'StoredValueBalanceMergeRequest', additionalProperties: false },
)

export type StoredValueBalanceMergeRequest = Static<typeof StoredValueBalanceMergeRequestSchema>

export const StoredValueBalanceMergeResponseSchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Type.Optional(AmountSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('Success'),
          Type.Literal('Refused'),
          Type.Literal('Error'),
          Type.Literal('NotEnoughBalance'),
        ],
        {
          description:
            'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        },
      ),
    ),
    thirdPartyRefusalReason: Type.Optional(
      Type.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { ref: 'StoredValueBalanceMergeResponse', additionalProperties: false },
)

export type StoredValueBalanceMergeResponse = Static<typeof StoredValueBalanceMergeResponseSchema>

export const StoredValueIssueRequestSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Type.Optional(Type.String()),
    reference: Type.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperReference: Type.Optional(Type.String()),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { ref: 'StoredValueIssueRequest', additionalProperties: false },
)

export type StoredValueIssueRequest = Static<typeof StoredValueIssueRequestSchema>

export const StoredValueIssueResponseSchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Type.Optional(AmountSchema),
    paymentMethod: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('Success'),
          Type.Literal('Refused'),
          Type.Literal('Error'),
          Type.Literal('NotEnoughBalance'),
        ],
        {
          description:
            'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        },
      ),
    ),
    thirdPartyRefusalReason: Type.Optional(
      Type.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { ref: 'StoredValueIssueResponse', additionalProperties: false },
)

export type StoredValueIssueResponse = Static<typeof StoredValueIssueResponseSchema>

export const StoredValueLoadRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    loadType: Type.Optional(
      Type.Union([Type.Literal('merchandiseReturn'), Type.Literal('load')], {
        description: "The type of load you are trying to do, when absent we default to 'load'",
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Type.Optional(Type.String()),
    reference: Type.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperReference: Type.Optional(Type.String()),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { ref: 'StoredValueLoadRequest', additionalProperties: false },
)

export type StoredValueLoadRequest = Static<typeof StoredValueLoadRequestSchema>

export const StoredValueLoadResponseSchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Type.Optional(AmountSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('Success'),
          Type.Literal('Refused'),
          Type.Literal('Error'),
          Type.Literal('NotEnoughBalance'),
        ],
        {
          description:
            'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        },
      ),
    ),
    thirdPartyRefusalReason: Type.Optional(
      Type.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { ref: 'StoredValueLoadResponse', additionalProperties: false },
)

export type StoredValueLoadResponse = Static<typeof StoredValueLoadResponseSchema>

export const StoredValueStatusChangeRequestSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Type.Optional(Type.String()),
    reference: Type.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperReference: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'The status you want to change to',
    }),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
  },
  { ref: 'StoredValueStatusChangeRequest', additionalProperties: false },
)

export type StoredValueStatusChangeRequest = Static<typeof StoredValueStatusChangeRequestSchema>

export const StoredValueStatusChangeResponseSchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.String({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Type.Optional(AmountSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('Success'),
          Type.Literal('Refused'),
          Type.Literal('Error'),
          Type.Literal('NotEnoughBalance'),
        ],
        {
          description:
            'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        },
      ),
    ),
    thirdPartyRefusalReason: Type.Optional(
      Type.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { ref: 'StoredValueStatusChangeResponse', additionalProperties: false },
)

export type StoredValueStatusChangeResponse = Static<typeof StoredValueStatusChangeResponseSchema>

export const StoredValueVoidRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    originalReference: Type.String({
      description: 'The original pspReference of the payment to modify.',
    }),
    reference: Type.Optional(
      Type.String({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
    tenderReference: Type.Optional(Type.String({ description: 'The reference of the tender.' })),
    uniqueTerminalId: Type.Optional(
      Type.String({ description: 'The unique ID of a POS terminal.' }),
    ),
  },
  { ref: 'StoredValueVoidRequest', additionalProperties: false },
)

export type StoredValueVoidRequest = Static<typeof StoredValueVoidRequestSchema>

export const StoredValueVoidResponseSchema = Type.Object(
  {
    currentBalance: Type.Optional(AmountSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('Success'),
          Type.Literal('Refused'),
          Type.Literal('Error'),
          Type.Literal('NotEnoughBalance'),
        ],
        {
          description:
            'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        },
      ),
    ),
    thirdPartyRefusalReason: Type.Optional(
      Type.String({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  },
  { ref: 'StoredValueVoidResponse', additionalProperties: false },
)

export type StoredValueVoidResponse = Static<typeof StoredValueVoidResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
