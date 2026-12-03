import * as z from 'zod'

export const AmountSchema = z
  .object({
    currency: z
      .string()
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

export const AttachDocumentResponseSchema = z
  .object({
    attachmentId: z
      .string()
      .meta({ description: 'The unique identifier of the attachment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'AttachDocumentResponse' })

export type AttachDocumentResponse = z.infer<typeof AttachDocumentResponseSchema>

export const AttachmentTypeSchema = z
  .enum(['receipt', 'correspondence', 'other'])
  .meta({ ref: 'AttachmentType' })

export type AttachmentType = z.infer<typeof AttachmentTypeSchema>

export const CertificationGuaranteedReservationSchema = z
  .enum(['GR', 'RC', 'AR'])
  .meta({ ref: 'CertificationGuaranteedReservation' })

export type CertificationGuaranteedReservation = z.infer<
  typeof CertificationGuaranteedReservationSchema
>

export const ProductTypeSchema = z.enum(['goods', 'services']).meta({ ref: 'ProductType' })

export type ProductType = z.infer<typeof ProductTypeSchema>

export const MerchantRefuseAdviseSchema = z
  .enum(['MRRA', 'MRRM', 'MICNRM'])
  .meta({ ref: 'MerchantRefuseAdvise' })

export type MerchantRefuseAdvise = z.infer<typeof MerchantRefuseAdviseSchema>

export const ReturnMethodSchema = z
  .enum(['faceToFace', 'fedEx', 'dhl', 'ups', 'postalService', 'other'])
  .meta({ ref: 'ReturnMethod' })

export type ReturnMethod = z.infer<typeof ReturnMethodSchema>

export const ServiceTypeSchema = z
  .enum(['timeshare', 'guaranteedReservation', 'other'])
  .meta({ ref: 'ServiceType' })

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const CancellingEntitySchema = z
  .enum(['merchant', 'cardholder'])
  .meta({ ref: 'CancellingEntity' })

export type CancellingEntity = z.infer<typeof CancellingEntitySchema>

export const CancelledInfoSchema = z
  .object({
    attemptedToReturn: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
      })
      .exactOptional(),
    certificationGuaranteedReservation: CertificationGuaranteedReservationSchema.meta({
      description:
        'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
    }).exactOptional(),
    dateOfAttemptedReturn: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
      })
      .exactOptional(),
    dateOfCancellation: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
      })
      .exactOptional(),
    dateOfReturn: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    dateOfService: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
      })
      .exactOptional(),
    dateReturnReceived: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description:
          'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
      })
      .exactOptional(),
    didCardholderCancelBeforeShipment: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
      })
      .exactOptional(),
    didCardholderReceiveGoods: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      })
      .exactOptional(),
    didCardholderReturn: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
      })
      .exactOptional(),
    goodsOrServices: ProductTypeSchema.meta({
      description:
        'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
    }),
    lastExpectedDate: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      })
      .exactOptional(),
    merchantRefuseAdvise: MerchantRefuseAdviseSchema.meta({
      description:
        'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
    }).exactOptional(),
    returnMethod: ReturnMethodSchema.meta({
      description:
        'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
    }).exactOptional(),
    serviceType: ServiceTypeSchema.meta({
      description:
        'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
    }).exactOptional(),
    shippingTrackingNumber: z
      .string()
      .min(0)
      .max(50)
      .meta({ description: 'The tracking number for the shipment used to return the merchandise.' })
      .exactOptional(),
    timeshareDate: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
      })
      .exactOptional(),
    wasCancellationPolicyProvided: z
      .boolean()
      .meta({
        description:
          'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
      })
      .exactOptional(),
    whoCancelled: CancellingEntitySchema.meta({
      description:
        'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
    }).exactOptional(),
  })
  .meta({ ref: 'CancelledInfo' })

export type CancelledInfo = z.infer<typeof CancelledInfoSchema>

