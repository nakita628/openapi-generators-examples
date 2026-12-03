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

export const CertificationGuaranteedReservationSchema = v.pipe(
  v.picklist(['GR', 'RC', 'AR']),
  v.metadata({ ref: 'CertificationGuaranteedReservation' }),
)

export type CertificationGuaranteedReservation = v.InferOutput<
  typeof CertificationGuaranteedReservationSchema
>

export const ProductTypeSchema = v.pipe(
  v.picklist(['goods', 'services']),
  v.metadata({ ref: 'ProductType' }),
)

export type ProductType = v.InferOutput<typeof ProductTypeSchema>

export const MerchantRefuseAdviseSchema = v.pipe(
  v.picklist(['MRRA', 'MRRM', 'MICNRM']),
  v.metadata({ ref: 'MerchantRefuseAdvise' }),
)

export type MerchantRefuseAdvise = v.InferOutput<typeof MerchantRefuseAdviseSchema>

export const ReturnMethodSchema = v.pipe(
  v.picklist(['faceToFace', 'fedEx', 'dhl', 'ups', 'postalService', 'other']),
  v.metadata({ ref: 'ReturnMethod' }),
)

export type ReturnMethod = v.InferOutput<typeof ReturnMethodSchema>

export const ServiceTypeSchema = v.pipe(
  v.picklist(['timeshare', 'guaranteedReservation', 'other']),
  v.metadata({ ref: 'ServiceType' }),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const CancellingEntitySchema = v.pipe(
  v.picklist(['merchant', 'cardholder']),
  v.metadata({ ref: 'CancellingEntity' }),
)

export type CancellingEntity = v.InferOutput<typeof CancellingEntitySchema>

export const CancelledInfoSchema = v.pipe(
  v.object({
    attemptedToReturn: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
        ),
      ),
    ),
    certificationGuaranteedReservation: v.optional(
      v.pipe(
        CertificationGuaranteedReservationSchema,
        v.description(
          'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
        ),
      ),
    ),
    dateOfAttemptedReturn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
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
          'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
        ),
      ),
    ),
    dateOfReturn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
        ),
      ),
    ),
    dateOfService: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
        ),
      ),
    ),
    dateReturnReceived: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
        ),
      ),
    ),
    descriptionOfIssue: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
        v.description(
          'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
        ),
      ),
    ),
    didCardholderCancelBeforeShipment: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
        ),
      ),
    ),
    didCardholderReceiveGoods: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
        ),
      ),
    ),
    didCardholderReturn: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
        ),
      ),
    ),
    goodsOrServices: v.pipe(
      ProductTypeSchema,
      v.description(
        'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
      ),
    ),
    lastExpectedDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
        ),
      ),
    ),
    merchantRefuseAdvise: v.optional(
      v.pipe(
        MerchantRefuseAdviseSchema,
        v.description(
          'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
        ),
      ),
    ),
    returnMethod: v.optional(
      v.pipe(
        ReturnMethodSchema,
        v.description(
          'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
        ),
      ),
    ),
    serviceType: v.optional(
      v.pipe(
        ServiceTypeSchema,
        v.description(
          'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
        ),
      ),
    ),
    shippingTrackingNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description('The tracking number for the shipment used to return the merchandise.'),
      ),
    ),
    timeshareDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
        ),
      ),
    ),
    wasCancellationPolicyProvided: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
        ),
      ),
    ),
    whoCancelled: v.optional(
      v.pipe(
        CancellingEntitySchema,
        v.description(
          'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CancelledInfo' }),
)

export type CancelledInfo = v.InferOutput<typeof CancelledInfoSchema>

export const CancelledInfoUpdateSchema = v.pipe(
  v.partial(
    v.object({
      attemptedToReturn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
        ),
      ),
      certificationGuaranteedReservation: v.pipe(
        v.union([CertificationGuaranteedReservationSchema, v.null()]),
        v.description(
          'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
        ),
      ),
      dateOfAttemptedReturn: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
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
          'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
        ),
      ),
      dateOfReturn: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
        ),
      ),
      dateOfService: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
        ),
      ),
      dateReturnReceived: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
        ),
      ),
      descriptionOfIssue: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500))),
        v.description(
          'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
        ),
      ),
      didCardholderCancelBeforeShipment: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
        ),
      ),
      didCardholderReceiveGoods: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
        ),
      ),
      didCardholderReturn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
        ),
      ),
      goodsOrServices: v.pipe(
        ProductTypeSchema,
        v.description(
          'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
        ),
      ),
      lastExpectedDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
        ),
      ),
      merchantRefuseAdvise: v.pipe(
        v.union([MerchantRefuseAdviseSchema, v.null()]),
        v.description(
          'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
        ),
      ),
      returnMethod: v.pipe(
        v.union([ReturnMethodSchema, v.null()]),
        v.description(
          'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
        ),
      ),
      serviceType: v.pipe(
        v.union([ServiceTypeSchema, v.null()]),
        v.description(
          'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
        ),
      ),
      shippingTrackingNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50))),
        v.description('The tracking number for the shipment used to return the merchandise.'),
      ),
      timeshareDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
        ),
      ),
      wasCancellationPolicyProvided: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
        ),
      ),
      whoCancelled: v.pipe(
        v.union([CancellingEntitySchema, v.null()]),
        v.description(
          'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CancelledInfoUpdate' }),
)

export type CancelledInfoUpdate = v.InferOutput<typeof CancelledInfoUpdateSchema>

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

