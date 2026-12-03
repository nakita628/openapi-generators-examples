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

export const CertificationGuaranteedReservationSchema = type("'GR' | 'RC' | 'AR'")

export type CertificationGuaranteedReservation =
  typeof CertificationGuaranteedReservationSchema.infer

export const ProductTypeSchema = type("'goods' | 'services'")

export type ProductType = typeof ProductTypeSchema.infer

export const MerchantRefuseAdviseSchema = type("'MRRA' | 'MRRM' | 'MICNRM'")

export type MerchantRefuseAdvise = typeof MerchantRefuseAdviseSchema.infer

export const ReturnMethodSchema = type(
  "'faceToFace' | 'fedEx' | 'dhl' | 'ups' | 'postalService' | 'other'",
)

export type ReturnMethod = typeof ReturnMethodSchema.infer

export const ServiceTypeSchema = type("'timeshare' | 'guaranteedReservation' | 'other'")

export type ServiceType = typeof ServiceTypeSchema.infer

export const CancellingEntitySchema = type("'merchant' | 'cardholder'")

export type CancellingEntity = typeof CancellingEntitySchema.infer

export const CancelledInfoSchema = type({
  'attemptedToReturn?': type('boolean').describe(
    'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
  ),
  'certificationGuaranteedReservation?': CertificationGuaranteedReservationSchema.describe(
    'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
  ),
  'dateOfAttemptedReturn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
  ),
  'dateOfCancellation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
  ),
  'dateOfReturn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
  ),
  'dateOfService?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
  ),
  'dateReturnReceived?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
  ),
  'descriptionOfIssue?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe(
      'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
    ),
  'didCardholderCancelBeforeShipment?': type('boolean').describe(
    'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
  ),
  'didCardholderReceiveGoods?': type('boolean').describe(
    'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
  ),
  'didCardholderReturn?': type('boolean').describe(
    'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
  ),
  goodsOrServices: ProductTypeSchema.describe(
    'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
  ),
  'lastExpectedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
  ),
  'merchantRefuseAdvise?': MerchantRefuseAdviseSchema.describe(
    'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
  ),
  'returnMethod?': ReturnMethodSchema.describe(
    'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
  ),
  'serviceType?': ServiceTypeSchema.describe(
    'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
  ),
  'shippingTrackingNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The tracking number for the shipment used to return the merchandise.'),
  'timeshareDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
  ),
  'wasCancellationPolicyProvided?': type('boolean').describe(
    'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
  ),
  'whoCancelled?': CancellingEntitySchema.describe(
    'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
  ),
})

export type CancelledInfo = typeof CancelledInfoSchema.infer

export const CancelledInfoUpdateSchema = type({
  'attemptedToReturn?': type('boolean | null').describe(
    'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
  ),
  'certificationGuaranteedReservation?': type(CertificationGuaranteedReservationSchema)
    .or('null')
    .describe(
      'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
    ),
  'dateOfAttemptedReturn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
    ),
  'dateOfCancellation?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
    ),
  'dateOfReturn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    ),
  'dateOfService?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
    ),
  'dateReturnReceived?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    ),
  'descriptionOfIssue?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters')),
  )
    .or('null')
    .describe(
      'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
    ),
  'didCardholderCancelBeforeShipment?': type('boolean | null').describe(
    'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
  ),
  'didCardholderReceiveGoods?': type('boolean | null').describe(
    'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
  ),
  'didCardholderReturn?': type('boolean | null').describe(
    'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
  ),
  'goodsOrServices?': ProductTypeSchema.describe(
    'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
  ),
  'lastExpectedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    ),
  'merchantRefuseAdvise?': type(MerchantRefuseAdviseSchema)
    .or('null')
    .describe(
      'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
    ),
  'returnMethod?': type(ReturnMethodSchema)
    .or('null')
    .describe(
      'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
    ),
  'serviceType?': type(ServiceTypeSchema)
    .or('null')
    .describe(
      'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
    ),
  'shippingTrackingNumber?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  )
    .or('null')
    .describe('The tracking number for the shipment used to return the merchandise.'),
  'timeshareDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
    ),
  'wasCancellationPolicyProvided?': type('boolean | null').describe(
    'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
  ),
  'whoCancelled?': type(CancellingEntitySchema)
    .or('null')
    .describe(
      'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
    ),
})

export type CancelledInfoUpdate = typeof CancelledInfoUpdateSchema.infer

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

export const DisputeDueToSchema = type("'notAsDescribed' | 'defectiveMerchandise'")

export type DisputeDueTo = typeof DisputeDueToSchema.infer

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

export const NotAsDescribedMerchantRefuseAdviseSchema = type(
  "'MRRA' | 'MRRM' | 'MICNRM' | 'MNLER' | 'MNPCIR'",
)

export type NotAsDescribedMerchantRefuseAdvise =
  typeof NotAsDescribedMerchantRefuseAdviseSchema.infer

