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

export const CertificationGuaranteedReservationSchema = t.UnionEnum(['GR', 'RC', 'AR'], {
  default: undefined,
})

export const ProductTypeSchema = t.UnionEnum(['goods', 'services'], { default: undefined })

export const MerchantRefuseAdviseSchema = t.UnionEnum(['MRRA', 'MRRM', 'MICNRM'], {
  default: undefined,
})

export const ReturnMethodSchema = t.UnionEnum(
  ['faceToFace', 'fedEx', 'dhl', 'ups', 'postalService', 'other'],
  { default: undefined },
)

export const ServiceTypeSchema = t.UnionEnum(['timeshare', 'guaranteedReservation', 'other'], {
  default: undefined,
})

export const CancellingEntitySchema = t.UnionEnum(['merchant', 'cardholder'], {
  default: undefined,
})

export const CancelledInfoSchema = t.Object({
  attemptedToReturn: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
    }),
  ),
  certificationGuaranteedReservation: t.Optional(CertificationGuaranteedReservationSchema),
  dateOfAttemptedReturn: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
    }),
  ),
  dateOfCancellation: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
    }),
  ),
  dateOfReturn: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  dateOfService: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
    }),
  ),
  dateReturnReceived: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  descriptionOfIssue: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2500,
      description:
        'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
    }),
  ),
  didCardholderCancelBeforeShipment: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
    }),
  ),
  didCardholderReceiveGoods: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    }),
  ),
  didCardholderReturn: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
    }),
  ),
  goodsOrServices: ProductTypeSchema,
  lastExpectedDate: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    }),
  ),
  merchantRefuseAdvise: t.Optional(MerchantRefuseAdviseSchema),
  returnMethod: t.Optional(ReturnMethodSchema),
  serviceType: t.Optional(ServiceTypeSchema),
  shippingTrackingNumber: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 50,
      description: 'The tracking number for the shipment used to return the merchandise.',
    }),
  ),
  timeshareDate: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
    }),
  ),
  wasCancellationPolicyProvided: t.Optional(
    t.Boolean({
      description:
        'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
    }),
  ),
  whoCancelled: t.Optional(CancellingEntitySchema),
})

export const CancelledInfoUpdateSchema = t.Object({
  attemptedToReturn: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
      }),
      t.Null(),
    ]),
  ),
  certificationGuaranteedReservation: t.Optional(
    t.Union([CertificationGuaranteedReservationSchema, t.Null()], {
      description:
        'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
    }),
  ),
  dateOfAttemptedReturn: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfCancellation: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfReturn: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfService: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
      }),
      t.Null(),
    ]),
  ),
  dateReturnReceived: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  descriptionOfIssue: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 2500,
        description:
          'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
      }),
      t.Null(),
    ]),
  ),
  didCardholderCancelBeforeShipment: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
      }),
      t.Null(),
    ]),
  ),
  didCardholderReceiveGoods: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      }),
      t.Null(),
    ]),
  ),
  didCardholderReturn: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  goodsOrServices: t.Optional(ProductTypeSchema),
  lastExpectedDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      }),
      t.Null(),
    ]),
  ),
  merchantRefuseAdvise: t.Optional(
    t.Union([MerchantRefuseAdviseSchema, t.Null()], {
      description:
        'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
    }),
  ),
  returnMethod: t.Optional(
    t.Union([ReturnMethodSchema, t.Null()], {
      description:
        'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
    }),
  ),
  serviceType: t.Optional(
    t.Union([ServiceTypeSchema, t.Null()], {
      description:
        'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
    }),
  ),
  shippingTrackingNumber: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 50,
        description: 'The tracking number for the shipment used to return the merchandise.',
      }),
      t.Null(),
    ]),
  ),
  timeshareDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
      }),
      t.Null(),
    ]),
  ),
  wasCancellationPolicyProvided: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
      }),
      t.Null(),
    ]),
  ),
  whoCancelled: t.Optional(
    t.Union([CancellingEntitySchema, t.Null()], {
      description:
        'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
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

export const DisputeDueToSchema = t.UnionEnum(['notAsDescribed', 'defectiveMerchandise'], {
  default: undefined,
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

export const NotAsDescribedMerchantRefuseAdviseSchema = t.UnionEnum(
  ['MRRA', 'MRRM', 'MICNRM', 'MNLER', 'MNPCIR'],
  { default: undefined },
)

export const NotAsDescribedInfoSchema = t.Object({
  attemptedToReturn: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
    }),
  ),
  dateAttemptedToReturn: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
    }),
  ),
  dateOfCancellation: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
    }),
  ),
  dateOfFirstNegotiations: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
    }),
  ),
  dateOfReturn: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  dateReturnReceived: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  descriptionOfIssue: t.String({
    minLength: 0,
    maxLength: 2500,
    description:
      'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
  }),
  didAttemptToResolve: t.Boolean({
    description:
      'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
  }),
  didCardholderReturn: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  didMerchantAcceptCancellation: t.Optional(
    t.Boolean({
      description:
        'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
    }),
  ),
  disputeDueTo: DisputeDueToSchema,
  evidenceOfNegotiationsWithMerchant: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
    }),
  ),
  goodsOrServices: t.Optional(ProductTypeSchema),
  isNonFiatOrNft: t.Optional(
    t.Boolean({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: t.Optional(
    t.Date({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
    }),
  ),
  reasonMerchantRefused: t.Optional(NotAsDescribedMerchantRefuseAdviseSchema),
  resolutionProhibitedByLaw: t.Optional(
    t.Boolean({
      description:
        'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
    }),
  ),
  returnMethod: t.Optional(ReturnMethodSchema),
  shippingTrackingNumber: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 50,
      description: 'The tracking number for the shipment used to return the merchandise.',
    }),
  ),
  whoCancelled: t.Optional(CancellingEntitySchema),
})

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
  cancelledInfo: t.Optional(CancelledInfoSchema),
  description: t.Optional(
    t.String({ minLength: 0, maxLength: 50, description: 'Your description for the dispute.' }),
  ),
  disputedAmount: t.Optional(AmountSchema),
  duplicateInfo: t.Optional(DuplicateInfoSchema),
  fraudInfo: t.Optional(FraudInfoSchema),
  notAsDescribedInfo: t.Optional(NotAsDescribedInfoSchema),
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
  cancelledInfo: t.Optional(CancelledInfoSchema),
  description: t.Optional(t.String({ description: 'Your description for the dispute.' })),
  disputedAmount: t.Optional(AmountSchema),
  duplicateInfo: t.Optional(DuplicateInfoSchema),
  fraudInfo: t.Optional(FraudInfoSchema),
  id: t.ReadonlyOptional(
    t.String({ description: 'The unique identifier of the raised dispute.', readOnly: true }),
  ),
  notAsDescribedInfo: t.Optional(NotAsDescribedInfoSchema),
  notDeliveredInfo: t.Optional(NotDeliveredInfoSchema),
  otherInfo: t.Optional(OtherInfoSchema),
  status: t.Optional(DisputeStatusSchema),
  transactionId: t.String({
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema,
})

