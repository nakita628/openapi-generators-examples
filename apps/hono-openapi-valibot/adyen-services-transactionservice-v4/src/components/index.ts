import * as v from 'valibot'

export const AmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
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

export const AttachDocumentResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachmentId: v.pipe(
        v.string(),
        v.description('The unique identifier of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachDocumentResponse' }),
)

export type AttachDocumentResponse = v.InferOutput<typeof AttachDocumentResponseSchema>

export const AttachmentTypeSchema = v.pipe(
  v.picklist(['receipt', 'correspondence', 'other']),
  v.metadata({ ref: 'AttachmentType' }),
)

export type AttachmentType = v.InferOutput<typeof AttachmentTypeSchema>

export const CancellingEntitySchema = v.pipe(
  v.picklist(['merchant', 'cardholder']),
  v.metadata({ ref: 'CancellingEntity' }),
)

export type CancellingEntity = v.InferOutput<typeof CancellingEntitySchema>

export const InvalidFieldSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Description of the validation error.')),
    name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
    value: v.pipe(v.string(), v.description('The invalid value.')),
  }),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('A human-readable explanation specific to this occurrence of the problem.'),
        ),
        errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the specific occurrence of the problem if applicable.',
          ),
        ),
        invalidFields: v.pipe(
          v.array(InvalidFieldSchema),
          v.description('Array of fields with validation errors when applicable.'),
        ),
        requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('A short, human-readable summary of the problem type.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
          ),
        ),
      }),
    ),
    v.description('Standardized error response following RFC-7807 format'),
    v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
  ),
  v.metadata({ ref: 'DefaultErrorResponseEntity' }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const DisputeAttachmentSchema = v.pipe(
  v.object({
    attachmentType: v.pipe(
      AttachmentTypeSchema,
      v.description(
        'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
      ),
    ),
    content: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
      ),
    ),
    fileName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/),
        v.minCodePoints(4),
        v.maxCodePoints(17),
      ),
      v.description(
        'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'DisputeAttachment' }),
)

export type DisputeAttachment = v.InferOutput<typeof DisputeAttachmentSchema>

export const DuplicateInfoSchema = v.pipe(
  v.object({
    duplicateTransactionId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
      ),
    ),
    sameCard: v.pipe(
      v.boolean(),
      v.description(
        'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
      ),
    ),
    sameIssuer: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DuplicateInfo' }),
)

export type DuplicateInfo = v.InferOutput<typeof DuplicateInfoSchema>

export const FraudInfoSchema = v.pipe(
  v.object({
    cardDoesNotBelongToCardholder: v.pipe(
      v.boolean(),
      v.description(
        "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
      ),
    ),
    cardWasCounterfeited: v.pipe(v.boolean(), v.description('The card was counterfeited.')),
    descriptionOfIssue: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
      v.description('Your description of the issue for raising a dispute of `type` **fraud**.'),
    ),
    reportOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FraudInfo' }),
)

export type FraudInfo = v.InferOutput<typeof FraudInfoSchema>

export const ProductTypeSchema = v.pipe(
  v.picklist(['goods', 'services']),
  v.metadata({ ref: 'ProductType' }),
)

export type ProductType = v.InferOutput<typeof ProductTypeSchema>

export const NotDeliveredInfoSchema = v.pipe(
  v.object({
    agreedDeliveryLocation: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
        v.description(
          'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
        ),
      ),
    ),
    dateOfCancellation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
        ),
      ),
    ),
    deliveredToWrongLocation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    descriptionOfIssue: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
      v.description(
        'Your description of the issue for raising a dispute of `type` **notDelivered**.',
      ),
    ),
    didCardholderReturn: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    isDeliveryLate: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    isMerchantBankrupt: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    isNonFiatOrNft: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    lastExpectedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
      ),
    ),
    whatWasNotDelivered: v.pipe(
      ProductTypeSchema,
      v.description(
        'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
      ),
    ),
    whoCancelled: v.optional(
      v.pipe(
        CancellingEntitySchema,
        v.description(
          'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'NotDeliveredInfo' }),
)

export type NotDeliveredInfo = v.InferOutput<typeof NotDeliveredInfoSchema>

export const SubTypeSchema = v.pipe(
  v.picklist([
    'atmDispute',
    'cancelledGoodsServices',
    'cancelledRecurring',
    'creditNotProcessed',
    'counterfeit',
    'notAsDescribed',
  ]),
  v.metadata({ ref: 'SubType' }),
)

export type SubType = v.InferOutput<typeof SubTypeSchema>

export const OtherInfoSchema = v.pipe(
  v.object({
    descriptionOfIssue: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
      v.description('Your description of the issue for raising a dispute of `type` **other**.'),
    ),
    subType: v.pipe(
      SubTypeSchema,
      v.description(
        'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
      ),
    ),
    whatWasPurchased: v.pipe(
      ProductTypeSchema,
      v.description(
        'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
      ),
    ),
  }),
  v.metadata({ ref: 'OtherInfo' }),
)

export type OtherInfo = v.InferOutput<typeof OtherInfoSchema>

export const DisputeStatusSchema = v.pipe(
  v.picklist(['draft', 'submitted', 'chargeback', 'secondPresentment', 'won', 'closed']),
  v.metadata({ ref: 'DisputeStatus' }),
)

export type DisputeStatus = v.InferOutput<typeof DisputeStatusSchema>

export const DisputeTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'DisputeType' }))

export type DisputeType = v.InferOutput<typeof DisputeTypeSchema>

