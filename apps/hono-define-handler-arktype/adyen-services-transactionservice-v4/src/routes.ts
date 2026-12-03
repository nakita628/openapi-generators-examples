import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmountSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
})

export type Amount = typeof AmountSchema.infer

export const AttachDocumentResponseSchema = type({
  'attachmentId?': type('string').describe('The unique identifier of the attachment.'),
})

export type AttachDocumentResponse = typeof AttachDocumentResponseSchema.infer

export const AttachmentTypeSchema = type("'receipt' | 'correspondence' | 'other'")

export type AttachmentType = typeof AttachmentTypeSchema.infer

export const CancellingEntitySchema = type("'merchant' | 'cardholder'")

export type CancellingEntity = typeof CancellingEntitySchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const DisputeAttachmentSchema = type({
  attachmentType: AttachmentTypeSchema.describe(
    'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
  ),
  content: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
    ),
  fileName: type('string')
    .and(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/)
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe(
      'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
    ),
  'id?': type('string').describe('The unique identifier of the attachment.'),
})

export type DisputeAttachment = typeof DisputeAttachmentSchema.infer

export const DuplicateInfoSchema = type({
  duplicateTransactionId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
    ),
  sameCard: type('boolean').describe(
    'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
  ),
  'sameIssuer?': type('boolean').describe(
    'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
  ),
})

export type DuplicateInfo = typeof DuplicateInfoSchema.infer

export const FraudInfoSchema = type({
  cardDoesNotBelongToCardholder: type('boolean').describe(
    "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
  ),
  cardWasCounterfeited: type('boolean').describe('The card was counterfeited.'),
  descriptionOfIssue: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe('Your description of the issue for raising a dispute of `type` **fraud**.'),
  'reportOnly?': type('boolean').describe(
    'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
  ),
})

export type FraudInfo = typeof FraudInfoSchema.infer

export const ProductTypeSchema = type("'goods' | 'services'")

export type ProductType = typeof ProductTypeSchema.infer

export const NotDeliveredInfoSchema = type({
  'agreedDeliveryLocation?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    ),
  'dateOfCancellation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the undelivered goods or services were cancelled in YYYY-MM-DD format.'),
  'deliveredToWrongLocation?': type('boolean').describe(
    'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
  ),
  descriptionOfIssue: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe('Your description of the issue for raising a dispute of `type` **notDelivered**.'),
  'didCardholderReturn?': type('boolean').describe(
    'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
  ),
  'isDeliveryLate?': type('boolean').describe(
    'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
  ),
  'isMerchantBankrupt?': type('boolean').describe(
    'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
  ),
  'isNonFiatOrNft?': type('boolean').describe(
    'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
  ),
  lastExpectedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
  ),
  whatWasNotDelivered: ProductTypeSchema.describe(
    'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
  ),
  'whoCancelled?': CancellingEntitySchema.describe(
    'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
  ),
})

export type NotDeliveredInfo = typeof NotDeliveredInfoSchema.infer

export const SubTypeSchema = type(
  "'atmDispute' | 'cancelledGoodsServices' | 'cancelledRecurring' | 'creditNotProcessed' | 'counterfeit' | 'notAsDescribed'",
)

export type SubType = typeof SubTypeSchema.infer

export const OtherInfoSchema = type({
  descriptionOfIssue: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe('Your description of the issue for raising a dispute of `type` **other**.'),
  subType: SubTypeSchema.describe(
    'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
  ),
  whatWasPurchased: ProductTypeSchema.describe(
    'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
  ),
})

export type OtherInfo = typeof OtherInfoSchema.infer

export const DisputeStatusSchema = type(
  "'draft' | 'submitted' | 'chargeback' | 'secondPresentment' | 'won' | 'closed'",
)

export type DisputeStatus = typeof DisputeStatusSchema.infer

export const DisputeTypeSchema = type('string')

export type DisputeType = typeof DisputeTypeSchema.infer

export const DisputeRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Your description for the dispute.'),
  'disputedAmount?': AmountSchema.describe(
    'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
  ),
  'duplicateInfo?': DuplicateInfoSchema.describe(
    'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
  ),
  'fraudInfo?': FraudInfoSchema.describe(
    'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
  ),
  'notDeliveredInfo?': NotDeliveredInfoSchema.describe(
    'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
  ),
  'otherInfo?': OtherInfoSchema.describe(
    'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
  ),
  'status?': DisputeStatusSchema.describe(
    'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
  ),
  transactionId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique reference of the transaction for which you are raising the dispute.'),
  type: DisputeTypeSchema.describe(
    'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
  ),
})

export type DisputeRequest = typeof DisputeRequestSchema.infer

