import * as v from 'valibot'

export const AmountSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      ),
    ),
    value: v.pipe(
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
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      ),
    ),
  }),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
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

export const StoredValueBalanceCheckRequestSchema = v.pipe(
  v.strictObject({
    amount: v.optional(
      v.pipe(AmountSchema, v.description('The amount information for the transaction.')),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    paymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the type of the payment method and its specific information if available',
      ),
    ),
    recurringDetailReference: v.optional(v.string()),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperReference: v.optional(v.string()),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The physical store, for which this payment is processed.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StoredValueBalanceCheckRequest' }),
)

export type StoredValueBalanceCheckRequest = v.InferOutput<
  typeof StoredValueBalanceCheckRequestSchema
>

export const StoredValueBalanceCheckResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      currentBalance: v.pipe(
        AmountSchema,
        v.description('The balance currently on the payment method.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Success', 'Refused', 'Error', 'NotEnoughBalance']),
        v.description(
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        ),
      ),
      thirdPartyRefusalReason: v.pipe(
        v.string(),
        v.description('Raw refusal reason received from the third party, where available'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredValueBalanceCheckResponse' }),
)

export type StoredValueBalanceCheckResponse = v.InferOutput<
  typeof StoredValueBalanceCheckResponseSchema
>

export const StoredValueBalanceMergeRequestSchema = v.pipe(
  v.strictObject({
    amount: v.optional(
      v.pipe(AmountSchema, v.description('The amount information for the transaction.')),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    paymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the type of the payment method and its specific information if available',
      ),
    ),
    recurringDetailReference: v.optional(v.string()),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperReference: v.optional(v.string()),
    sourcePaymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the source payment method and its specific information if available. Note that type should not be included since it is inferred from the (target) payment method',
      ),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The physical store, for which this payment is processed.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StoredValueBalanceMergeRequest' }),
)

export type StoredValueBalanceMergeRequest = v.InferOutput<
  typeof StoredValueBalanceMergeRequestSchema
>

export const StoredValueBalanceMergeResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      authCode: v.pipe(
        v.string(),
        v.description(
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
        ),
      ),
      currentBalance: v.pipe(
        AmountSchema,
        v.description('The balance currently on the payment method.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Success', 'Refused', 'Error', 'NotEnoughBalance']),
        v.description(
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        ),
      ),
      thirdPartyRefusalReason: v.pipe(
        v.string(),
        v.description('Raw refusal reason received from the third party, where available'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredValueBalanceMergeResponse' }),
)

export type StoredValueBalanceMergeResponse = v.InferOutput<
  typeof StoredValueBalanceMergeResponseSchema
>

export const StoredValueIssueRequestSchema = v.pipe(
  v.strictObject({
    amount: v.optional(
      v.pipe(AmountSchema, v.description('The amount information for the transaction.')),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    paymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the type of the payment method and its specific information if available',
      ),
    ),
    recurringDetailReference: v.optional(v.string()),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperReference: v.optional(v.string()),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The physical store, for which this payment is processed.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StoredValueIssueRequest' }),
)

export type StoredValueIssueRequest = v.InferOutput<typeof StoredValueIssueRequestSchema>

export const StoredValueIssueResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      authCode: v.pipe(
        v.string(),
        v.description(
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
        ),
      ),
      currentBalance: v.pipe(
        AmountSchema,
        v.description('The balance currently on the payment method.'),
      ),
      paymentMethod: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The collection that contains the type of the payment method and its specific information if available',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Success', 'Refused', 'Error', 'NotEnoughBalance']),
        v.description(
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        ),
      ),
      thirdPartyRefusalReason: v.pipe(
        v.string(),
        v.description('Raw refusal reason received from the third party, where available'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredValueIssueResponse' }),
)

export type StoredValueIssueResponse = v.InferOutput<typeof StoredValueIssueResponseSchema>

export const StoredValueLoadRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount information for the transaction.')),
    loadType: v.optional(
      v.pipe(
        v.picklist(['merchandiseReturn', 'load']),
        v.description("The type of load you are trying to do, when absent we default to 'load'"),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    paymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the type of the payment method and its specific information if available',
      ),
    ),
    recurringDetailReference: v.optional(v.string()),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperReference: v.optional(v.string()),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The physical store, for which this payment is processed.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StoredValueLoadRequest' }),
)

export type StoredValueLoadRequest = v.InferOutput<typeof StoredValueLoadRequestSchema>

export const StoredValueLoadResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      authCode: v.pipe(
        v.string(),
        v.description(
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
        ),
      ),
      currentBalance: v.pipe(
        AmountSchema,
        v.description('The balance currently on the payment method.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Success', 'Refused', 'Error', 'NotEnoughBalance']),
        v.description(
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        ),
      ),
      thirdPartyRefusalReason: v.pipe(
        v.string(),
        v.description('Raw refusal reason received from the third party, where available'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredValueLoadResponse' }),
)

export type StoredValueLoadResponse = v.InferOutput<typeof StoredValueLoadResponseSchema>

export const StoredValueStatusChangeRequestSchema = v.pipe(
  v.strictObject({
    amount: v.optional(
      v.pipe(AmountSchema, v.description('The amount information for the transaction.')),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    paymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the type of the payment method and its specific information if available',
      ),
    ),
    recurringDetailReference: v.optional(v.string()),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperReference: v.optional(v.string()),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('The status you want to change to'),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The physical store, for which this payment is processed.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StoredValueStatusChangeRequest' }),
)

export type StoredValueStatusChangeRequest = v.InferOutput<
  typeof StoredValueStatusChangeRequestSchema
>

export const StoredValueStatusChangeResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      authCode: v.pipe(
        v.string(),
        v.description(
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
        ),
      ),
      currentBalance: v.pipe(
        AmountSchema,
        v.description('The balance currently on the payment method.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Success', 'Refused', 'Error', 'NotEnoughBalance']),
        v.description(
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        ),
      ),
      thirdPartyRefusalReason: v.pipe(
        v.string(),
        v.description('Raw refusal reason received from the third party, where available'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredValueStatusChangeResponse' }),
)

export type StoredValueStatusChangeResponse = v.InferOutput<
  typeof StoredValueStatusChangeResponseSchema
>

export const StoredValueVoidRequestSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    originalReference: v.pipe(
      v.string(),
      v.description('The original pspReference of the payment to modify.'),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The physical store, for which this payment is processed.'),
      ),
    ),
    tenderReference: v.optional(v.pipe(v.string(), v.description('The reference of the tender.'))),
    uniqueTerminalId: v.optional(
      v.pipe(v.string(), v.description('The unique ID of a POS terminal.')),
    ),
  }),
  v.metadata({ ref: 'StoredValueVoidRequest' }),
)

export type StoredValueVoidRequest = v.InferOutput<typeof StoredValueVoidRequestSchema>

export const StoredValueVoidResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      currentBalance: v.pipe(
        AmountSchema,
        v.description('The balance currently on the payment method.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Success', 'Refused', 'Error', 'NotEnoughBalance']),
        v.description(
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
        ),
      ),
      thirdPartyRefusalReason: v.pipe(
        v.string(),
        v.description('Raw refusal reason received from the third party, where available'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredValueVoidResponse' }),
)

export type StoredValueVoidResponse = v.InferOutput<typeof StoredValueVoidResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