export const CancelledInfoUpdateSchema = z
  .object({
    attemptedToReturn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
      })
      .exactOptional(),
    certificationGuaranteedReservation: z
      .xor([CertificationGuaranteedReservationSchema, z.null()])
      .meta({
        description:
          'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
      })
      .exactOptional(),
    dateOfAttemptedReturn: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
      })
      .exactOptional(),
    dateOfCancellation: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
      })
      .exactOptional(),
    dateOfReturn: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    dateOfService: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
      })
      .exactOptional(),
    dateReturnReceived: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .nullable()
      .meta({
        description:
          'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
      })
      .exactOptional(),
    didCardholderCancelBeforeShipment: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
      })
      .exactOptional(),
    didCardholderReceiveGoods: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      })
      .exactOptional(),
    didCardholderReturn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
      })
      .exactOptional(),
    goodsOrServices: ProductTypeSchema.meta({
      description:
        'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
    }).exactOptional(),
    lastExpectedDate: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
      })
      .exactOptional(),
    merchantRefuseAdvise: z
      .xor([MerchantRefuseAdviseSchema, z.null()])
      .meta({
        description:
          'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
      })
      .exactOptional(),
    returnMethod: z
      .xor([ReturnMethodSchema, z.null()])
      .meta({
        description:
          'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
      })
      .exactOptional(),
    serviceType: z
      .xor([ServiceTypeSchema, z.null()])
      .meta({
        description:
          'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
      })
      .exactOptional(),
    shippingTrackingNumber: z
      .string()
      .min(0)
      .max(50)
      .nullable()
      .meta({ description: 'The tracking number for the shipment used to return the merchandise.' })
      .exactOptional(),
    timeshareDate: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
      })
      .exactOptional(),
    wasCancellationPolicyProvided: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
      })
      .exactOptional(),
    whoCancelled: z
      .xor([CancellingEntitySchema, z.null()])
      .meta({
        description:
          'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CancelledInfoUpdate' })

export type CancelledInfoUpdate = z.infer<typeof CancelledInfoUpdateSchema>

export const InvalidFieldSchema = z
  .object({
    message: z.string().meta({ description: 'Description of the validation error.' }),
    name: z.string().meta({ description: 'The field that has an invalid value.' }),
    value: z.string().meta({ description: 'The invalid value.' }),
  })
  .meta({ ref: 'InvalidField' })

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .meta({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const DisputeAttachmentSchema = z
  .object({
    attachmentType: AttachmentTypeSchema.meta({
      description:
        'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
    }),
    content: z
      .string()
      .min(1)
      .meta({
        description:
          'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
      }),
    fileName: z
      .string()
      .regex(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/)
      .min(4)
      .max(17)
      .meta({
        description:
          'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the attachment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'DisputeAttachment' })

export type DisputeAttachment = z.infer<typeof DisputeAttachmentSchema>

export const DisputeDueToSchema = z
  .enum(['notAsDescribed', 'defectiveMerchandise'])
  .meta({ ref: 'DisputeDueTo' })

export type DisputeDueTo = z.infer<typeof DisputeDueToSchema>

export const DuplicateInfoSchema = z
  .object({
    duplicateTransactionId: z
      .string()
      .min(1)
      .meta({
        description:
          'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
      }),
    sameCard: z
      .boolean()
      .meta({
        description:
          'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
      }),
    sameIssuer: z
      .boolean()
      .meta({
        description:
          'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DuplicateInfo' })

export type DuplicateInfo = z.infer<typeof DuplicateInfoSchema>

export const FraudInfoSchema = z
  .object({
    cardDoesNotBelongToCardholder: z
      .boolean()
      .meta({
        description:
          "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
      }),
    cardWasCounterfeited: z.boolean().meta({ description: 'The card was counterfeited.' }),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
      }),
    reportOnly: z
      .boolean()
      .meta({
        description:
          'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FraudInfo' })

export type FraudInfo = z.infer<typeof FraudInfoSchema>

export const NotAsDescribedMerchantRefuseAdviseSchema = z
  .enum(['MRRA', 'MRRM', 'MICNRM', 'MNLER', 'MNPCIR'])
  .meta({ ref: 'NotAsDescribedMerchantRefuseAdvise' })

export type NotAsDescribedMerchantRefuseAdvise = z.infer<
  typeof NotAsDescribedMerchantRefuseAdviseSchema
>

export const NotAsDescribedInfoSchema = z
  .object({
    attemptedToReturn: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
      })
      .exactOptional(),
    dateAttemptedToReturn: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
      })
      .exactOptional(),
    dateOfCancellation: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
      })
      .exactOptional(),
    dateOfFirstNegotiations: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
      })
      .exactOptional(),
    dateOfReturn: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    dateReturnReceived: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description:
          'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
      }),
    didAttemptToResolve: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
      }),
    didCardholderReturn: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    didMerchantAcceptCancellation: z
      .boolean()
      .meta({
        description:
          'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    disputeDueTo: DisputeDueToSchema.meta({
      description:
        'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
    }),
    evidenceOfNegotiationsWithMerchant: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
      })
      .exactOptional(),
    goodsOrServices: ProductTypeSchema.meta({
      description:
        'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
    }).exactOptional(),
    isNonFiatOrNft: z
      .boolean()
      .meta({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    lastExpectedDate: z.iso
      .date()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
      })
      .exactOptional(),
    reasonMerchantRefused: NotAsDescribedMerchantRefuseAdviseSchema.meta({
      description:
        'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
    }).exactOptional(),
    resolutionProhibitedByLaw: z
      .boolean()
      .meta({
        description:
          'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    returnMethod: ReturnMethodSchema.meta({
      description:
        'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
    }).exactOptional(),
    shippingTrackingNumber: z
      .string()
      .min(0)
      .max(50)
      .meta({ description: 'The tracking number for the shipment used to return the merchandise.' })
      .exactOptional(),
    whoCancelled: CancellingEntitySchema.meta({
      description:
        'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
    }).exactOptional(),
  })
  .meta({ ref: 'NotAsDescribedInfo' })

