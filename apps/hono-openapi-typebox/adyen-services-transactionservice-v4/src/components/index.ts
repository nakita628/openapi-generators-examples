import { Type, type Static } from 'typebox'

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const AttachDocumentResponseSchema = Type.Object(
  {
    attachmentId: Type.Optional(
      Type.String({ description: 'The unique identifier of the attachment.', readOnly: true }),
    ),
  },
  { ref: 'AttachDocumentResponse' },
)

export type AttachDocumentResponse = Static<typeof AttachDocumentResponseSchema>

export const AttachmentTypeSchema = Type.Union(
  [Type.Literal('receipt'), Type.Literal('correspondence'), Type.Literal('other')],
  { ref: 'AttachmentType' },
)

export type AttachmentType = Static<typeof AttachmentTypeSchema>

export const CancellingEntitySchema = Type.Union(
  [Type.Literal('merchant'), Type.Literal('cardholder')],
  { ref: 'CancellingEntity' },
)

export type CancellingEntity = Static<typeof CancellingEntitySchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const DisputeAttachmentSchema = Type.Object(
  {
    attachmentType: AttachmentTypeSchema,
    content: Type.String({
      minLength: 1,
      description:
        'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
    }),
    fileName: Type.String({
      pattern: '([^\\s]+(\\.(?i)(jpeg|tiff|pdf))$)',
      minLength: 4,
      maxLength: 17,
      description:
        'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
    }),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the attachment.', readOnly: true }),
    ),
  },
  { ref: 'DisputeAttachment' },
)

export type DisputeAttachment = Static<typeof DisputeAttachmentSchema>

export const DuplicateInfoSchema = Type.Object(
  {
    duplicateTransactionId: Type.String({
      minLength: 1,
      description:
        'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
    }),
    sameCard: Type.Boolean({
      description:
        'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
    }),
    sameIssuer: Type.Optional(
      Type.Boolean({
        description:
          'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
      }),
    ),
  },
  { ref: 'DuplicateInfo' },
)

export type DuplicateInfo = Static<typeof DuplicateInfoSchema>

export const FraudInfoSchema = Type.Object(
  {
    cardDoesNotBelongToCardholder: Type.Boolean({
      description:
        "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
    }),
    cardWasCounterfeited: Type.Boolean({ description: 'The card was counterfeited.' }),
    descriptionOfIssue: Type.String({
      minLength: 0,
      maxLength: 2500,
      description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
    }),
    reportOnly: Type.Optional(
      Type.Boolean({
        description:
          'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
      }),
    ),
  },
  { ref: 'FraudInfo' },
)

export type FraudInfo = Static<typeof FraudInfoSchema>

export const ProductTypeSchema = Type.Union([Type.Literal('goods'), Type.Literal('services')], {
  ref: 'ProductType',
})

export type ProductType = Static<typeof ProductTypeSchema>

export const NotDeliveredInfoSchema = Type.Object(
  {
    agreedDeliveryLocation: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 500,
        description:
          'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
      }),
    ),
    dateOfCancellation: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
      }),
    ),
    deliveredToWrongLocation: Type.Optional(
      Type.Boolean({
        description:
          'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
      }),
    ),
    descriptionOfIssue: Type.String({
      minLength: 0,
      maxLength: 2500,
      description:
        'Your description of the issue for raising a dispute of `type` **notDelivered**.',
    }),
    didCardholderReturn: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
      }),
    ),
    isDeliveryLate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
      }),
    ),
    isMerchantBankrupt: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
      }),
    ),
    isNonFiatOrNft: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
      }),
    ),
    lastExpectedDate: Type.String({
      format: 'date',
      description:
        'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
    }),
    whatWasNotDelivered: ProductTypeSchema,
    whoCancelled: Type.Optional(CancellingEntitySchema),
  },
  { ref: 'NotDeliveredInfo' },
)

export type NotDeliveredInfo = Static<typeof NotDeliveredInfoSchema>

export const SubTypeSchema = Type.Union(
  [
    Type.Literal('atmDispute'),
    Type.Literal('cancelledGoodsServices'),
    Type.Literal('cancelledRecurring'),
    Type.Literal('creditNotProcessed'),
    Type.Literal('counterfeit'),
    Type.Literal('notAsDescribed'),
  ],
  { ref: 'SubType' },
)

export type SubType = Static<typeof SubTypeSchema>

export const OtherInfoSchema = Type.Object(
  {
    descriptionOfIssue: Type.String({
      minLength: 0,
      maxLength: 2500,
      description: 'Your description of the issue for raising a dispute of `type` **other**.',
    }),
    subType: SubTypeSchema,
    whatWasPurchased: ProductTypeSchema,
  },
  { ref: 'OtherInfo' },
)

export type OtherInfo = Static<typeof OtherInfoSchema>

export const DisputeStatusSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('submitted'),
    Type.Literal('chargeback'),
    Type.Literal('secondPresentment'),
    Type.Literal('won'),
    Type.Literal('closed'),
  ],
  { ref: 'DisputeStatus' },
)

export type DisputeStatus = Static<typeof DisputeStatusSchema>

