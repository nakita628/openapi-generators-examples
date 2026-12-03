import { Schema, SchemaTransformation } from 'effect'

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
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
}).annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AttachDocumentResponseSchema = Schema.Struct({
  attachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the attachment.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'AttachDocumentResponse' })

export type AttachDocumentResponse = Schema.Schema.Type<typeof AttachDocumentResponseSchema>

export const AttachmentTypeSchema = Schema.Literals([
  'receipt',
  'correspondence',
  'other',
]).annotate({ identifier: 'AttachmentType' })

export type AttachmentType = Schema.Schema.Type<typeof AttachmentTypeSchema>

export const CancellingEntitySchema = Schema.Literals(['merchant', 'cardholder']).annotate({
  identifier: 'CancellingEntity',
})

export type CancellingEntity = Schema.Schema.Type<typeof CancellingEntitySchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
}).annotate({ identifier: 'InvalidField' })

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
})
  .annotate({
    description: 'Standardized error response following RFC-7807 format',
    jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .annotate({ identifier: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const DisputeAttachmentSchema = Schema.Struct({
  attachmentType: AttachmentTypeSchema.annotate({
    description:
      'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
  }),
  content: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
  }),
  fileName: Schema.String.check(
    Schema.isPattern(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/),
    Schema.makeFilter((input) => [...input].length >= 4, {
      expected: 'a string of at least 4 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ).annotate({
    description:
      'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the attachment.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'DisputeAttachment' })

export type DisputeAttachment = Schema.Schema.Type<typeof DisputeAttachmentSchema>

export const DuplicateInfoSchema = Schema.Struct({
  duplicateTransactionId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
  }),
  sameCard: Schema.Boolean.annotate({
    description:
      'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
  }),
  sameIssuer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
    }),
  ),
}).annotate({ identifier: 'DuplicateInfo' })

export type DuplicateInfo = Schema.Schema.Type<typeof DuplicateInfoSchema>

export const FraudInfoSchema = Schema.Struct({
  cardDoesNotBelongToCardholder: Schema.Boolean.annotate({
    description:
      "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
  }),
  cardWasCounterfeited: Schema.Boolean.annotate({ description: 'The card was counterfeited.' }),
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
  }),
  reportOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
    }),
  ),
}).annotate({ identifier: 'FraudInfo' })

export type FraudInfo = Schema.Schema.Type<typeof FraudInfoSchema>

export const ProductTypeSchema = Schema.Literals(['goods', 'services']).annotate({
  identifier: 'ProductType',
})

export type ProductType = Schema.Schema.Type<typeof ProductTypeSchema>

export const NotDeliveredInfoSchema = Schema.Struct({
  agreedDeliveryLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
    }),
  ),
  deliveredToWrongLocation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
    }),
  ),
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description: 'Your description of the issue for raising a dispute of `type` **notDelivered**.',
  }),
  didCardholderReturn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isDeliveryLate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isMerchantBankrupt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isNonFiatOrNft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
  }),
  whatWasNotDelivered: ProductTypeSchema.annotate({
    description:
      'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
  }),
  whoCancelled: Schema.optionalKey(
    CancellingEntitySchema.annotate({
      description:
        'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
}).annotate({ identifier: 'NotDeliveredInfo' })

export type NotDeliveredInfo = Schema.Schema.Type<typeof NotDeliveredInfoSchema>

export const SubTypeSchema = Schema.Literals([
  'atmDispute',
  'cancelledGoodsServices',
  'cancelledRecurring',
  'creditNotProcessed',
  'counterfeit',
  'notAsDescribed',
]).annotate({ identifier: 'SubType' })

export type SubType = Schema.Schema.Type<typeof SubTypeSchema>

export const OtherInfoSchema = Schema.Struct({
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description: 'Your description of the issue for raising a dispute of `type` **other**.',
  }),
  subType: SubTypeSchema.annotate({
    description:
      'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
  }),
  whatWasPurchased: ProductTypeSchema.annotate({
    description:
      'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
  }),
}).annotate({ identifier: 'OtherInfo' })

export type OtherInfo = Schema.Schema.Type<typeof OtherInfoSchema>

export const DisputeStatusSchema = Schema.Literals([
  'draft',
  'submitted',
  'chargeback',
  'secondPresentment',
  'won',
  'closed',
]).annotate({ identifier: 'DisputeStatus' })

export type DisputeStatus = Schema.Schema.Type<typeof DisputeStatusSchema>

export const DisputeTypeSchema = Schema.String.annotate({ identifier: 'DisputeType' })