export type NotAsDescribedInfo = z.infer<typeof NotAsDescribedInfoSchema>

export const NotDeliveredInfoSchema = z
  .object({
    agreedDeliveryLocation: z
      .string()
      .min(0)
      .max(500)
      .meta({
        description:
          'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
      })
      .exactOptional(),
    dateOfCancellation: z.iso
      .date()
      .meta({
        description:
          'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
      })
      .exactOptional(),
    deliveredToWrongLocation: z
      .boolean()
      .meta({
        description:
          'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description:
          'Your description of the issue for raising a dispute of `type` **notDelivered**.',
      }),
    didCardholderReturn: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    isDeliveryLate: z
      .boolean()
      .meta({
        description:
          'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    isMerchantBankrupt: z
      .boolean()
      .meta({
        description:
          'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    isNonFiatOrNft: z
      .boolean()
      .meta({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    lastExpectedDate: z.iso
      .date()
      .meta({
        description:
          'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
      }),
    whatWasNotDelivered: ProductTypeSchema.meta({
      description:
        'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
    }),
    whoCancelled: CancellingEntitySchema.meta({
      description:
        'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    }).exactOptional(),
  })
  .meta({ ref: 'NotDeliveredInfo' })

export type NotDeliveredInfo = z.infer<typeof NotDeliveredInfoSchema>

export const SubTypeSchema = z
  .enum([
    'atmDispute',
    'cancelledGoodsServices',
    'cancelledRecurring',
    'creditNotProcessed',
    'counterfeit',
    'notAsDescribed',
  ])
  .meta({ ref: 'SubType' })

export type SubType = z.infer<typeof SubTypeSchema>

export const OtherInfoSchema = z
  .object({
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description: 'Your description of the issue for raising a dispute of `type` **other**.',
      }),
    subType: SubTypeSchema.meta({
      description:
        'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
    }),
    whatWasPurchased: ProductTypeSchema.meta({
      description:
        'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
    }),
  })
  .meta({ ref: 'OtherInfo' })

export type OtherInfo = z.infer<typeof OtherInfoSchema>

export const DisputeStatusSchema = z
  .enum(['draft', 'submitted', 'chargeback', 'secondPresentment', 'won', 'closed'])
  .meta({ ref: 'DisputeStatus' })

export type DisputeStatus = z.infer<typeof DisputeStatusSchema>

export const DisputeTypeSchema = z.string().meta({ ref: 'DisputeType' })

export type DisputeType = z.infer<typeof DisputeTypeSchema>

export const DisputeRequestSchema = z
  .object({
    cancelledInfo: CancelledInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    }).exactOptional(),
    description: z
      .string()
      .min(0)
      .max(50)
      .meta({ description: 'Your description for the dispute.' })
      .exactOptional(),
    disputedAmount: AmountSchema.meta({
      description:
        'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
    }).exactOptional(),
    duplicateInfo: DuplicateInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }).exactOptional(),
    fraudInfo: FraudInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }).exactOptional(),
    notAsDescribedInfo: NotAsDescribedInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
    }).exactOptional(),
    notDeliveredInfo: NotDeliveredInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }).exactOptional(),
    otherInfo: OtherInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }).exactOptional(),
    status: DisputeStatusSchema.meta({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }).exactOptional(),
    transactionId: z
      .string()
      .min(1)
      .meta({
        description:
          'The unique reference of the transaction for which you are raising the dispute.',
      }),
    type: DisputeTypeSchema.meta({
      description:
        'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }),
  })
  .meta({ ref: 'DisputeRequest' })