export const DisputeRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description('Your description for the dispute.'),
      ),
    ),
    disputedAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
        ),
      ),
    ),
    duplicateInfo: v.optional(
      v.pipe(
        DuplicateInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
        ),
      ),
    ),
    fraudInfo: v.optional(
      v.pipe(
        FraudInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
        ),
      ),
    ),
    notDeliveredInfo: v.optional(
      v.pipe(
        NotDeliveredInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
        ),
      ),
    ),
    otherInfo: v.optional(
      v.pipe(
        OtherInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        DisputeStatusSchema,
        v.description(
          'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
        ),
      ),
    ),
    transactionId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The unique reference of the transaction for which you are raising the dispute.',
      ),
    ),
    type: v.pipe(
      DisputeTypeSchema,
      v.description(
        'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
      ),
    ),
  }),
  v.metadata({ ref: 'DisputeRequest' }),
)

export type DisputeRequest = v.InferOutput<typeof DisputeRequestSchema>

export const DisputeResponseSchema = v.pipe(
  v.object({
    arn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Your description for the dispute.'))),
    disputedAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
        ),
      ),
    ),
    duplicateInfo: v.optional(
      v.pipe(
        DuplicateInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
        ),
      ),
    ),
    fraudInfo: v.optional(
      v.pipe(
        FraudInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the raised dispute.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    notDeliveredInfo: v.optional(
      v.pipe(
        NotDeliveredInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
        ),
      ),
    ),
    otherInfo: v.optional(
      v.pipe(
        OtherInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        DisputeStatusSchema,
        v.description(
          'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
        ),
      ),
    ),
    transactionId: v.pipe(
      v.string(),
      v.description(
        'The unique reference of the transaction for which you are raising the dispute.',
      ),
    ),
    type: v.pipe(
      DisputeTypeSchema,
      v.description(
        'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
      ),
    ),
  }),
  v.metadata({ ref: 'DisputeResponse' }),
)

export type DisputeResponse = v.InferOutput<typeof DisputeResponseSchema>

export const PatchableDuplicateInfoSchema = v.pipe(
  v.partial(
    v.object({
      duplicateTransactionId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
        ),
      ),
      sameCard: v.pipe(
        v.boolean(),
        v.description(
          'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
        ),
      ),
      sameIssuer: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PatchableDuplicateInfo' }),
)

export type PatchableDuplicateInfo = v.InferOutput<typeof PatchableDuplicateInfoSchema>

export const PatchableFraudInfoSchema = v.pipe(
  v.partial(
    v.object({
      cardDoesNotBelongToCardholder: v.pipe(
        v.boolean(),
        v.description(
          "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
        ),
      ),
      cardWasCounterfeited: v.pipe(v.boolean(), v.description('The card was counterfeited.')),
      descriptionOfIssue: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
        v.description('Your description of the issue for raising a dispute of `type` **fraud**.'),
      ),
      reportOnly: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PatchableFraudInfo' }),
)

export type PatchableFraudInfo = v.InferOutput<typeof PatchableFraudInfoSchema>

export const PatchableNotDeliveredInfoSchema = v.pipe(
  v.partial(
    v.object({
      agreedDeliveryLocation: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        v.description(
          'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
        ),
      ),
      dateOfCancellation: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
        ),
      ),
      deliveredToWrongLocation: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
        ),
      ),
      descriptionOfIssue: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
        v.description(
          'Your description of the issue for raising a dispute of `type` **notDelivered**.',
        ),
      ),
      didCardholderReturn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
        ),
      ),
      isDeliveryLate: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
        ),
      ),
      isMerchantBankrupt: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
        ),
      ),
      isNonFiatOrNft: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
        ),
      ),
      lastExpectedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
        ),
      ),
      whatWasNotDelivered: v.pipe(
        ProductTypeSchema,
        v.description(
          'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
        ),
      ),
      whoCancelled: v.pipe(
        v.union([CancellingEntitySchema, v.null()]),
        v.description(
          'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PatchableNotDeliveredInfo' }),
)

export type PatchableNotDeliveredInfo = v.InferOutput<typeof PatchableNotDeliveredInfoSchema>

export const PatchableOtherInfoSchema = v.pipe(
  v.partial(
    v.object({
      descriptionOfIssue: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
        v.description('Your description of the issue for raising a dispute of `type` **other**.'),
      ),
      subType: v.pipe(
        SubTypeSchema,
        v.description(
          'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
        ),
      ),
      whatWasPurchased: v.pipe(
        ProductTypeSchema,
        v.description(
          'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PatchableOtherInfo' }),
)

export type PatchableOtherInfo = v.InferOutput<typeof PatchableOtherInfoSchema>

export const PatchableDisputeRequestSchema = v.pipe(
  v.partial(
    v.object({
      duplicateInfo: v.pipe(
        v.union([PatchableDuplicateInfoSchema, v.null()]),
        v.description(
          'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
        ),
      ),
      fraudInfo: v.pipe(
        v.union([PatchableFraudInfoSchema, v.null()]),
        v.description(
          'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
        ),
      ),
      notDeliveredInfo: v.pipe(
        v.union([PatchableNotDeliveredInfoSchema, v.null()]),
        v.description(
          'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
        ),
      ),
      otherInfo: v.pipe(
        v.union([PatchableOtherInfoSchema, v.null()]),
        v.description(
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
        ),
      ),
      status: v.pipe(
        v.union([DisputeStatusSchema, v.null()]),
        v.description(
          'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PatchableDisputeRequest' }),
)

export type PatchableDisputeRequest = v.InferOutput<typeof PatchableDisputeRequestSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
