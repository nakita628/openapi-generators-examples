import { t } from 'elysia'

export const AmountSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
  }),
})

export const AttachDocumentResponseSchema = t.Object({
  attachmentId: t.ReadonlyOptional(
    t.String({ description: 'The unique identifier of the attachment.', readOnly: true }),
  ),
})

export const AttachmentTypeSchema = t.UnionEnum(['receipt', 'correspondence', 'other'], {
  default: undefined,
})

export const CancellingEntitySchema = t.UnionEnum(['merchant', 'cardholder'], {
  default: undefined,
})

export const InvalidFieldSchema = t.Object({
  message: t.String({ description: 'Description of the validation error.' }),
  name: t.String({ description: 'The field that has an invalid value.' }),
  value: t.String({ description: 'The invalid value.' }),
})

export const DefaultErrorResponseEntitySchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'Unique business error code.' })),
    instance: t.Optional(
      t.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The unique reference for the request.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
    description: 'Standardized error response following RFC-7807 format',
  },
)

export const DisputeAttachmentSchema = t.Object({
  attachmentType: AttachmentTypeSchema,
  content: t.String({
    minLength: 1,
    description:
      'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
  }),
  fileName: t.String({
    pattern: '([^\\s]+(\\.(?i)(jpeg|tiff|pdf))$)',
    minLength: 4,
    maxLength: 17,
    description:
      'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
  }),
  id: t.ReadonlyOptional(
    t.String({ description: 'The unique identifier of the attachment.', readOnly: true }),
  ),
})

export const DuplicateInfoSchema = t.Object({
  duplicateTransactionId: t.String({
    minLength: 1,
    description:
      'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
  }),
  sameCard: t.Boolean({
    description:
      'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
  }),
  sameIssuer: t.Optional(
    t.Boolean({
      description:
        'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
    }),
  ),
})

export const FraudInfoSchema = t.Object({
  cardDoesNotBelongToCardholder: t.Boolean({
    description:
      "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
  }),
  cardWasCounterfeited: t.Boolean({ description: 'The card was counterfeited.' }),
  descriptionOfIssue: t.String({
    minLength: 0,
    maxLength: 2500,
    description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
  }),
  reportOnly: t.Optional(
    t.Boolean({
      description:
        'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
    }),
  ),
})

export const ProductTypeSchema = t.UnionEnum(['goods', 'services'], { default: undefined })

