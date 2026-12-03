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

export const CancellingEntitySchema = z
  .enum(['merchant', 'cardholder'])
  .meta({ ref: 'CancellingEntity' })

export type CancellingEntity = z.infer<typeof CancellingEntitySchema>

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

export const ProductTypeSchema = z.enum(['goods', 'services']).meta({ ref: 'ProductType' })

export type ProductType = z.infer<typeof ProductTypeSchema>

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
    notDeliveredInfo: NotDeliveredInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }).exactOptional(),
    otherInfo: OtherInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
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
        'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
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
    notDeliveredInfo: NotDeliveredInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }).exactOptional(),
    otherInfo: OtherInfoSchema.meta({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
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
        'The type of the dispute.\n\nPossible values: **duplicate**, **fraud**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
    }),
  })
  .meta({ ref: 'DisputeResponse' })

export type DisputeResponse = z.infer<typeof DisputeResponseSchema>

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
          'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is currently in beta testing. Do not create or submit any disputes for this dispute `type` at this time.',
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
