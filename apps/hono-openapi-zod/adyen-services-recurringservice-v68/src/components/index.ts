import * as z from 'zod'

export const AddressSchema = z
  .strictObject({
    city: z
      .string()
      .max(3000)
      .meta({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: z
      .string()
      .meta({
        description:
          "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
      }),
    houseNumberOrName: z
      .string()
      .max(3000)
      .meta({ description: 'The number or name of the house. Maximum length: 3000 characters.' }),
    postalCode: z
      .string()
      .meta({
        description:
          'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      }),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      })
      .exactOptional(),
    street: z
      .string()
      .max(3000)
      .meta({
        description:
          'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
      }),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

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

export const BankAccountSchema = z
  .strictObject({
    bankAccountNumber: z
      .string()
      .meta({ description: 'The bank account number (without separators).' })
      .exactOptional(),
    bankCity: z.string().meta({ description: 'The bank city.' }).exactOptional(),
    bankLocationId: z
      .string()
      .meta({ description: 'The location id of the bank. The field value is `nil` in most cases.' })
      .exactOptional(),
    bankName: z.string().meta({ description: 'The name of the bank.' }).exactOptional(),
    bic: z
      .string()
      .meta({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      })
      .exactOptional(),
    iban: z
      .string()
      .meta({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      })
      .exactOptional(),
    taxId: z.string().meta({ description: "The bank account holder's tax ID." }).exactOptional(),
  })
  .meta({ ref: 'BankAccount' })

export type BankAccount = z.infer<typeof BankAccountSchema>

export const CardSchema = z
  .strictObject({
    cvc: z
      .string()
      .min(1)
      .max(20)
      .meta({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      })
      .exactOptional(),
    expiryMonth: z
      .string()
      .min(1)
      .max(2)
      .meta({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      })
      .exactOptional(),
    expiryYear: z
      .string()
      .length(4)
      .meta({ description: 'The card expiry year.\nFormat: 4 digits. For example: 2020' })
      .exactOptional(),
    holderName: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the cardholder, as printed on the card.' })
      .exactOptional(),
    issueNumber: z
      .string()
      .min(1)
      .max(2)
      .meta({ description: 'The issue number of the card (for some UK debit cards only).' })
      .exactOptional(),
    number: z
      .string()
      .min(4)
      .max(19)
      .meta({
        description:
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      })
      .exactOptional(),
    startMonth: z
      .string()
      .min(1)
      .max(2)
      .meta({
        description: 'The month component of the start date (for some UK debit cards only).',
      })
      .exactOptional(),
    startYear: z
      .string()
      .length(4)
      .meta({ description: 'The year component of the start date (for some UK debit cards only).' })
      .exactOptional(),
  })
  .meta({ ref: 'Card' })

export type Card = z.infer<typeof CardSchema>

export const PermitRestrictionSchema = z
  .strictObject({
    maxAmount: AmountSchema.meta({
      description:
        'The total sum amount of one or more payments made using this permit may not exceed this amount if set.',
    }).exactOptional(),
    singleTransactionLimit: AmountSchema.meta({
      description:
        'The amount of any single payment using this permit may not exceed this amount if set.',
    }).exactOptional(),
    singleUse: z
      .boolean()
      .meta({
        description:
          'Only a single payment can be made using this permit if set to true, otherwise multiple payments are allowed.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PermitRestriction' })

export type PermitRestriction = z.infer<typeof PermitRestrictionSchema>

export const PermitSchema = z
  .strictObject({
    partnerId: z
      .string()
      .meta({ description: 'Partner ID (when using the permit-per-partner token sharing model).' })
      .exactOptional(),
    profileReference: z
      .string()
      .meta({
        description: 'The profile to apply to this permit (when using the shared permits model).',
      })
      .exactOptional(),
    restriction: PermitRestrictionSchema.meta({
      description: 'Permit level restriction overrides.',
    }).exactOptional(),
    resultKey: z
      .string()
      .meta({ description: 'The key to link permit requests to permit results.' })
      .exactOptional(),
    validTillDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiry date for this permit.' })
      .exactOptional(),
  })
  .meta({ ref: 'Permit' })

export type Permit = z.infer<typeof PermitSchema>

export const CreatePermitRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    permits: z
      .array(PermitSchema)
      .meta({ description: 'The permits to create for this recurring contract.' }),
    recurringDetailReference: z
      .string()
      .meta({ description: 'The recurring contract the new permits will use.' }),
    shopperReference: z
      .string()
      .meta({
        description:
          "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
      }),
  })
  .meta({ ref: 'CreatePermitRequest' })

export type CreatePermitRequest = z.infer<typeof CreatePermitRequestSchema>

export const PermitResultSchema = z
  .strictObject({
    resultKey: z
      .string()
      .meta({ description: 'The key to link permit requests to permit results.' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The permit token which is used to make payments by the partner company.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PermitResult' })

export type PermitResult = z.infer<typeof PermitResultSchema>

export const CreatePermitResultSchema = z
  .strictObject({
    permitResultList: z
      .array(PermitResultSchema)
      .meta({ description: 'List of new permits.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreatePermitResult' })

export type CreatePermitResult = z.infer<typeof CreatePermitResultSchema>

export const DisablePermitRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    token: z.string().meta({ description: 'The permit token to disable.' }),
  })
  .meta({ ref: 'DisablePermitRequest' })

export type DisablePermitRequest = z.infer<typeof DisablePermitRequestSchema>

export const DisablePermitResultSchema = z
  .strictObject({
    pspReference: z
      .string()
      .meta({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of the disable request.' }).exactOptional(),
  })
  .meta({ ref: 'DisablePermitResult' })

export type DisablePermitResult = z.infer<typeof DisablePermitResultSchema>

export const DisableRequestSchema = z
  .strictObject({
    contract: z
      .string()
      .meta({
        description:
          'Specify the contract if you only want to disable a specific use.\n\nThis field can be set to one of the following values, or to their combination (comma-separated):\n* ONECLICK\n* RECURRING\n* PAYOUT',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier with which you want to process the transaction.',
      }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'The ID that uniquely identifies the recurring detail reference.\n\nIf it is not provided, the whole recurring contract of the `shopperReference` will be disabled, which includes all recurring details.',
      })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
      }),
  })
  .meta({ ref: 'DisableRequest' })

export type DisableRequest = z.infer<typeof DisableRequestSchema>

export const DisableResultSchema = z
  .strictObject({
    response: z
      .string()
      .meta({
        description:
          'Depending on whether a specific recurring detail was in the request, result is either [detail-successfully-disabled] or [all-details-successfully-disabled].',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DisableResult' })

export type DisableResult = z.infer<typeof DisableResultSchema>

export const NameSchema = z
  .strictObject({
    firstName: z.string().max(80).meta({ description: 'The first name.' }),
    lastName: z.string().max(80).meta({ description: 'The last name.' }),
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const NotifyShopperRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The amount of the upcoming payment.' }),
    billingDate: z
      .string()
      .meta({
        description:
          'Date on which the subscription amount will be debited from the shopper. In YYYY-MM-DD format',
      })
      .exactOptional(),
    billingSequenceNumber: z
      .string()
      .meta({
        description: 'Sequence of the debit. Depends on Frequency and Billing Attempts Rule.',
      })
      .exactOptional(),
    displayedReference: z
      .string()
      .meta({
        description:
          'Reference of Pre-debit notification that is displayed to the shopper. Optional field. Maps to reference if missing',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier with which you want to process the transaction.',
      }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Pre-debit notification reference sent by the merchant. This is a mandatory field',
      }),
    shopperReference: z
      .string()
      .meta({
        description:
          'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
      }),
    storedPaymentMethodId: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotifyShopperRequest' })

export type NotifyShopperRequest = z.infer<typeof NotifyShopperRequestSchema>

export const NotifyShopperResultSchema = z
  .strictObject({
    displayedReference: z
      .string()
      .meta({ description: 'Reference of Pre-debit notification that is displayed to the shopper' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A simple description of the `resultCode`.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The unique reference that is associated with the request.' })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'Reference of Pre-debit notification sent in my the merchant' })
      .exactOptional(),
    resultCode: z
      .string()
      .meta({ description: 'The code indicating the status of notification.' })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({ description: 'The unique reference for the request sent downstream.' })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .meta({
        description:
          'This is the recurringDetailReference returned in the response when token was created',
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotifyShopperResult' })

export type NotifyShopperResult = z.infer<typeof NotifyShopperResultSchema>

export const RecurringSchema = z
  .strictObject({
    contract: z
      .enum(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL'])
      .meta({
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
      })
      .exactOptional(),
    recurringDetailName: z
      .string()
      .meta({ description: 'A descriptive name for this detail.' })
      .exactOptional(),
    recurringExpiry: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .meta({ description: 'Minimum number of days between authorisations. Only for 3D Secure 2.' })
      .exactOptional(),
    tokenService: z
      .enum(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING'])
      .meta({ description: 'The name of the token service.' })
      .exactOptional(),
  })
  .meta({ ref: 'Recurring' })

export type Recurring = z.infer<typeof RecurringSchema>

export const TokenDetailsSchema = z
  .strictObject({
    tokenData: z.record(z.string(), z.string()).exactOptional(),
    tokenDataType: z.string().exactOptional(),
  })
  .meta({ ref: 'TokenDetails' })

export type TokenDetails = z.infer<typeof TokenDetailsSchema>

export const RecurringDetailSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be returned in a particular response.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    alias: z
      .string()
      .meta({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      })
      .exactOptional(),
    aliasType: z
      .string()
      .meta({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      })
      .exactOptional(),
    bank: BankAccountSchema.meta({
      description: 'A container for bank account data.',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({ description: 'The billing address.' }).exactOptional(),
    card: CardSchema.meta({ description: 'A container for card data.' }).exactOptional(),
    contractTypes: z
      .array(z.string())
      .meta({ description: 'Types of recurring contracts.' })
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the recurring details were created.' })
      .exactOptional(),
    firstPspReference: z
      .string()
      .meta({
        description:
          'The `pspReference` of the first recurring payment that created the recurring detail.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'An optional descriptive name for this recurring detail.' })
      .exactOptional(),
    networkTxReference: z
      .string()
      .meta({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      })
      .exactOptional(),
    paymentMethodVariant: z
      .string()
      .meta({
        description:
          'The  type or sub-brand of a payment method used, e.g. Visa Debit, Visa Corporate, etc. For more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({ description: 'The reference that uniquely identifies the recurring detail.' }),
    shopperName: NameSchema.meta({ description: 'The name of the shopper.' }).exactOptional(),
    socialSecurityNumber: z
      .string()
      .meta({
        description:
          "A shopper's social security number (only in countries where it is legal to collect).",
      })
      .exactOptional(),
    tokenDetails: TokenDetailsSchema.exactOptional(),
    transactionLinkId: z
      .string()
      .meta({
        description:
          'The unique identifier for the transaction link, used for Mastercard recurring transactions.',
      })
      .exactOptional(),
    variant: z
      .string()
      .meta({ description: 'The payment method, such as “mc", "visa", "ideal", "paypal".' }),
  })
  .meta({ ref: 'RecurringDetail' })

export type RecurringDetail = z.infer<typeof RecurringDetailSchema>

export const RecurringDetailWrapperSchema = z
  .object({ RecurringDetail: RecurringDetailSchema.exactOptional() })
  .meta({ ref: 'RecurringDetailWrapper' })

export type RecurringDetailWrapper = z.infer<typeof RecurringDetailWrapperSchema>

export const RecurringDetailsRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier you want to process the (transaction) request with.',
      }),
    recurring: RecurringSchema.meta({
      description:
        "A container for the type of a recurring contract to be retrieved.\n\nThe contract value needs to match the contract value submitted in the payment transaction used to create a recurring contract.\nHowever, if `ONECLICK,RECURRING` is the original contract definition in the initial payment, then `contract` should take either `ONECLICK` or `RECURRING`, depending on whether or not you want the shopper to enter their card's security code when they finalize their purchase.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
      }),
  })
  .meta({ ref: 'RecurringDetailsRequest' })

export type RecurringDetailsRequest = z.infer<typeof RecurringDetailsRequestSchema>

export const RecurringDetailsResultSchema = z
  .strictObject({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the recurring details were created.' })
      .exactOptional(),
    details: z
      .array(RecurringDetailWrapperSchema)
      .meta({ description: 'Payment details stored for recurring payments.' })
      .exactOptional(),
    lastKnownShopperEmail: z
      .string()
      .meta({ description: 'The most recent email for this shopper (if available).' })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RecurringDetailsResult' })

export type RecurringDetailsResult = z.infer<typeof RecurringDetailsResultSchema>

export const ScheduleAccountUpdaterRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular request.',
      })
      .exactOptional(),
    card: CardSchema.meta({
      description:
        'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
    }).exactOptional(),
    merchantAccount: z.string().meta({ description: 'Account of the merchant.' }),
    reference: z
      .string()
      .meta({ description: 'A reference that merchants can apply for the call.' }),
    selectedRecurringDetailReference: z
      .string()
      .meta({
        description: 'The selected detail recurring reference.\n\nOptional if `card` is provided.',
      })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'The reference of the shopper that owns the recurring contract.\n\nOptional if `card` is provided.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduleAccountUpdaterRequest' })

export type ScheduleAccountUpdaterRequest = z.infer<typeof ScheduleAccountUpdaterRequestSchema>

export const ScheduleAccountUpdaterResultSchema = z
  .strictObject({
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character unique reference associated with the transaction. This value is globally unique; quote it when communicating with us about this request.",
      }),
    result: z
      .string()
      .meta({
        description:
          'The result of scheduling an Account Updater. If scheduling was successful, this field returns **Success**; otherwise it contains the error message.',
      }),
  })
  .meta({ ref: 'ScheduleAccountUpdaterResult' })

export type ScheduleAccountUpdaterResult = z.infer<typeof ScheduleAccountUpdaterResultSchema>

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

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const PostDisableDisableARecurringContractExample = {
  summary: 'Disable a recurring contract',
  value: {
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    recurringDetailReference: '8314442372419167',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostListRecurringDetailsListAllRecurringDetailsExample = {
  summary: 'List recurring details of the specified contract value',
  value: {
    recurring: { contract: 'RECURRING' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostNotifyShopperNotifyShopperOfUpcomingRecurringPaymentExample = {
  summary: 'Request issuer to notify shopper of upcoming recurring payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    storedPaymentMethodId: '8415995487234100',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    amount: { currency: 'INR', value: 1000 },
    billingDate: '2021-03-16',
    reference: 'Example reference',
    displayedReference: 'exampleDisplayedReference',
  },
}
export const PostNotifyShopperNotifyShopperOfUpcomingRecurringPayment200Example = {
  summary: "Example response for request 'notifyShopper'",
  value: {
    message: 'Request Processed Successfully',
    resultCode: 'Success',
    shopperNotificationReference: '9915003646742627',
    storedPaymentMethodId: '8415995487234100',
    pspReference: 'M5N7TQ4TG5PFWR50',
    reference: 'Example reference',
    displayedReference: 'exampleDisplayedReference',
  },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithCardDataExample = {
  summary: 'Schedule AccountUpdater with card data',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE',
    card: {
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'Adyen Test',
      number: '4111111111111111',
    },
  },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithCardData200Example = {
  summary: 'Scheduled Account Updater with card data',
  value: { pspReference: 'QFQTPCQ8HXSKGK82', result: 'Success' },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenDataExample = {
  summary: 'Schedule AccountUpdater with token data',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: '8814232895168272',
  },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenData200Example = {
  summary: 'Scheduled Account Updater with token data',
  value: { pspReference: 'JLCMPCQ8HXSKGK82', result: 'Success' },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenData422Example = {
  summary: 'Error response for RecurringShopper not found',
  value: {
    status: 422,
    errorCode: '000',
    message: 'RecurringShopper not found',
    errorType: 'validation',
  },
}