export const NotAsDescribedInfoSchema = type({
  'attemptedToReturn?': type('boolean').describe(
    'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
  ),
  'dateAttemptedToReturn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
  ),
  'dateOfCancellation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
  ),
  'dateOfFirstNegotiations?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
  ),
  'dateOfReturn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
  ),
  'dateReturnReceived?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
  ),
  descriptionOfIssue: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe(
      'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
    ),
  didAttemptToResolve: type('boolean').describe(
    'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
  ),
  'didCardholderReturn?': type('boolean').describe(
    'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
  ),
  'didMerchantAcceptCancellation?': type('boolean').describe(
    'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
  ),
  disputeDueTo: DisputeDueToSchema.describe(
    'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
  ),
  'evidenceOfNegotiationsWithMerchant?': type('boolean').describe(
    'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
  ),
  'goodsOrServices?': ProductTypeSchema.describe(
    'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
  ),
  'isNonFiatOrNft?': type('boolean').describe(
    'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
  ),
  'lastExpectedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
  ),
  'reasonMerchantRefused?': NotAsDescribedMerchantRefuseAdviseSchema.describe(
    'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
  ),
  'resolutionProhibitedByLaw?': type('boolean').describe(
    'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
  ),
  'returnMethod?': ReturnMethodSchema.describe(
    'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
  ),
  'shippingTrackingNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The tracking number for the shipment used to return the merchandise.'),
  'whoCancelled?': CancellingEntitySchema.describe(
    'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
  ),
})

export type NotAsDescribedInfo = typeof NotAsDescribedInfoSchema.infer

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
  'cancelledInfo?': CancelledInfoSchema.describe(
    'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
  ),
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
  'notAsDescribedInfo?': NotAsDescribedInfoSchema.describe(
    'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
  ),
  'notDeliveredInfo?': NotDeliveredInfoSchema.describe(
    'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
  ),
  'otherInfo?': OtherInfoSchema.describe(
    'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
  ),
  'status?': DisputeStatusSchema.describe(
    'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
  ),
  transactionId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique reference of the transaction for which you are raising the dispute.'),
  type: DisputeTypeSchema.describe(
    'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
  ),
})

export type DisputeRequest = typeof DisputeRequestSchema.infer

export const DisputeResponseSchema = type({
  'arn?': type('string').describe(
    'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
  ),
  'cancelledInfo?': CancelledInfoSchema.describe(
    'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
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
  'notAsDescribedInfo?': NotAsDescribedInfoSchema.describe(
    'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
  ),
  'notDeliveredInfo?': NotDeliveredInfoSchema.describe(
    'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
  ),
  'otherInfo?': OtherInfoSchema.describe(
    'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
  ),
  'status?': DisputeStatusSchema.describe(
    'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
  ),
  transactionId: type('string').describe(
    'The unique reference of the transaction for which you are raising the dispute.',
  ),
  type: DisputeTypeSchema.describe(
    'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
  ),
})

export type DisputeResponse = typeof DisputeResponseSchema.infer

export const NotAsDescribedInfoUpdateSchema = type({
  'attemptedToReturn?': type('boolean | null').describe(
    'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
  ),
  'dateAttemptedToReturn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
    ),
  'dateOfCancellation?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
    ),
  'dateOfFirstNegotiations?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
    ),
  'dateOfReturn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
    ),
  'dateReturnReceived?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
    ),
  'descriptionOfIssue?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
    .describe(
      'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
    ),
  'didAttemptToResolve?': type('boolean').describe(
    'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
  ),
  'didCardholderReturn?': type('boolean | null').describe(
    'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
  ),
  'didMerchantAcceptCancellation?': type('boolean | null').describe(
    'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
  ),
  'disputeDueTo?': DisputeDueToSchema.describe(
    'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
  ),
  'evidenceOfNegotiationsWithMerchant?': type('boolean | null').describe(
    'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
  ),
  'goodsOrServices?': type(ProductTypeSchema)
    .or('null')
    .describe(
      'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
    ),
  'isNonFiatOrNft?': type('boolean | null').describe(
    'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
  ),
  'lastExpectedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
    ),
  'reasonMerchantRefused?': type(NotAsDescribedMerchantRefuseAdviseSchema)
    .or('null')
    .describe(
      'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
    ),
  'resolutionProhibitedByLaw?': type('boolean | null').describe(
    'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
  ),
  'returnMethod?': type(ReturnMethodSchema)
    .or('null')
    .describe(
      'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
    ),
  'shippingTrackingNumber?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  )
    .or('null')
    .describe('The tracking number for the shipment used to return the merchandise.'),
  'whoCancelled?': type(CancellingEntitySchema)
    .or('null')
    .describe(
      'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
    ),
})

export type NotAsDescribedInfoUpdate = typeof NotAsDescribedInfoUpdateSchema.infer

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
  'cancelledInfo?': type(CancelledInfoUpdateSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    ),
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
  'notAsDescribedInfo?': type(NotAsDescribedInfoUpdateSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
    ),
  'notDeliveredInfo?': type(PatchableNotDeliveredInfoSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    ),
  'otherInfo?': type(PatchableOtherInfoSchema)
    .or('null')
    .describe(
      'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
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