export const NotAsDescribedInfoUpdateSchema = t.Object({
  attemptedToReturn: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
      }),
      t.Null(),
    ]),
  ),
  dateAttemptedToReturn: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfCancellation: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfFirstNegotiations: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateOfReturn: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  dateReturnReceived: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
      }),
      t.Null(),
    ]),
  ),
  descriptionOfIssue: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2500,
      description:
        'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
    }),
  ),
  didAttemptToResolve: t.Optional(
    t.Boolean({
      description:
        'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
    }),
  ),
  didCardholderReturn: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  didMerchantAcceptCancellation: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  disputeDueTo: t.Optional(DisputeDueToSchema),
  evidenceOfNegotiationsWithMerchant: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
      }),
      t.Null(),
    ]),
  ),
  goodsOrServices: t.Optional(
    t.Union([ProductTypeSchema, t.Null()], {
      description:
        'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
    }),
  ),
  isNonFiatOrNft: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  lastExpectedDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
      }),
      t.Null(),
    ]),
  ),
  reasonMerchantRefused: t.Optional(
    t.Union([NotAsDescribedMerchantRefuseAdviseSchema, t.Null()], {
      description:
        'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
    }),
  ),
  resolutionProhibitedByLaw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
      }),
      t.Null(),
    ]),
  ),
  returnMethod: t.Optional(
    t.Union([ReturnMethodSchema, t.Null()], {
      description:
        'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
    }),
  ),
  shippingTrackingNumber: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 50,
        description: 'The tracking number for the shipment used to return the merchandise.',
      }),
      t.Null(),
    ]),
  ),
  whoCancelled: t.Optional(
    t.Union([CancellingEntitySchema, t.Null()], {
      description:
        'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
    }),
  ),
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
  cancelledInfo: t.Optional(
    t.Union([CancelledInfoUpdateSchema, t.Null()], {
      description:
        'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    }),
  ),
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
  notAsDescribedInfo: t.Optional(
    t.Union([NotAsDescribedInfoUpdateSchema, t.Null()], {
      description:
        'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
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
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }),
  ),
  status: t.Optional(
    t.Union([DisputeStatusSchema, t.Null()], {
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
})
