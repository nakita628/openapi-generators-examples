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

export const CertificationGuaranteedReservationSchema = Type.Union(
  [Type.Literal('GR'), Type.Literal('RC'), Type.Literal('AR')],
  { ref: 'CertificationGuaranteedReservation' },
)

export type CertificationGuaranteedReservation = Static<
  typeof CertificationGuaranteedReservationSchema
>

export const ProductTypeSchema = Type.Union([Type.Literal('goods'), Type.Literal('services')], {
  ref: 'ProductType',
})

export type ProductType = Static<typeof ProductTypeSchema>

export const MerchantRefuseAdviseSchema = Type.Union(
  [Type.Literal('MRRA'), Type.Literal('MRRM'), Type.Literal('MICNRM')],
  { ref: 'MerchantRefuseAdvise' },
)

export type MerchantRefuseAdvise = Static<typeof MerchantRefuseAdviseSchema>

export const ReturnMethodSchema = Type.Union(
  [
    Type.Literal('faceToFace'),
    Type.Literal('fedEx'),
    Type.Literal('dhl'),
    Type.Literal('ups'),
    Type.Literal('postalService'),
    Type.Literal('other'),
  ],
  { ref: 'ReturnMethod' },
)

export type ReturnMethod = Static<typeof ReturnMethodSchema>

export const ServiceTypeSchema = Type.Union(
  [Type.Literal('timeshare'), Type.Literal('guaranteedReservation'), Type.Literal('other')],
  { ref: 'ServiceType' },
)

export type ServiceType = Static<typeof ServiceTypeSchema>

export const CancellingEntitySchema = Type.Union(
  [Type.Literal('merchant'), Type.Literal('cardholder')],
  { ref: 'CancellingEntity' },
)

export type CancellingEntity = Static<typeof CancellingEntitySchema>

export const CancelledInfoSchema = Type.Object(
  {
    attemptedToReturn: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
      }),
    ),
    certificationGuaranteedReservation: Type.Optional(CertificationGuaranteedReservationSchema),
    dateOfAttemptedReturn: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
      }),
    ),
    dateOfCancellation: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
      }),
    ),
    dateOfReturn: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      }),
    ),
    dateOfService: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
      }),
    ),
    dateReturnReceived: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      }),
    ),
    descriptionOfIssue: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2500,
        description:
          'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
      }),
    ),
    didCardholderCancelBeforeShipment: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
      }),
    ),
    didCardholderReceiveGoods: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      }),
    ),
    didCardholderReturn: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
      }),
    ),
    goodsOrServices: ProductTypeSchema,
    lastExpectedDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      }),
    ),
    merchantRefuseAdvise: Type.Optional(MerchantRefuseAdviseSchema),
    returnMethod: Type.Optional(ReturnMethodSchema),
    serviceType: Type.Optional(ServiceTypeSchema),
    shippingTrackingNumber: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 50,
        description: 'The tracking number for the shipment used to return the merchandise.',
      }),
    ),
    timeshareDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
      }),
    ),
    wasCancellationPolicyProvided: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
      }),
    ),
    whoCancelled: Type.Optional(CancellingEntitySchema),
  },
  { ref: 'CancelledInfo' },
)

export type CancelledInfo = Static<typeof CancelledInfoSchema>

export const CancelledInfoUpdateSchema = Type.Object(
  {
    attemptedToReturn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
        }),
        Type.Null(),
      ]),
    ),
    certificationGuaranteedReservation: Type.Optional(
      Type.Union([CertificationGuaranteedReservationSchema, Type.Null()], {
        description:
          'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
      }),
    ),
    dateOfAttemptedReturn: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfCancellation: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfReturn: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfService: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
        }),
        Type.Null(),
      ]),
    ),
    dateReturnReceived: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    descriptionOfIssue: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 2500,
          description:
            'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
        }),
        Type.Null(),
      ]),
    ),
    didCardholderCancelBeforeShipment: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
        }),
        Type.Null(),
      ]),
    ),
    didCardholderReceiveGoods: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
        }),
        Type.Null(),
      ]),
    ),
    didCardholderReturn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    goodsOrServices: Type.Optional(ProductTypeSchema),
    lastExpectedDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
        }),
        Type.Null(),
      ]),
    ),
    merchantRefuseAdvise: Type.Optional(
      Type.Union([MerchantRefuseAdviseSchema, Type.Null()], {
        description:
          'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
      }),
    ),
    returnMethod: Type.Optional(
      Type.Union([ReturnMethodSchema, Type.Null()], {
        description:
          'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
      }),
    ),
    serviceType: Type.Optional(
      Type.Union([ServiceTypeSchema, Type.Null()], {
        description:
          'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
      }),
    ),
    shippingTrackingNumber: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 50,
          description: 'The tracking number for the shipment used to return the merchandise.',
        }),
        Type.Null(),
      ]),
    ),
    timeshareDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
        }),
        Type.Null(),
      ]),
    ),
    wasCancellationPolicyProvided: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
        }),
        Type.Null(),
      ]),
    ),
    whoCancelled: Type.Optional(
      Type.Union([CancellingEntitySchema, Type.Null()], {
        description:
          'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
      }),
    ),
  },
  { ref: 'CancelledInfoUpdate' },
)

export type CancelledInfoUpdate = Static<typeof CancelledInfoUpdateSchema>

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