export type DisputeType = Schema.Schema.Type<typeof DisputeTypeSchema>

export const DisputeRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Your description for the dispute.' }),
  ),
  disputedAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
    }),
  ),
  duplicateInfo: Schema.optionalKey(
    DuplicateInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: Schema.optionalKey(
    FraudInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  notDeliveredInfo: Schema.optionalKey(
    NotDeliveredInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: Schema.optionalKey(
    OtherInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
    }),
  ),
  status: Schema.optionalKey(
    DisputeStatusSchema.annotate({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
  transactionId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema.annotate({
    description:
      'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
  }),
}).annotate({ identifier: 'DisputeRequest' })

export type DisputeRequest = Schema.Schema.Type<typeof DisputeRequestSchema>

export const DisputeResponseSchema = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your description for the dispute.' }),
  ),
  disputedAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
    }),
  ),
  duplicateInfo: Schema.optionalKey(
    DuplicateInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: Schema.optionalKey(
    FraudInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the raised dispute.',
      readOnly: true,
    }),
  ),
  notDeliveredInfo: Schema.optionalKey(
    NotDeliveredInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: Schema.optionalKey(
    OtherInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
    }),
  ),
  status: Schema.optionalKey(
    DisputeStatusSchema.annotate({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
  transactionId: Schema.String.annotate({
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema.annotate({
    description:
      'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
  }),
}).annotate({ identifier: 'DisputeResponse' })

export type DisputeResponse = Schema.Schema.Type<typeof DisputeResponseSchema>

export const PatchableDuplicateInfoSchema = Schema.Struct({
  duplicateTransactionId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
    }),
  ),
  sameCard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
    }),
  ),
  sameIssuer: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
    }),
  ),
}).annotate({ identifier: 'PatchableDuplicateInfo' })

export type PatchableDuplicateInfo = Schema.Schema.Type<typeof PatchableDuplicateInfoSchema>

export const PatchableFraudInfoSchema = Schema.Struct({
  cardDoesNotBelongToCardholder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
    }),
  ),
  cardWasCounterfeited: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The card was counterfeited.' }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
    }),
  ),
  reportOnly: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
    }),
  ),
}).annotate({ identifier: 'PatchableFraudInfo' })

export type PatchableFraudInfo = Schema.Schema.Type<typeof PatchableFraudInfoSchema>

export const PatchableNotDeliveredInfoSchema = Schema.Struct({
  agreedDeliveryLocation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({
      description:
        'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
    }),
  ),
  deliveredToWrongLocation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
    }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description:
        'Your description of the issue for raising a dispute of `type` **notDelivered**.',
    }),
  ),
  didCardholderReturn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isDeliveryLate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isMerchantBankrupt: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isNonFiatOrNft: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
    }),
  ),
  whatWasNotDelivered: Schema.optionalKey(
    ProductTypeSchema.annotate({
      description:
        'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
    }),
  ),
  whoCancelled: Schema.optionalKey(
    Schema.Union([CancellingEntitySchema, Schema.Null]).annotate({
      description:
        'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
}).annotate({ identifier: 'PatchableNotDeliveredInfo' })

export type PatchableNotDeliveredInfo = Schema.Schema.Type<typeof PatchableNotDeliveredInfoSchema>

export const PatchableOtherInfoSchema = Schema.Struct({
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description: 'Your description of the issue for raising a dispute of `type` **other**.',
    }),
  ),
  subType: Schema.optionalKey(
    SubTypeSchema.annotate({
      description:
        'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
    }),
  ),
  whatWasPurchased: Schema.optionalKey(
    ProductTypeSchema.annotate({
      description:
        'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
    }),
  ),
}).annotate({ identifier: 'PatchableOtherInfo' })

export type PatchableOtherInfo = Schema.Schema.Type<typeof PatchableOtherInfoSchema>

export const PatchableDisputeRequestSchema = Schema.Struct({
  duplicateInfo: Schema.optionalKey(
    Schema.Union([PatchableDuplicateInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: Schema.optionalKey(
    Schema.Union([PatchableFraudInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  notDeliveredInfo: Schema.optionalKey(
    Schema.Union([PatchableNotDeliveredInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: Schema.optionalKey(
    Schema.Union([PatchableOtherInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Union([DisputeStatusSchema, Schema.Null]).annotate({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
}).annotate({ identifier: 'PatchableDisputeRequest' })

export type PatchableDisputeRequest = Schema.Schema.Type<typeof PatchableDisputeRequestSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
