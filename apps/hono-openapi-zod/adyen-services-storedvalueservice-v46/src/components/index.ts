import * as z from 'zod'

export const AmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const ServiceErrorSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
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

export const StoredValueBalanceCheckRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'The amount information for the transaction.',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    recurringDetailReference: z.string().exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperReference: z.string().exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueBalanceCheckRequest' })

export type StoredValueBalanceCheckRequest = z.infer<typeof StoredValueBalanceCheckRequestSchema>

export const StoredValueBalanceCheckResponseSchema = z
  .strictObject({
    currentBalance: AmountSchema.meta({
      description: 'The balance currently on the payment method.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'Refused', 'Error', 'NotEnoughBalance'])
      .meta({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      })
      .exactOptional(),
    thirdPartyRefusalReason: z
      .string()
      .meta({ description: 'Raw refusal reason received from the third party, where available' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueBalanceCheckResponse' })

export type StoredValueBalanceCheckResponse = z.infer<typeof StoredValueBalanceCheckResponseSchema>

export const StoredValueBalanceMergeRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'The amount information for the transaction.',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    recurringDetailReference: z.string().exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperReference: z.string().exactOptional(),
    sourcePaymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the source payment method and its specific information if available. Note that type should not be included since it is inferred from the (target) payment method',
      }),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueBalanceMergeRequest' })

export type StoredValueBalanceMergeRequest = z.infer<typeof StoredValueBalanceMergeRequestSchema>

export const StoredValueBalanceMergeResponseSchema = z
  .strictObject({
    authCode: z
      .string()
      .meta({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      })
      .exactOptional(),
    currentBalance: AmountSchema.meta({
      description: 'The balance currently on the payment method.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'Refused', 'Error', 'NotEnoughBalance'])
      .meta({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      })
      .exactOptional(),
    thirdPartyRefusalReason: z
      .string()
      .meta({ description: 'Raw refusal reason received from the third party, where available' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueBalanceMergeResponse' })

export type StoredValueBalanceMergeResponse = z.infer<typeof StoredValueBalanceMergeResponseSchema>

export const StoredValueIssueRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'The amount information for the transaction.',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    recurringDetailReference: z.string().exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperReference: z.string().exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueIssueRequest' })

export type StoredValueIssueRequest = z.infer<typeof StoredValueIssueRequestSchema>

export const StoredValueIssueResponseSchema = z
  .strictObject({
    authCode: z
      .string()
      .meta({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      })
      .exactOptional(),
    currentBalance: AmountSchema.meta({
      description: 'The balance currently on the payment method.',
    }).exactOptional(),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'Refused', 'Error', 'NotEnoughBalance'])
      .meta({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      })
      .exactOptional(),
    thirdPartyRefusalReason: z
      .string()
      .meta({ description: 'Raw refusal reason received from the third party, where available' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueIssueResponse' })

export type StoredValueIssueResponse = z.infer<typeof StoredValueIssueResponseSchema>

export const StoredValueLoadRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The amount information for the transaction.' }),
    loadType: z
      .enum(['merchandiseReturn', 'load'])
      .meta({
        description: "The type of load you are trying to do, when absent we default to 'load'",
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    recurringDetailReference: z.string().exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperReference: z.string().exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueLoadRequest' })

export type StoredValueLoadRequest = z.infer<typeof StoredValueLoadRequestSchema>

export const StoredValueLoadResponseSchema = z
  .strictObject({
    authCode: z
      .string()
      .meta({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      })
      .exactOptional(),
    currentBalance: AmountSchema.meta({
      description: 'The balance currently on the payment method.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'Refused', 'Error', 'NotEnoughBalance'])
      .meta({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      })
      .exactOptional(),
    thirdPartyRefusalReason: z
      .string()
      .meta({ description: 'Raw refusal reason received from the third party, where available' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueLoadResponse' })

export type StoredValueLoadResponse = z.infer<typeof StoredValueLoadResponseSchema>

export const StoredValueStatusChangeRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'The amount information for the transaction.',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information if available',
      }),
    recurringDetailReference: z.string().exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperReference: z.string().exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'The status you want to change to' }),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueStatusChangeRequest' })

export type StoredValueStatusChangeRequest = z.infer<typeof StoredValueStatusChangeRequestSchema>

export const StoredValueStatusChangeResponseSchema = z
  .strictObject({
    authCode: z
      .string()
      .meta({
        description:
          'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      })
      .exactOptional(),
    currentBalance: AmountSchema.meta({
      description: 'The balance currently on the payment method.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'Refused', 'Error', 'NotEnoughBalance'])
      .meta({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      })
      .exactOptional(),
    thirdPartyRefusalReason: z
      .string()
      .meta({ description: 'Raw refusal reason received from the third party, where available' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueStatusChangeResponse' })

export type StoredValueStatusChangeResponse = z.infer<typeof StoredValueStatusChangeResponseSchema>

export const StoredValueVoidRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    originalReference: z
      .string()
      .meta({ description: 'The original pspReference of the payment to modify.' }),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({ description: 'The reference of the tender.' })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({ description: 'The unique ID of a POS terminal.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueVoidRequest' })

export type StoredValueVoidRequest = z.infer<typeof StoredValueVoidRequestSchema>

export const StoredValueVoidResponseSchema = z
  .strictObject({
    currentBalance: AmountSchema.meta({
      description: 'The balance currently on the payment method.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'Refused', 'Error', 'NotEnoughBalance'])
      .meta({
        description:
          'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
      })
      .exactOptional(),
    thirdPartyRefusalReason: z
      .string()
      .meta({ description: 'Raw refusal reason received from the third party, where available' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueVoidResponse' })

export type StoredValueVoidResponse = z.infer<typeof StoredValueVoidResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