export const DisputeDueToSchema = Type.Union(
  [Type.Literal('notAsDescribed'), Type.Literal('defectiveMerchandise')],
  { ref: 'DisputeDueTo' },
)

export type DisputeDueTo = Static<typeof DisputeDueToSchema>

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

export const NotAsDescribedMerchantRefuseAdviseSchema = Type.Union(
  [
    Type.Literal('MRRA'),
    Type.Literal('MRRM'),
    Type.Literal('MICNRM'),
    Type.Literal('MNLER'),
    Type.Literal('MNPCIR'),
  ],
  { ref: 'NotAsDescribedMerchantRefuseAdvise' },
)

export type NotAsDescribedMerchantRefuseAdvise = Static<
  typeof NotAsDescribedMerchantRefuseAdviseSchema
>

export const NotAsDescribedInfoSchema = Type.Object(
  {
    attemptedToReturn: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
      }),
    ),
    dateAttemptedToReturn: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
      }),
    ),
    dateOfCancellation: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
      }),
    ),
    dateOfFirstNegotiations: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
      }),
    ),
    dateOfReturn: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
      }),
    ),
    dateReturnReceived: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
      }),
    ),
    descriptionOfIssue: Type.String({
      minLength: 0,
      maxLength: 2500,
      description:
        'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
    }),
    didAttemptToResolve: Type.Boolean({
      description:
        'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
    }),
    didCardholderReturn: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
      }),
    ),
    didMerchantAcceptCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
      }),
    ),
    disputeDueTo: DisputeDueToSchema,
    evidenceOfNegotiationsWithMerchant: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
      }),
    ),
    goodsOrServices: Type.Optional(ProductTypeSchema),
    isNonFiatOrNft: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
      }),
    ),
    lastExpectedDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
      }),
    ),
    reasonMerchantRefused: Type.Optional(NotAsDescribedMerchantRefuseAdviseSchema),
    resolutionProhibitedByLaw: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
      }),
    ),
    returnMethod: Type.Optional(ReturnMethodSchema),
    shippingTrackingNumber: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 50,
        description: 'The tracking number for the shipment used to return the merchandise.',
      }),
    ),
    whoCancelled: Type.Optional(CancellingEntitySchema),
  },
  { ref: 'NotAsDescribedInfo' },
)

export type NotAsDescribedInfo = Static<typeof NotAsDescribedInfoSchema>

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
    cancelledInfo: Type.Optional(CancelledInfoSchema),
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
    notAsDescribedInfo: Type.Optional(NotAsDescribedInfoSchema),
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
    cancelledInfo: Type.Optional(CancelledInfoSchema),
    description: Type.Optional(Type.String({ description: 'Your description for the dispute.' })),
    disputedAmount: Type.Optional(AmountSchema),
    duplicateInfo: Type.Optional(DuplicateInfoSchema),
    fraudInfo: Type.Optional(FraudInfoSchema),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the raised dispute.', readOnly: true }),
    ),
    notAsDescribedInfo: Type.Optional(NotAsDescribedInfoSchema),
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

export const NotAsDescribedInfoUpdateSchema = Type.Object(
  {
    attemptedToReturn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
        }),
        Type.Null(),
      ]),
    ),
    dateAttemptedToReturn: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfCancellation: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfFirstNegotiations: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateOfReturn: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    dateReturnReceived: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
        }),
        Type.Null(),
      ]),
    ),
    descriptionOfIssue: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2500,
        description:
          'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
      }),
    ),
    didAttemptToResolve: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
      }),
    ),
    didCardholderReturn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    didMerchantAcceptCancellation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    disputeDueTo: Type.Optional(DisputeDueToSchema),
    evidenceOfNegotiationsWithMerchant: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
        }),
        Type.Null(),
      ]),
    ),
    goodsOrServices: Type.Optional(
      Type.Union([ProductTypeSchema, Type.Null()], {
        description:
          'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
      }),
    ),
    isNonFiatOrNft: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    lastExpectedDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
        }),
        Type.Null(),
      ]),
    ),
    reasonMerchantRefused: Type.Optional(
      Type.Union([NotAsDescribedMerchantRefuseAdviseSchema, Type.Null()], {
        description:
          'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
      }),
    ),
    resolutionProhibitedByLaw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
        }),
        Type.Null(),
      ]),
    ),
    returnMethod: Type.Optional(
      Type.Union([ReturnMethodSchema, Type.Null()], {
        description:
          'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
      }),
    ),
    shippingTrackingNumber: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 50,
          description: 'The tracking number for the shipment used to return the merchandise.',
        }),
        Type.Null(),
      ]),
    ),
    whoCancelled: Type.Optional(
      Type.Union([CancellingEntitySchema, Type.Null()], {
        description:
          'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
      }),
    ),
  },
  { ref: 'NotAsDescribedInfoUpdate' },
)

export type NotAsDescribedInfoUpdate = Static<typeof NotAsDescribedInfoUpdateSchema>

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
    cancelledInfo: Type.Optional(
      Type.Union([CancelledInfoUpdateSchema, Type.Null()], {
        description:
          'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
      }),
    ),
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
    notAsDescribedInfo: Type.Optional(
      Type.Union([NotAsDescribedInfoUpdateSchema, Type.Null()], {
        description:
          'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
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
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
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
