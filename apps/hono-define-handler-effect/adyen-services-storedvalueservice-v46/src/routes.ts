import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Schema.Union([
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
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
  ),
)

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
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
      ['additionalData', 'errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const StoredValueBalanceCheckRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount information for the transaction.' }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Schema.optionalKey(Schema.String),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperReference: Schema.optionalKey(Schema.String),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({ description: 'The physical store, for which this payment is processed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'merchantAccount',
        'paymentMethod',
        'recurringDetailReference',
        'reference',
        'shopperInteraction',
        'shopperReference',
        'store',
      ].includes(key),
    ),
  ),
)

export type StoredValueBalanceCheckRequest = Schema.Schema.Type<
  typeof StoredValueBalanceCheckRequestSchema
>

export const StoredValueBalanceCheckResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    currentBalance: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The balance currently on the payment method.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Success', 'Refused', 'Error', 'NotEnoughBalance']).annotate({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      }),
    ),
    thirdPartyRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'currentBalance',
        'pspReference',
        'refusalReason',
        'resultCode',
        'thirdPartyRefusalReason',
      ].includes(key),
    ),
  ),
)

export type StoredValueBalanceCheckResponse = Schema.Schema.Type<
  typeof StoredValueBalanceCheckResponseSchema
>

export const StoredValueBalanceMergeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount information for the transaction.' }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Schema.optionalKey(Schema.String),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperReference: Schema.optionalKey(Schema.String),
    sourcePaymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the source payment method and its specific information if available. Note that type should not be included since it is inferred from the (target) payment method',
    }),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({ description: 'The physical store, for which this payment is processed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'merchantAccount',
        'paymentMethod',
        'recurringDetailReference',
        'reference',
        'shopperInteraction',
        'shopperReference',
        'sourcePaymentMethod',
        'store',
      ].includes(key),
    ),
  ),
)

export type StoredValueBalanceMergeRequest = Schema.Schema.Type<
  typeof StoredValueBalanceMergeRequestSchema
>

export const StoredValueBalanceMergeResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    authCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The balance currently on the payment method.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Success', 'Refused', 'Error', 'NotEnoughBalance']).annotate({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      }),
    ),
    thirdPartyRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authCode',
        'currentBalance',
        'pspReference',
        'refusalReason',
        'resultCode',
        'thirdPartyRefusalReason',
      ].includes(key),
    ),
  ),
)

export type StoredValueBalanceMergeResponse = Schema.Schema.Type<
  typeof StoredValueBalanceMergeResponseSchema
>

export const StoredValueIssueRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount information for the transaction.' }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Schema.optionalKey(Schema.String),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperReference: Schema.optionalKey(Schema.String),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({ description: 'The physical store, for which this payment is processed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'merchantAccount',
        'paymentMethod',
        'recurringDetailReference',
        'reference',
        'shopperInteraction',
        'shopperReference',
        'store',
      ].includes(key),
    ),
  ),
)

export type StoredValueIssueRequest = Schema.Schema.Type<typeof StoredValueIssueRequestSchema>

export const StoredValueIssueResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    authCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The balance currently on the payment method.' }),
    ),
    paymentMethod: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Success', 'Refused', 'Error', 'NotEnoughBalance']).annotate({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      }),
    ),
    thirdPartyRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authCode',
        'currentBalance',
        'paymentMethod',
        'pspReference',
        'refusalReason',
        'resultCode',
        'thirdPartyRefusalReason',
      ].includes(key),
    ),
  ),
)

export type StoredValueIssueResponse = Schema.Schema.Type<typeof StoredValueIssueResponseSchema>