export const DisputeDueToSchema = v.pipe(
  v.picklist(['notAsDescribed', 'defectiveMerchandise']),
  v.metadata({ ref: 'DisputeDueTo' }),
)

export type DisputeDueTo = v.InferOutput<typeof DisputeDueToSchema>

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

export const NotAsDescribedMerchantRefuseAdviseSchema = v.pipe(
  v.picklist(['MRRA', 'MRRM', 'MICNRM', 'MNLER', 'MNPCIR']),
  v.metadata({ ref: 'NotAsDescribedMerchantRefuseAdvise' }),
)

export type NotAsDescribedMerchantRefuseAdvise = v.InferOutput<
  typeof NotAsDescribedMerchantRefuseAdviseSchema
>

export const NotAsDescribedInfoSchema = v.pipe(
  v.object({
    attemptedToReturn: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
        ),
      ),
    ),
    dateAttemptedToReturn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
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
          'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
        ),
      ),
    ),
    dateOfFirstNegotiations: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
        ),
      ),
    ),
    dateOfReturn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
        ),
      ),
    ),
    dateReturnReceived: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
        ),
      ),
    ),
    descriptionOfIssue: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
      v.description(
        'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
      ),
    ),
    didAttemptToResolve: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
      ),
    ),
    didCardholderReturn: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    didMerchantAcceptCancellation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    disputeDueTo: v.pipe(
      DisputeDueToSchema,
      v.description(
        'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
      ),
    ),
    evidenceOfNegotiationsWithMerchant: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
        ),
      ),
    ),
    goodsOrServices: v.optional(
      v.pipe(
        ProductTypeSchema,
        v.description(
          'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
        ),
      ),
    ),
    isNonFiatOrNft: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    lastExpectedDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
        ),
      ),
    ),
    reasonMerchantRefused: v.optional(
      v.pipe(
        NotAsDescribedMerchantRefuseAdviseSchema,
        v.description(
          'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
        ),
      ),
    ),
    resolutionProhibitedByLaw: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
        ),
      ),
    ),
    returnMethod: v.optional(
      v.pipe(
        ReturnMethodSchema,
        v.description(
          'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
        ),
      ),
    ),
    shippingTrackingNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description('The tracking number for the shipment used to return the merchandise.'),
      ),
    ),
    whoCancelled: v.optional(
      v.pipe(
        CancellingEntitySchema,
        v.description(
          'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'NotAsDescribedInfo' }),
)

export type NotAsDescribedInfo = v.InferOutput<typeof NotAsDescribedInfoSchema>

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
    cancelledInfo: v.optional(
      v.pipe(
        CancelledInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
        ),
      ),
    ),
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
    notAsDescribedInfo: v.optional(
      v.pipe(
        NotAsDescribedInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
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
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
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
        'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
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
    cancelledInfo: v.optional(
      v.pipe(
        CancelledInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
        ),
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
    notAsDescribedInfo: v.optional(
      v.pipe(
        NotAsDescribedInfoSchema,
        v.description(
          'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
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
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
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
        'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
      ),
    ),
  }),
  v.metadata({ ref: 'DisputeResponse' }),
)

export type DisputeResponse = v.InferOutput<typeof DisputeResponseSchema>

export const NotAsDescribedInfoUpdateSchema = v.pipe(
  v.partial(
    v.object({
      attemptedToReturn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
        ),
      ),
      dateAttemptedToReturn: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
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
          'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
        ),
      ),
      dateOfFirstNegotiations: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
        ),
      ),
      dateOfReturn: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
        ),
      ),
      dateReturnReceived: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
        ),
      ),
      descriptionOfIssue: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
        v.description(
          'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
        ),
      ),
      didAttemptToResolve: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
        ),
      ),
      didCardholderReturn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
        ),
      ),
      didMerchantAcceptCancellation: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
        ),
      ),
      disputeDueTo: v.pipe(
        DisputeDueToSchema,
        v.description(
          'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
        ),
      ),
      evidenceOfNegotiationsWithMerchant: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
        ),
      ),
      goodsOrServices: v.pipe(
        v.union([ProductTypeSchema, v.null()]),
        v.description(
          'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
        ),
      ),
      isNonFiatOrNft: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
        ),
      ),
      lastExpectedDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
        ),
      ),
      reasonMerchantRefused: v.pipe(
        v.union([NotAsDescribedMerchantRefuseAdviseSchema, v.null()]),
        v.description(
          'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
        ),
      ),
      resolutionProhibitedByLaw: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
        ),
      ),
      returnMethod: v.pipe(
        v.union([ReturnMethodSchema, v.null()]),
        v.description(
          'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
        ),
      ),
      shippingTrackingNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50))),
        v.description('The tracking number for the shipment used to return the merchandise.'),
      ),
      whoCancelled: v.pipe(
        v.union([CancellingEntitySchema, v.null()]),
        v.description(
          'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NotAsDescribedInfoUpdate' }),
)

export type NotAsDescribedInfoUpdate = v.InferOutput<typeof NotAsDescribedInfoUpdateSchema>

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
      cancelledInfo: v.pipe(
        v.union([CancelledInfoUpdateSchema, v.null()]),
        v.description(
          'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
        ),
      ),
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
      notAsDescribedInfo: v.pipe(
        v.union([NotAsDescribedInfoUpdateSchema, v.null()]),
        v.description(
          'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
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
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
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