export const DisputeResponseSchema = type({
  'arn?': type('string').describe(
    'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
  ),
  'description?': type('string').describe('Your description for the dispute.'),
  'disputedAmount?': AmountSchema.describe(
    'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
  ),
  'duplicateInfo?': DuplicateInfoSchema.describe(
    'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
  ),
  'fraudInfo?': FraudInfoSchema.describe(
    'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
  ),
  'id?': type('string').describe('The unique identifier of the raised dispute.'),
  'notDeliveredInfo?': NotDeliveredInfoSchema.describe(
    'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
  ),
  'otherInfo?': OtherInfoSchema.describe(
    'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
  ),
  'status?': DisputeStatusSchema.describe(
    'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
  ),
  transactionId: type('string').describe(
    'The unique reference of the transaction for which you are raising the dispute.',
  ),
  type: DisputeTypeSchema.describe(
    'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
  ),
})

export type DisputeResponse = typeof DisputeResponseSchema.infer

export const PatchableDuplicateInfoSchema = type({
  'duplicateTransactionId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
    ),
  'sameCard?': type('boolean').describe(
    'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
  ),
  'sameIssuer?': type('boolean | null').describe(
    'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
  ),
})

export type PatchableDuplicateInfo = typeof PatchableDuplicateInfoSchema.infer

export const PatchableFraudInfoSchema = type({
  'cardDoesNotBelongToCardholder?': type('boolean').describe(
    "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
  ),
  'cardWasCounterfeited?': type('boolean').describe('The card was counterfeited.'),
  'descriptionOfIssue?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe('Your description of the issue for raising a dispute of `type` **fraud**.'),
  'reportOnly?': type('boolean | null').describe(
    'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
  ),
})

export type PatchableFraudInfo = typeof PatchableFraudInfoSchema.infer

export const PatchableNotDeliveredInfoSchema = type({
  'agreedDeliveryLocation?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe(
      'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    ),
  'dateOfCancellation?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date the undelivered goods or services were cancelled in YYYY-MM-DD format.'),
  'deliveredToWrongLocation?': type('boolean | null').describe(
    'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
  ),
  'descriptionOfIssue?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe('Your description of the issue for raising a dispute of `type` **notDelivered**.'),
  'didCardholderReturn?': type('boolean | null').describe(
    'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
  ),
  'isDeliveryLate?': type('boolean | null').describe(
    'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
  ),
  'isMerchantBankrupt?': type('boolean | null').describe(
    'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
  ),
  'isNonFiatOrNft?': type('boolean | null').describe(
    'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
  ),
  'lastExpectedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
  ),
  'whatWasNotDelivered?': ProductTypeSchema.describe(
    'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
  ),
  'whoCancelled?': type(CancellingEntitySchema)
    .or('null')
    .describe(
      'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    ),
})

export type PatchableNotDeliveredInfo = typeof PatchableNotDeliveredInfoSchema.infer

export const PatchableOtherInfoSchema = type({
  'descriptionOfIssue?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe('Your description of the issue for raising a dispute of `type` **other**.'),
  'subType?': SubTypeSchema.describe(
    'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
  ),
  'whatWasPurchased?': ProductTypeSchema.describe(
    'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
  ),
})

export type PatchableOtherInfo = typeof PatchableOtherInfoSchema.infer

export const PatchableDisputeRequestSchema = type({
  'duplicateInfo?': type(PatchableDuplicateInfoSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    ),
  'fraudInfo?': type(PatchableFraudInfoSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    ),
  'notDeliveredInfo?': type(PatchableNotDeliveredInfoSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    ),
  'otherInfo?': type(PatchableOtherInfoSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
    ),
  'status?': type(DisputeStatusSchema)
    .or('null')
    .describe(
      'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    ),
})

export type PatchableDisputeRequest = typeof PatchableDisputeRequestSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getDisputesHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': 'string',
      'paymentInstrument?': 'string',
      'createdSince?': 'string',
      'createdUntil?': 'string',
      'offset?': 'string',
      'limit?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type(DisputeResponseSchema).array()).array()['~standard'] },
})

export const postDisputesHandler = defineHandler({
  json: { '~standard': DisputeRequestSchema['~standard'] },
  response: { '~standard': DisputeResponseSchema['~standard'] },
})

export const getDisputesDisputeIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ disputeId: 'string' })['~standard'] },
  response: { '~standard': type(DisputeAttachmentSchema).array()['~standard'] },
})

export const postDisputesDisputeIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ disputeId: 'string' })['~standard'] },
  json: { '~standard': DisputeAttachmentSchema['~standard'] },
  response: { '~standard': AttachDocumentResponseSchema['~standard'] },
})

export const getDisputesDisputeIdAttachmentsAttachmentIdHandler = defineHandler({
  param: { '~standard': type({ disputeId: 'string', attachmentId: 'string' })['~standard'] },
  response: { '~standard': DisputeAttachmentSchema['~standard'] },
})

export const deleteDisputesDisputeIdAttachmentsAttachmentIdHandler = defineHandler({
  param: { '~standard': type({ disputeId: 'string', attachmentId: 'string' })['~standard'] },
})

export const getDisputesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DisputeResponseSchema['~standard'] },
})

export const patchDisputesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchableDisputeRequestSchema['~standard'] },
  response: { '~standard': DisputeResponseSchema['~standard'] },
})