export const DisputeTypeSchema = Type.String({ ref: 'DisputeType' })

export type DisputeType = Static<typeof DisputeTypeSchema>

export const DisputeRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 50,
        description: 'Your description for the dispute.',
      }),
    ),
    disputedAmount: Type.Optional(AmountSchema),
    duplicateInfo: Type.Optional(DuplicateInfoSchema),
    fraudInfo: Type.Optional(FraudInfoSchema),
    notDeliveredInfo: Type.Optional(NotDeliveredInfoSchema),
    otherInfo: Type.Optional(OtherInfoSchema),
    status: Type.Optional(DisputeStatusSchema),
    transactionId: Type.String({
      minLength: 1,
      description: 'The unique reference of the transaction for which you are raising the dispute.',
    }),
    type: DisputeTypeSchema,
  },
  { ref: 'DisputeRequest' },
)

export type DisputeRequest = Static<typeof DisputeRequestSchema>

export const DisputeResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.String({
        description:
          'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Your description for the dispute.' })),
    disputedAmount: Type.Optional(AmountSchema),
    duplicateInfo: Type.Optional(DuplicateInfoSchema),
    fraudInfo: Type.Optional(FraudInfoSchema),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the raised dispute.', readOnly: true }),
    ),
    notDeliveredInfo: Type.Optional(NotDeliveredInfoSchema),
    otherInfo: Type.Optional(OtherInfoSchema),
    status: Type.Optional(DisputeStatusSchema),
    transactionId: Type.String({
      description: 'The unique reference of the transaction for which you are raising the dispute.',
    }),
    type: DisputeTypeSchema,
  },
  { ref: 'DisputeResponse' },
)

export type DisputeResponse = Static<typeof DisputeResponseSchema>

export const PatchableDuplicateInfoSchema = Type.Object(
  {
    duplicateTransactionId: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
      }),
    ),
    sameCard: Type.Optional(
      Type.Boolean({
        description:
          'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
      }),
    ),
    sameIssuer: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchableDuplicateInfo' },
)

export type PatchableDuplicateInfo = Static<typeof PatchableDuplicateInfoSchema>

export const PatchableFraudInfoSchema = Type.Object(
  {
    cardDoesNotBelongToCardholder: Type.Optional(
      Type.Boolean({
        description:
          "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
      }),
    ),
    cardWasCounterfeited: Type.Optional(
      Type.Boolean({ description: 'The card was counterfeited.' }),
    ),
    descriptionOfIssue: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2500,
        description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
      }),
    ),
    reportOnly: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchableFraudInfo' },
)

export type PatchableFraudInfo = Static<typeof PatchableFraudInfoSchema>

export const PatchableNotDeliveredInfoSchema = Type.Object(
  {
    agreedDeliveryLocation: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 500,
          description:
            'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfCancellation: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
        }),
        Type.Null(),
      ]),
    ),
    deliveredToWrongLocation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    descriptionOfIssue: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2500,
        description:
          'Your description of the issue for raising a dispute of `type` **notDelivered**.',
      }),
    ),
    didCardholderReturn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    isDeliveryLate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    isMerchantBankrupt: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    isNonFiatOrNft: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    lastExpectedDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
      }),
    ),
    whatWasNotDelivered: Type.Optional(ProductTypeSchema),
    whoCancelled: Type.Optional(
      Type.Union([CancellingEntitySchema, Type.Null()], {
        description:
          'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
      }),
    ),
  },
  { ref: 'PatchableNotDeliveredInfo' },
)

export type PatchableNotDeliveredInfo = Static<typeof PatchableNotDeliveredInfoSchema>

export const PatchableOtherInfoSchema = Type.Object(
  {
    descriptionOfIssue: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2500,
        description: 'Your description of the issue for raising a dispute of `type` **other**.',
      }),
    ),
    subType: Type.Optional(SubTypeSchema),
    whatWasPurchased: Type.Optional(ProductTypeSchema),
  },
  { ref: 'PatchableOtherInfo' },
)

export type PatchableOtherInfo = Static<typeof PatchableOtherInfoSchema>

export const PatchableDisputeRequestSchema = Type.Object(
  {
    duplicateInfo: Type.Optional(
      Type.Union([PatchableDuplicateInfoSchema, Type.Null()], {
        description:
          'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
      }),
    ),
    fraudInfo: Type.Optional(
      Type.Union([PatchableFraudInfoSchema, Type.Null()], {
        description:
          'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
      }),
    ),
    notDeliveredInfo: Type.Optional(
      Type.Union([PatchableNotDeliveredInfoSchema, Type.Null()], {
        description:
          'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
      }),
    ),
    otherInfo: Type.Optional(
      Type.Union([PatchableOtherInfoSchema, Type.Null()], {
        description:
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
      }),
    ),
    status: Type.Optional(
      Type.Union([DisputeStatusSchema, Type.Null()], {
        description:
          'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
      }),
    ),
  },
  { ref: 'PatchableDisputeRequest' },
)

export type PatchableDisputeRequest = Static<typeof PatchableDisputeRequestSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