export type DisputeRequest = z.infer<typeof DisputeRequestSchema>

export const DisputeResponseSchema = z
  .object({
    arn: z
      .string()
      .meta({
        description:
          'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
        readOnly: true,
      })
      .exactOptional(),
    cancelledInfo: CancelledInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Your description for the dispute.' })
      .exactOptional(),
    disputedAmount: AmountSchema.meta({
      description:
        'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
    }).exactOptional(),
    duplicateInfo: DuplicateInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }).exactOptional(),
    fraudInfo: FraudInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the raised dispute.', readOnly: true })
      .exactOptional(),
    notAsDescribedInfo: NotAsDescribedInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
    }).exactOptional(),
    notDeliveredInfo: NotDeliveredInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }).exactOptional(),
    otherInfo: OtherInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }).exactOptional(),
    status: DisputeStatusSchema.meta({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }).exactOptional(),
    transactionId: z
      .string()
      .meta({
        description:
          'The unique reference of the transaction for which you are raising the dispute.',
      }),
    type: DisputeTypeSchema.meta({
      description:
        'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }),
  })
  .meta({ ref: 'DisputeResponse' })

export type DisputeResponse = z.infer<typeof DisputeResponseSchema>

export const NotAsDescribedInfoUpdateSchema = z
  .object({
    attemptedToReturn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
      })
      .exactOptional(),
    dateAttemptedToReturn: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
      })
      .exactOptional(),
    dateOfCancellation: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
      })
      .exactOptional(),
    dateOfFirstNegotiations: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
      })
      .exactOptional(),
    dateOfReturn: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    dateReturnReceived: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
      })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description:
          'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
      })
      .exactOptional(),
    didAttemptToResolve: z
      .boolean()
      .meta({
        description:
          'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    didCardholderReturn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    didMerchantAcceptCancellation: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    disputeDueTo: DisputeDueToSchema.meta({
      description:
        'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
    }).exactOptional(),
    evidenceOfNegotiationsWithMerchant: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
      })
      .exactOptional(),
    goodsOrServices: z
      .xor([ProductTypeSchema, z.null()])
      .meta({
        description:
          'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
      })
      .exactOptional(),
    isNonFiatOrNft: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    lastExpectedDate: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
      })
      .exactOptional(),
    reasonMerchantRefused: z
      .xor([NotAsDescribedMerchantRefuseAdviseSchema, z.null()])
      .meta({
        description:
          'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
      })
      .exactOptional(),
    resolutionProhibitedByLaw: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    returnMethod: z
      .xor([ReturnMethodSchema, z.null()])
      .meta({
        description:
          'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
      })
      .exactOptional(),
    shippingTrackingNumber: z
      .string()
      .min(0)
      .max(50)
      .nullable()
      .meta({ description: 'The tracking number for the shipment used to return the merchandise.' })
      .exactOptional(),
    whoCancelled: z
      .xor([CancellingEntitySchema, z.null()])
      .meta({
        description:
          'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotAsDescribedInfoUpdate' })

export type NotAsDescribedInfoUpdate = z.infer<typeof NotAsDescribedInfoUpdateSchema>

export const PatchableDuplicateInfoSchema = z
  .object({
    duplicateTransactionId: z
      .string()
      .min(1)
      .meta({
        description:
          'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
      })
      .exactOptional(),
    sameCard: z
      .boolean()
      .meta({
        description:
          'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
      })
      .exactOptional(),
    sameIssuer: z
      .boolean()
      .nullable()
      .meta({
        description:
          'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PatchableDuplicateInfo' })

export type PatchableDuplicateInfo = z.infer<typeof PatchableDuplicateInfoSchema>

export const PatchableFraudInfoSchema = z
  .object({
    cardDoesNotBelongToCardholder: z
      .boolean()
      .meta({
        description:
          "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
      })
      .exactOptional(),
    cardWasCounterfeited: z
      .boolean()
      .meta({ description: 'The card was counterfeited.' })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
      })
      .exactOptional(),
    reportOnly: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PatchableFraudInfo' })

export type PatchableFraudInfo = z.infer<typeof PatchableFraudInfoSchema>

export const PatchableNotDeliveredInfoSchema = z
  .object({
    agreedDeliveryLocation: z
      .string()
      .min(0)
      .max(500)
      .nullable()
      .meta({
        description:
          'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
      })
      .exactOptional(),
    dateOfCancellation: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
      })
      .exactOptional(),
    deliveredToWrongLocation: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description:
          'Your description of the issue for raising a dispute of `type` **notDelivered**.',
      })
      .exactOptional(),
    didCardholderReturn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    isDeliveryLate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    isMerchantBankrupt: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    isNonFiatOrNft: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
      })
      .exactOptional(),
    lastExpectedDate: z.iso
      .date()
      .meta({
        description:
          'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
      })
      .exactOptional(),
    whatWasNotDelivered: ProductTypeSchema.meta({
      description:
        'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
    }).exactOptional(),
    whoCancelled: z
      .xor([CancellingEntitySchema, z.null()])
      .meta({
        description:
          'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PatchableNotDeliveredInfo' })

export type PatchableNotDeliveredInfo = z.infer<typeof PatchableNotDeliveredInfoSchema>

export const PatchableOtherInfoSchema = z
  .object({
    descriptionOfIssue: z
      .string()
      .min(0)
      .max(2500)
      .meta({
        description: 'Your description of the issue for raising a dispute of `type` **other**.',
      })
      .exactOptional(),
    subType: SubTypeSchema.meta({
      description:
        'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
    }).exactOptional(),
    whatWasPurchased: ProductTypeSchema.meta({
      description:
        'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
    }).exactOptional(),
  })
  .meta({ ref: 'PatchableOtherInfo' })

export type PatchableOtherInfo = z.infer<typeof PatchableOtherInfoSchema>

export const PatchableDisputeRequestSchema = z
  .object({
    cancelledInfo: z
      .xor([CancelledInfoUpdateSchema, z.null()])
      .meta({
        description:
          'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
      })
      .exactOptional(),
    duplicateInfo: z
      .xor([PatchableDuplicateInfoSchema, z.null()])
      .meta({
        description:
          'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
      })
      .exactOptional(),
    fraudInfo: z
      .xor([PatchableFraudInfoSchema, z.null()])
      .meta({
        description:
          'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
      })
      .exactOptional(),
    notAsDescribedInfo: z
      .xor([NotAsDescribedInfoUpdateSchema, z.null()])
      .meta({
        description:
          'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
      })
      .exactOptional(),
    notDeliveredInfo: z
      .xor([PatchableNotDeliveredInfoSchema, z.null()])
      .meta({
        description:
          'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
      })
      .exactOptional(),
    otherInfo: z
      .xor([PatchableOtherInfoSchema, z.null()])
      .meta({
        description:
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
      })
      .exactOptional(),
    status: z
      .xor([DisputeStatusSchema, z.null()])
      .meta({
        description:
          'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PatchableDisputeRequest' })

export type PatchableDisputeRequest = z.infer<typeof PatchableDisputeRequestSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