export const StoredValueLoadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount information for the transaction.' }),
    loadType: Schema.optionalKey(
      Schema.Literals(['merchandiseReturn', 'load']).annotate({
        description: "The type of load you are trying to do, when absent we default to 'load'",
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Schema.optionalKey(Schema.String),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperReference: Schema.optionalKey(Schema.String),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({ description: 'The physical store, for which this payment is processed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'loadType',
        'merchantAccount',
        'paymentMethod',
        'recurringDetailReference',
        'reference',
        'shopperInteraction',
        'shopperReference',
        'store',
      ].includes(key),
    ),
  ),
)

export type StoredValueLoadRequest = Schema.Schema.Type<typeof StoredValueLoadRequestSchema>

export const StoredValueLoadResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    authCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The balance currently on the payment method.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Success', 'Refused', 'Error', 'NotEnoughBalance']).annotate({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      }),
    ),
    thirdPartyRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authCode',
        'currentBalance',
        'pspReference',
        'refusalReason',
        'resultCode',
        'thirdPartyRefusalReason',
      ].includes(key),
    ),
  ),
)

export type StoredValueLoadResponse = Schema.Schema.Type<typeof StoredValueLoadResponseSchema>

export const StoredValueStatusChangeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount information for the transaction.' }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the type of the payment method and its specific information if available',
    }),
    recurringDetailReference: Schema.optionalKey(Schema.String),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperReference: Schema.optionalKey(Schema.String),
    status: Schema.Literals(['active', 'inactive']).annotate({
      description: 'The status you want to change to',
    }),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({ description: 'The physical store, for which this payment is processed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'merchantAccount',
        'paymentMethod',
        'recurringDetailReference',
        'reference',
        'shopperInteraction',
        'shopperReference',
        'status',
        'store',
      ].includes(key),
    ),
  ),
)

export type StoredValueStatusChangeRequest = Schema.Schema.Type<
  typeof StoredValueStatusChangeRequestSchema
>

export const StoredValueStatusChangeResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    authCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    currentBalance: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The balance currently on the payment method.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Success', 'Refused', 'Error', 'NotEnoughBalance']).annotate({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      }),
    ),
    thirdPartyRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authCode',
        'currentBalance',
        'pspReference',
        'refusalReason',
        'resultCode',
        'thirdPartyRefusalReason',
      ].includes(key),
    ),
  ),
)

export type StoredValueStatusChangeResponse = Schema.Schema.Type<
  typeof StoredValueStatusChangeResponseSchema
>

export const StoredValueVoidRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    originalReference: Schema.String.annotate({
      description: 'The original pspReference of the payment to modify.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({ description: 'The physical store, for which this payment is processed.' }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference of the tender.' }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique ID of a POS terminal.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'merchantAccount',
        'originalReference',
        'reference',
        'store',
        'tenderReference',
        'uniqueTerminalId',
      ].includes(key),
    ),
  ),
)

export type StoredValueVoidRequest = Schema.Schema.Type<typeof StoredValueVoidRequestSchema>

export const StoredValueVoidResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    currentBalance: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The balance currently on the payment method.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Success', 'Refused', 'Error', 'NotEnoughBalance']).annotate({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      }),
    ),
    thirdPartyRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw refusal reason received from the third party, where available',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'currentBalance',
        'pspReference',
        'refusalReason',
        'resultCode',
        'thirdPartyRefusalReason',
      ].includes(key),
    ),
  ),
)

export type StoredValueVoidResponse = Schema.Schema.Type<typeof StoredValueVoidResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postChangeStatusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoredValueStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(StoredValueStatusChangeResponseSchema),
})

export const postCheckBalanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoredValueBalanceCheckRequestSchema),
  response: Schema.toStandardSchemaV1(StoredValueBalanceCheckResponseSchema),
})

export const postIssueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoredValueIssueRequestSchema),
  response: Schema.toStandardSchemaV1(StoredValueIssueResponseSchema),
})

export const postLoadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoredValueLoadRequestSchema),
  response: Schema.toStandardSchemaV1(StoredValueLoadResponseSchema),
})

export const postMergeBalanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoredValueBalanceMergeRequestSchema),
  response: Schema.toStandardSchemaV1(StoredValueBalanceMergeResponseSchema),
})

export const postVoidTransactionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoredValueVoidRequestSchema),
  response: Schema.toStandardSchemaV1(StoredValueVoidResponseSchema),
})