export const NotDeliveredInfoSchema = t.Object({
  agreedDeliveryLocation: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 500,
      description:
        'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    }),
  ),
  dateOfCancellation: t.Optional(
    t.Date({
      description:
        'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
    }),
  ),
  deliveredToWrongLocation: t.Optional(
    t.Boolean({
      description:
        'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
    }),
  ),
  descriptionOfIssue: t.String({
    minLength: 0,
    maxLength: 2500,
    description: 'Your description of the issue for raising a dispute of `type` **notDelivered**.',
  }),
  didCardholderReturn: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isDeliveryLate: t.Optional(
    t.Boolean({
      description:
        'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isMerchantBankrupt: t.Optional(
    t.Boolean({
      description:
        'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isNonFiatOrNft: t.Optional(
    t.Boolean({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: t.Date({
    description:
      'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
  }),
  whatWasNotDelivered: ProductTypeSchema,
  whoCancelled: t.Optional(CancellingEntitySchema),
})

export const SubTypeSchema = t.UnionEnum(
  [
    'atmDispute',
    'cancelledGoodsServices',
    'cancelledRecurring',
    'creditNotProcessed',
    'counterfeit',
    'notAsDescribed',
  ],
  { default: undefined },
)

export const OtherInfoSchema = t.Object({
  descriptionOfIssue: t.String({
    minLength: 0,
    maxLength: 2500,
    description: 'Your description of the issue for raising a dispute of `type` **other**.',
  }),
  subType: SubTypeSchema,
  whatWasPurchased: ProductTypeSchema,
})

export const DisputeStatusSchema = t.UnionEnum(
  ['draft', 'submitted', 'chargeback', 'secondPresentment', 'won', 'closed'],
  { default: undefined },
)

export const DisputeTypeSchema = t.String()

export const DisputeRequestSchema = t.Object({
  description: t.Optional(
    t.String({ minLength: 0, maxLength: 50, description: 'Your description for the dispute.' }),
  ),
  disputedAmount: t.Optional(AmountSchema),
  duplicateInfo: t.Optional(DuplicateInfoSchema),
  fraudInfo: t.Optional(FraudInfoSchema),
  notDeliveredInfo: t.Optional(NotDeliveredInfoSchema),
  otherInfo: t.Optional(OtherInfoSchema),
  status: t.Optional(DisputeStatusSchema),
  transactionId: t.String({
    minLength: 1,
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema,
})

export const DisputeResponseSchema = t.Object({
  arn: t.ReadonlyOptional(
    t.String({
      description:
        'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
      readOnly: true,
    }),
  ),
  description: t.Optional(t.String({ description: 'Your description for the dispute.' })),
  disputedAmount: t.Optional(AmountSchema),
  duplicateInfo: t.Optional(DuplicateInfoSchema),
  fraudInfo: t.Optional(FraudInfoSchema),
  id: t.ReadonlyOptional(
    t.String({ description: 'The unique identifier of the raised dispute.', readOnly: true }),
  ),
  notDeliveredInfo: t.Optional(NotDeliveredInfoSchema),
  otherInfo: t.Optional(OtherInfoSchema),
  status: t.Optional(DisputeStatusSchema),
  transactionId: t.String({
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema,
})

export const PatchableDuplicateInfoSchema = t.Object({
  duplicateTransactionId: t.Optional(
    t.String({
      minLength: 1,
      description:
        'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
    }),
  ),
  sameCard: t.Optional(
    t.Boolean({
      description:
        'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
    }),
  ),
  sameIssuer: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
})

export const PatchableFraudInfoSchema = t.Object({
  cardDoesNotBelongToCardholder: t.Optional(
    t.Boolean({
      description:
        "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
    }),
  ),
  cardWasCounterfeited: t.Optional(t.Boolean({ description: 'The card was counterfeited.' })),
  descriptionOfIssue: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2500,
      description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
    }),
  ),
  reportOnly: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
      }),
      t.Null(),
    ]),
  ),
})

export const PatchableNotDeliveredInfoSchema = t.Object({
  agreedDeliveryLocation: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 500,
        description:
          'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfCancellation: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
      }),
      t.Null(),
    ]),
  ),
  deliveredToWrongLocation: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  descriptionOfIssue: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2500,
      description:
        'Your description of the issue for raising a dispute of `type` **notDelivered**.',
    }),
  ),
  didCardholderReturn: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  isDeliveryLate: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  isMerchantBankrupt: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  isNonFiatOrNft: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  lastExpectedDate: t.Optional(
    t.Date({
      description:
        'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
    }),
  ),
  whatWasNotDelivered: t.Optional(ProductTypeSchema),
  whoCancelled: t.Optional(
    t.Union([CancellingEntitySchema, t.Null()], {
      description:
        'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
})

export const PatchableOtherInfoSchema = t.Object({
  descriptionOfIssue: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2500,
      description: 'Your description of the issue for raising a dispute of `type` **other**.',
    }),
  ),
  subType: t.Optional(SubTypeSchema),
  whatWasPurchased: t.Optional(ProductTypeSchema),
})

export const PatchableDisputeRequestSchema = t.Object({
  duplicateInfo: t.Optional(
    t.Union([PatchableDuplicateInfoSchema, t.Null()], {
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: t.Optional(
    t.Union([PatchableFraudInfoSchema, t.Null()], {
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  notDeliveredInfo: t.Optional(
    t.Union([PatchableNotDeliveredInfoSchema, t.Null()], {
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: t.Optional(
    t.Union([PatchableOtherInfoSchema, t.Null()], {
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
    }),
  ),
  status: t.Optional(
    t.Union([DisputeStatusSchema, t.Null()], {
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
})
